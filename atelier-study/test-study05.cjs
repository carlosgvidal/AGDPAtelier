// node atelier-study/test-study05.cjs
const fs=require('node:fs');const path=require('node:path');const vm=require('node:vm');const sandbox={window:{}};vm.runInNewContext(fs.readFileSync(path.join(__dirname,'material-architectonics.js'),'utf8'),sandbox);
function run(api){
 const stats={passed:0,failed:[],types:{},mounts:0,deterministic:true};
 const specs={ring:[18,4.8],bangle:[60,5.5],cuffBracelet:[60,5.5],earCuff:[12,4.5],pendant:[11.75,4.8],brooch:[9.6,3.8],cufflinks:[6,3.5],hoopEarring:[12,3.6]};
 for(const [type,dim] of Object.entries(specs))for(let i=0;i<45;i++){
  const p=api.configure({seed:'study05-'+i,collectionSeed:'collection-'+i%5,minFeature:1.3,segments:180,sculpturality:i%15/14,freedom:.30+(i%7)/10});
  const compact=['pendant','brooch','cufflinks','hoopEarring'].includes(type);
  const o=compact?{type,outerR:dim[0]*(type==='cufflinks'||type==='brooch'?1:.84+(i%5)*.08),depth:dim[1]*(.9+(i%4)*.1),targetW:26,targetH:20}:{type,innerD:dim[0]*(.87+(i%5)*.065),width:dim[1]*(.85+(i%5)*.075),closed:type==='ring'||type==='bangle',opening:55};
  const m=compact?api.buildCompact(p,o):api.build(p,o),a=api.audit(m);
  if(!a.ok)stats.failed.push({type,i,a});else stats.passed++;
  const t=stats.types[type]||(stats.types[type]={n:0,longitudinal:0,windows:0,mounts:0});t.n++;t.longitudinal+=m.domain==='longitudinal'?1:0;t.windows+=m.windows;
  if(m.mount){t.mounts++;stats.mounts++;if(!m.mount.every(Number.isFinite))throw Error('invalid mount');}
  if(['brooch','cufflinks'].includes(type)&&(!m.mount||m.domain!=='longitudinal'))throw Error('missing direct mount');
  if(i===0||i===44){const m2=compact?api.buildCompact(p,o):api.build(p,o);if(JSON.stringify(m2)!==JSON.stringify(m))stats.deterministic=false;}
 }
 return stats;
}
const stats=run(sandbox.window.AGDP_MaterialArchitectonics);console.log(JSON.stringify(stats,null,2));if(stats.failed.length||!stats.deterministic)process.exitCode=1;
