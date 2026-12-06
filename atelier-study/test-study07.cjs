// node atelier-study/test-study07.cjs [optional Study 06 material-architectonics.js path]
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
function load(file){const box={window:{}};vm.runInNewContext(fs.readFileSync(file,'utf8'),box);return box.window.AGDP_MaterialArchitectonics;}
function test(api,old){
 const stats={passed:0,failed:[],pairs:0,unchanged:0,types:{},maxPairBodyG:0,over22G:0};
 const depth=m=>{let lo=Infinity,hi=-Infinity;for(const v of m.V){lo=Math.min(lo,v[2]);hi=Math.max(hi,v[2]);}return hi-lo;};
 for(const type of ['ring','bangle','cuffBracelet','earCuff','pendant','brooch','cufflinks','hoopEarring'])for(let i=0;i<45;i++){
  const p=api.configure({seed:'study07-'+i,collectionSeed:'collection-'+i%5,minFeature:1.3,segments:180,sculpturality:i%15/14,freedom:.30+(i%7)/10});
  const compact=['pendant','brooch','cufflinks','hoopEarring'].includes(type);
  const o=compact?{type,outerR:type==='hoopEarring'?6.4+(i%9)*(17.5-6.4)/8:type==='cufflinks'?6:10,depth:2.6+(i%7)*.5,targetW:26,targetH:20}:{type,innerD:type==='ring'?14+i%10:type==='earCuff'?10+i%5:50+i%20,width:3.6+i%7*.45,closed:type==='ring'||type==='bangle',opening:70};
  const m=compact?api.buildCompact(p,o):api.build(p,o),a=api.audit(m);
  if(!a.ok)stats.failed.push({type,i,a});else stats.passed++;
  const t=stats.types[type]||(stats.types[type]={n:0,newDepth:0,oldDepth:0,windows:0});t.n++;t.newDepth+=depth(m);t.windows+=m.windows;
  if(old){const q=compact?old.buildCompact(p,o):old.build(p,o);t.oldDepth+=depth(q);if(!compact){if(JSON.stringify(m.V)!==JSON.stringify(q.V)||JSON.stringify(m.F)!==JSON.stringify(q.F))throw Error('annular regression');stats.unchanged++;}}
  if(['brooch','cufflinks','hoopEarring'].includes(type)&&(!m.mount||!m.mount.every(Number.isFinite)))throw Error('missing mount');
  if(type==='hoopEarring'){
   const pair=api.anatomicalPair(m.V,m.F,20),n=m.V.length,k=m.F.length;
   if(!pair.V.slice(0,n).every((v,j)=>v[0]<=-3+1e-8&&Math.abs(v[0]+pair.V[j+n][0])<1e-9&&v[1]===pair.V[j+n][1]&&v[2]===pair.V[j+n][2]))throw Error('mirror or spacing');
   const left=api.audit({V:pair.V.slice(0,n),F:pair.F.slice(0,k)}),right=api.audit({V:pair.V.slice(n),F:pair.F.slice(k).map(f=>f.map(j=>j-n))});
   if(!left.ok||!right.ok||Math.abs(left.volume-right.volume)>1e-6)throw Error('mirror winding');
   stats.pairs++;const grams=a.volume*2*.01036;stats.maxPairBodyG=Math.max(stats.maxPairBodyG,grams);if(grams>22)stats.over22G++;
  }
 }
 for(const t of Object.values(stats.types)){t.newDepth/=t.n;t.oldDepth/=t.n;}
 return stats;
}
const stats=test(load(path.join(__dirname,'material-architectonics.js')),process.argv[2]?load(process.argv[2]):null);console.log(JSON.stringify(stats,null,2));if(stats.failed.length||stats.over22G)process.exitCode=1;
