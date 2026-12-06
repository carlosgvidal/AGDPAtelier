// node atelier-study/test-study06.cjs [optional Study 05 material-architectonics.js path]
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
function load(file){const box={window:{}};vm.runInNewContext(fs.readFileSync(file,'utf8'),box);return box.window.AGDP_MaterialArchitectonics;}
function test(api,old){
 const stats={passed:0,failed:[],cuffAxis:0,earringRoots:0,trajectories:{},unchanged:0,maxEarringBodyPairGrams:0};
 for(const type of ['ring','bangle','cuffBracelet','earCuff','pendant','brooch','cufflinks','hoopEarring'])for(let i=0;i<45;i++){
  const p=api.configure({seed:'study06-'+i,collectionSeed:'collection-'+i%5,minFeature:1.3,segments:180,sculpturality:i%15/14,freedom:.30+(i%7)/10});
  const compact=['pendant','brooch','cufflinks','hoopEarring'].includes(type);
  const o=compact?{type,outerR:type==='hoopEarring'?6.4+(i%9)*(17.5-6.4)/8:type==='cufflinks'?6:10,depth:2.6+(i%7)*.5,targetW:26,targetH:20}:{type,innerD:type==='ring'?14+i%10:type==='earCuff'?10+i%5:50+i%20,width:3.6+i%7*.45,closed:type==='ring'||type==='bangle',opening:70};
  const m=compact?api.buildCompact(p,o):api.build(p,o),a=api.audit(m);
  if(!a.ok)stats.failed.push({type,i,a});else stats.passed++;
  if(type==='cuffBracelet'&&old){
    const q=old.build(p,o);
    if(m.V.length!==q.V.length||m.F.length!==q.F.length||!m.V.every((v,j)=>Math.abs(v[0]-q.V[j][0]*.85/1.20)<1e-8&&Math.abs(v[1]-q.V[j][1]*1.20/.85)<1e-8&&Math.abs(v[2]-q.V[j][2])<1e-8))throw Error('cuff axis regression');
    stats.cuffAxis++;
  }
  if(type==='hoopEarring'){
    if(m.domain!=='longitudinal'||m.centralOpening||!m.mount||!m.mount.every(Number.isFinite))throw Error('earring body or anchor regression');
    stats.earringRoots++;stats.trajectories[m.trajectory]=(stats.trajectories[m.trajectory]||0)+1;
    stats.maxEarringBodyPairGrams=Math.max(stats.maxEarringBodyPairGrams,a.volume*2*.01036);
  }else if(type!=='cuffBracelet'&&old){
    const q=compact?old.buildCompact(p,o):old.build(p,o);
    if(JSON.stringify(m.V)!==JSON.stringify(q.V)||JSON.stringify(m.F)!==JSON.stringify(q.F))throw Error('unrelated geometry changed: '+type);
    stats.unchanged++;
  }
 }
 return stats;
}
const stats=test(load(path.join(__dirname,'material-architectonics.js')),process.argv[2]?load(process.argv[2]):null);console.log(JSON.stringify(stats,null,2));if(stats.failed.length)process.exitCode=1;
