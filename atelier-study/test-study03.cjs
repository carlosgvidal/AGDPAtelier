// Run with node atelier-study/test-study03.cjs
const fs=require('node:fs');const path=require('node:path');const vm=require('node:vm');const sandbox={window:{}};vm.runInNewContext(fs.readFileSync(path.join(__dirname,'material-architectonics.js'),'utf8'),sandbox);
function run(api){
  const stats={passed:0,failed:[],groups:{quiet:{n:0,holes:0,relief:0},middle:{n:0,holes:0,relief:0},sculptural:{n:0,holes:0,relief:0}},maxFaces:0};
  for(const type of ['ring','bangle','cuffBracelet','earCuff'])for(const mode of ['tectonic','laminar','reticular'])for(let i=0;i<30;i++){
    const p=api.configure({seed:'study-'+i,collectionSeed:'collection-'+i%5,studyMode:mode,minFeature:1.3,segments:180,motifSignature:{focusU:.2+(i%7)*.1,silenceRatio:.35+(i%4)*.06,clusterCount:2+i%3,rhythm:[.2,.3,.5]}});
    const o={type,innerD:type==='ring'?14+i%12:type==='earCuff'?10+i%5:50+i%20,width:3.6+i%7*.45,closed:type==='ring'||type==='bangle',opening:55};
    const mesh=api.build(p,o),a=api.audit(mesh),g=p.studyPlan;
    if(!a.ok)stats.failed.push({type,mode,i,a});else stats.passed++;
    const group=stats.groups[g.expression<.33?'quiet':g.expression>.66?'sculptural':'middle'];
    group.n++;group.holes+=mesh.windows;
    group.relief+=Math.max(...Array.from({length:101},(_,k)=>Math.abs(api.field(g,k/100).axial)));
    stats.maxFaces=Math.max(stats.maxFaces,mesh.F.length);
    if(JSON.stringify(api.plan(p))!==JSON.stringify(api.plan(p)))throw Error('nondeterministic plan');
    if(g.expression<.16&&mesh.windows!==0)throw Error('quiet aperture regression');
  }
  return stats;
}
const stats=run(sandbox.window.AGDP_MaterialArchitectonics);console.log(JSON.stringify(stats,null,2));if(stats.failed.length)process.exitCode=1;
