// Run with node atelier-study/test-study04.cjs
const fs=require('node:fs');const path=require('node:path');const vm=require('node:vm');const sandbox={window:{}};vm.runInNewContext(fs.readFileSync(path.join(__dirname,'material-architectonics.js'),'utf8'),sandbox);
function run(api){
  const stats={passed:0,failed:[],types:{},maxFaces:0,deterministic:true};
  const specs={ring:[18,4.8],bangle:[60,5.5],cuffBracelet:[60,5.5],earCuff:[12,4.5],pendant:[11.75,4.8],brooch:[9.6,3.8],cufflinks:[6,3.5],hoopEarring:[12,3.6]};
  for(const [type,dim] of Object.entries(specs))for(let i=0;i<45;i++){
    const p=api.configure({seed:'transfer-'+i,collectionSeed:'collection-'+i%5,minFeature:1.3,segments:180,
      sculpturality:i%15/14,freedom:.30+(i%7)/10});
    const isCompact=['pendant','brooch','cufflinks','hoopEarring'].includes(type);
    const o=isCompact?{type,outerR:dim[0]*(type==='cufflinks'||type==='brooch'?1:.84+(i%5)*.08),depth:dim[1]*(.9+(i%4)*.1)}:
      {type,innerD:dim[0]*(.87+(i%5)*.065),width:dim[1]*(.85+(i%5)*.075),closed:type==='ring'||type==='bangle',opening:55};
    const mesh=isCompact?api.buildCompact(p,o):api.build(p,o),a=api.audit(mesh);
    if(!a.ok)stats.failed.push({type,i,a});else stats.passed++;
    const t=stats.types[type]||(stats.types[type]={n:0,windows:0,open:0,quiet:0,quietWithWindows:0,sculptural:0,sculpturalWindows:0,minVolume:Infinity,maxVolume:0});
    t.n++;t.windows+=mesh.windows;t.open+=mesh.centralOpening?1:0;
    t.minVolume=Math.min(t.minVolume,a.volume);t.maxVolume=Math.max(t.maxVolume,a.volume);
    if(p.studyPlan.expression<.16){t.quiet++;if(mesh.windows||mesh.centralOpening)t.quietWithWindows++;}
    if(p.studyPlan.expression>.66){t.sculptural++;t.sculpturalWindows+=mesh.windows;}
    stats.maxFaces=Math.max(stats.maxFaces,mesh.F.length);
    if(i===0||i===44){const m2=isCompact?api.buildCompact(p,o):api.build(p,o);if(JSON.stringify(m2)!==JSON.stringify(mesh))stats.deterministic=false;}
  }
  return stats;
}
const stats=run(sandbox.window.AGDP_MaterialArchitectonics);console.log(JSON.stringify(stats,null,2));if(stats.failed.length||!stats.deterministic||Object.values(stats.types).some(t=>t.quietWithWindows))process.exitCode=1;
