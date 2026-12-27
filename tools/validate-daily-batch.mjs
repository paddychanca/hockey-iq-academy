// Hockey IQ Academy — mechanical pre-publication validation for new batches only.
// Usage: node tools/validate-daily-batch.mjs before.json proposed.json
// before.json and proposed.json must both contain the full catalogue.
// A pass is necessary but not sufficient: manually assess tactical meaning, source accuracy,
// rink orientation, possession, pass endpoints, player roles, and outcome-specific recovery.
// The four skater slots are 0=controlled blue, 1=red, 2=blue teammate, 4=red; 3=puck.
// Renderer interpolates linearly over each segment; minimum distance is checked analytically.
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
export function validateDailyBatch(before, proposed) {
  const errors = [], counts = {}, seen = new Set(), titles = new Set();
  const err = (s, message) => errors.push(`${s.id || "catalogue"}: ${message}`);
  const actors = [0,1,2,4], radii = {0:15.5,1:13,2:12,4:12};
  let segments = 0, minimumSkaterGap = Infinity;
  if (!Array.isArray(before) || !Array.isArray(proposed)) throw Error("Both inputs must be full catalogue arrays");
  if (proposed.length !== before.length + 6) errors.push("Expected exactly six new scenarios");
  for (let i=0;i<before.length;i++) if(JSON.stringify(before[i])!==JSON.stringify(proposed[i])) errors.push(`Existing scenario changed: ${before[i].id}`);
  for (const s of proposed) {
    if (!s.id || seen.has(s.id)) err(s,"duplicate or empty ID");
    seen.add(s.id);
  }
  for(const s of before) titles.add(s.title.trim().toLowerCase());
  const minDistance=(a,b,i,j)=>{
    const p=a[i].map((x,k)=>x-a[j][k]), v=b[i].map((x,k)=>x-b[j][k]-p[k]);
    const n=v[0]**2+v[1]**2,t=n?Math.max(0,Math.min(1,-(p[0]*v[0]+p[1]*v[1])/n)):0;
    return Math.hypot(p[0]+t*v[0],p[1]+t*v[1]);
  };
  const frameValid = a => Array.isArray(a)&&a.length===5&&a.every(p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite)&&p[0]>=20&&p[0]<=380&&p[1]>=20&&p[1]<=240);
  for(const s of proposed.slice(before.length)){
    counts[s.difficulty]=(counts[s.difficulty]||0)+1;
    if(!/^HIQ-\d{6}-\d{2,}$/.test(s.id))err(s,"unexpected stable ID format");
    const title=s.title?.trim().toLowerCase();
    if(!title||titles.has(title))err(s,"duplicate or empty title");
    titles.add(title);
    if(!["Forward","Defense","Both"].includes(s.position)||s.version!==2||!s.category||!s.description||!s.objective||!s.createdAt||!s.publishedAt||!Number.isFinite(Date.parse(s.publishedAt)))err(s,"missing metadata");
    if(!s.description?.toLowerCase().includes("yellow outline")||!Array.isArray(s.playerLabels)||s.playerLabels.length!==4||s.playerLabels.some(l=>!/^([FD][123]|C|LW|RW|G)$/.test(l)))err(s,"controlled-player or positional labels missing");
    if(!Array.isArray(s.branches)||s.branches.length<2||s.branches.filter(b=>b.score===2).length!==1){err(s,"expected meaningful alternatives and one best first answer");continue}
    if(!frameValid(s.scene))err(s,"invalid initial frame");
    const transition=(name,a,z)=>{
      segments++;
      if(!frameValid(a)||!frameValid(z)){err(s,`${name}: invalid frame`);return}
      if(JSON.stringify(a)===JSON.stringify(z))err(s,`${name}: static outcome`);
      for(const i of actors){
        for (const j of actors) if(i<j){
          const clearance=minDistance(a,z,i,j)-radii[i]-radii[j];
          minimumSkaterGap=Math.min(minimumSkaterGap,clearance);
          if(clearance<2)err(s,`${name}: actors ${i} and ${j} overlap or crowd`);
        }
        if(minDistance(a,z,i,3)<radii[i]+1)err(s,`${name}: puck obscures actor ${i}`);
      }
    };
    const ids=new Set();
    for(const b of s.branches){
      if(!b.id||ids.has(b.id)||!b.label||!b.feedback||![0,1,2].includes(b.score))err(s,"invalid first branch");
      ids.add(b.id);transition(b.id,s.scene,b.end);
      const opts=b.recovery?.options;
      if(!b.recovery?.prompt||!Array.isArray(opts)||opts.length<2||opts.filter(o=>o.score===2).length!==1){err(s,`${b.id}: missing recovery`);continue}
      for(const o of opts){
        if(!o.id||ids.has(o.id)||!o.label||!o.feedback||![0,1,2].includes(o.score))err(s,"invalid recovery option");
        ids.add(o.id);transition(o.id,b.end,o.end);
      }
    }
  }
  if(counts.Beginner!==1||counts.Intermediate!==2||counts.Advanced!==3)errors.push("Difficulty mix must be 1 beginner, 2 intermediate, 3 advanced");
  return {pass:errors.length===0,errors,counts,segments,minimumSkaterGap};
}
if (process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) {
  const [before, proposed] = process.argv.slice(2);
  if (!before || !proposed) { console.error('Usage: node tools/validate-daily-batch.mjs before.json proposed.json'); process.exit(2); }
  const result = validateDailyBatch(JSON.parse(readFileSync(before,'utf8')),JSON.parse(readFileSync(proposed,'utf8')));
  console.log(JSON.stringify(result,null,2));
  if (!result.pass) process.exitCode=1;
}
