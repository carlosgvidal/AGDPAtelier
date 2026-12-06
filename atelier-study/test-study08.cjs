// node atelier-study/test-study08.cjs
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const read=f=>fs.readFileSync(path.join(__dirname,f),'utf8');const sandbox={window:{}};vm.runInNewContext(read('material-architectonics.js'),sandbox);
function test(api,geo,viewport){
 const stats={cufflinkBodyPairs:0,asymmetricFixturePairs:0,earringBodyPairs:0,minCufflinkGapMm:Infinity,maxVolumeDifferenceMm3:0};
 const eq=(a,b,t=1e-8)=>Math.abs(a-b)<t;
 function check(m,spacing,gap){
   const pair=api.anatomicalPair(m.V,m.F,spacing),n=m.V.length,k=m.F.length;
   if(pair.V.length!==2*n||pair.F.length!==2*k)throw Error('pair count');
   let rightMin=Infinity,leftMax=-Infinity;
   for(let i=0;i<n;i++){
     const a=pair.V[i],b=pair.V[n+i],src=m.V[i];
     if(!eq(a[0],-b[0])||a[1]!==b[1]||a[2]!==b[2]||a[1]!==src[1]||a[2]!==src[2])throw Error('reflection or front/back mismatch');
     rightMin=Math.min(rightMin,b[0]);leftMax=Math.max(leftMax,a[0]);
   }
   if(rightMin-leftMax<gap-1e-8)throw Error('gap');
   for(let i=0;i<k;i++){
     const a=pair.F[i],b=pair.F[k+i];
     if(a[0]+n!==b[0]||a[1]+n!==b[2]||a[2]+n!==b[1])throw Error('triangle winding');
   }
   const left=api.audit({V:pair.V.slice(0,n),F:pair.F.slice(0,k)});
   const right=api.audit({V:pair.V.slice(n),F:pair.F.slice(k).map(f=>f.map(j=>j-n))});
   const src=api.audit(m),delta=Math.max(Math.abs(left.volume-right.volume),Math.abs(left.volume-src.volume));
   if(!src.ok||!left.ok||!right.ok||delta>1e-6)throw Error('topology or volume');
   stats.maxVolumeDifferenceMm3=Math.max(stats.maxVolumeDifferenceMm3,delta);
   return rightMin-leftMax;
 }
 for(const type of ['cufflinks','hoopEarring'])for(let i=0;i<45;i++){
   const p=api.configure({seed:'study08-'+i,collectionSeed:'collection-'+i%5,minFeature:1.3,segments:180,sculpturality:i%15/14,freedom:.30+(i%7)/10});
   const m=api.buildCompact(p,{type,outerR:type==='cufflinks'?9:6.4+(i%9)*(17.5-6.4)/8,depth:3.2+(i%7)*.5});
   const xs=m.V.map(v=>v[0]),span=Math.max(...xs)-Math.min(...xs),gap=type==='cufflinks'?12:6;
   const actual=check(m,span+gap,gap);
   if(type==='cufflinks'){stats.cufflinkBodyPairs++;stats.minCufflinkGapMm=Math.min(stats.minCufflinkGapMm,actual);}else stats.earringBodyPairs++;
 }
 // Closed asymmetric fixture with a laterally offset rear tip; verifies
 // that even the non-central posterior geometry reflects without flipping Z.
 for(let i=0;i<12;i++){
   const V=[[2,1,2],[5,1,2],[2,4,2],[3+i*.1,2,-9]];
   const F=[[0,1,2],[0,3,1],[1,3,2],[2,3,0]];
   check({V,F},30,12);stats.asymmetricFixturePairs++;
 }
 if(!geo.includes('anatomicalPair(unitMesh.V,unitMesh.F,pairSpacing)')||!geo.includes('meshToManifold(wasm,pair.V,pair.F)')||!geo.includes("p.cufflinkPairPresentation='sagittalReflectionX_sameFrontZ'"))throw Error('cufflink route missing');
 if(viewport.includes("_arrangePairedComponents(geometry,{pairSpacingScale:.85})"))throw Error('viewport alters pair');
 return stats;
}
console.log(JSON.stringify(test(sandbox.window.AGDP_MaterialArchitectonics,read('configurator.geometry.js'),read('configurator.viewport.js')),null,2));
