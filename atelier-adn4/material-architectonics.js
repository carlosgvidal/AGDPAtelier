/* AGDP ADN-4 / public experimental grammar */
window.AGDP_MaterialArchitectonics = (function materialArchitectonics(){
  'use strict';
  const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
  const smooth=x=>{x=clamp(x,0,1);return x*x*(3-2*x);};
  function rng(seed){let h=2166136261;for(const c of String(seed)){h=Math.imul(h^c.charCodeAt(0),16777619);}return ()=>{h=(h+0x6D2B79F5)|0;let t=Math.imul(h^(h>>>15),1|h);t^=t+Math.imul(t^(t>>>7),61|t);return ((t^(t>>>14))>>>0)/4294967296;};}
  const modes=['tectonic','laminar','reticular'];
  function plan(p){
    const r=rng((p.seed||'AGDP')+'|ADN4'), c=rng((p.collectionSeed||p.seed||'AGDP')+'|architecture');
    const family=modes[Math.floor(c()*3)], mode=modes.includes(p.studyMode)?p.studyMode:r()<.76?family:modes[Math.floor(r()*3)];
    const sig=p.motifSignature||{}, graph=p.loadGraph||{}, nodes=(graph.nodes||[]).filter(n=>n.id!=='loop0');
    const symmetry=mode==='reticular'?(r()<.72?'bilateral':'free'):(r()<.18?'bilateral':'free');
    const focus=clamp(Number(sig.focusU)||.5,.22,.78), silence=mode==='reticular'?0:clamp(Number(sig.silenceRatio)||.45,.28,.60);
    const n=mode==='tectonic'?clamp(Math.round(sig.clusterCount||3),2,4):mode==='laminar'?2:4;
    const weights=Array.from({length:n},(_,i)=>Number(sig.rhythm?.[i])||(.7+r()*.6));
    const events=weights.map((w,i)=>{
      const g=nodes[i%Math.max(1,nodes.length)], graphU=Number(g?.u);
      const pos=clamp((i+.5)/n+(Number.isFinite(graphU)?(graphU-.5)*.19:(r()-.5)*.12),.08,.92);
      return {u:clamp(focus+(pos-.5)*(1-silence),.10,.90),width:(.035+.035*r())*(mode==='laminar'?2.2:1),strength:clamp(.55+w*.65+(Number(g?.radius)||0)*.15,.55,1.25),role:g?.role||'articulation'};
    });
    const operation=['compression','fold','displacement','expansion'][Math.floor(r()*4)];
    return {version:'AGDP-ADN-4-study',mode,family,symmetry,focus,silence,events,operation,phase:r()*Math.PI*2,contrast:.45+.55*r(),railProfile:sig.railProfile||'paired-bridge',voidProfile:sig.voidProfile||'shallow-slot',graphEdges:(graph.edges||[]).filter(e=>e.type==='bridge'||e.type==='traverse').length};
  }
  function field(g,u){
    const q=g.symmetry==='bilateral'?Math.min(u,1-u):u;
    let f=0,axial=0;
    for(let i=0;i<g.events.length;i++){
      const e=g.events[i],center=g.symmetry==='bilateral'?Math.min(e.u,1-e.u):e.u,d=Math.abs(q-center)/e.width;
      let w=g.mode==='tectonic'?smooth((1-d)*2.8):Math.pow(Math.max(0,1-d*d),2);
      f=Math.max(f,w*e.strength);axial+=w*(i%2?-.65:1);
    }
    if(g.mode==='reticular'){f=.24+.33*(.5+.5*Math.cos(4*Math.PI*u))+.3*f;axial*=.35;}
    return {mass:f,axial:clamp(axial,-1,1)};
  }
  function configure(p){
    const g=plan(p), x={...p,studyPlan:g};
    const fw={...(p.featureWeights||{})};
    const presets={tectonic:{lattice:.46,cellular:.25,vessel:.32,dome:.35,wrapped:.44,cage:.32,interweave:.36,continuity:.93},laminar:{lattice:.40,cellular:.32,vessel:.62,dome:.27,wrapped:.88,cage:.45,interweave:.82,continuity:.9},reticular:{lattice:.92,cellular:.56,vessel:.30,dome:.25,wrapped:.45,cage:.94,interweave:.79,continuity:.83}};
    for(const [k,v] of Object.entries(presets[g.mode]))fw[k]=.8*v+.2*(Number(fw[k])||.4);
    x.featureWeights=fw;x.asymmetry=g.symmetry==='bilateral'?.05:.36;
    x.faceting=g.mode==='tectonic'?.66:g.mode==='laminar'?.12:.35;
    x.architectural=g.mode==='reticular'?.82:g.mode==='tectonic'?.67:.36;
    x.organic=g.mode==='laminar'?.72:.35;x.smoothness=g.mode==='tectonic'?.45:.76;
    x.nodes=g.mode==='tectonic'?2:0;x.rivets=0;x.screws=0;x.hinges=0;x.spikes=0;
    x.railCount=g.mode==='tectonic'?1:2;x.holes=g.mode==='tectonic'?1:2;
    // Preserve functional envelopes, connectors, and all downstream audits.
    return x;
  }
  function build(p,o){
    const g=p.studyPlan||plan(p),R=Number(o.innerD)/2,W=Number(o.width),closed=!!o.closed;
    if(!(R>0&&W>0))throw Error('ADN4 invalid dimensions');
    const n=Math.max(160,Math.min(320,Math.round(p.segments||220))),m=36;
    const arc=closed?2*Math.PI:2*Math.PI-clamp(Number(o.opening)||45,10,180)*Math.PI/180;
    const wall=Math.max(1.3,Number(p.minFeature)||0),rail=Math.max(wall,1.4),reserve=Math.min(.47,rail/(W*.82));
    const windows=[];
    const maxSpan=Math.max(0,1-2*reserve);
    const minU=Math.max(.018,rail/(R*arc));
    function add(c,h,shape,vertical=0,scale=1){
      const a=Math.max(minU,c-h),b=Math.min(1-minU,c+h);
      if(b-a<Math.max(2/n,1.0/(R*arc))||maxSpan*W*.82<.8)return;
      if(windows.some(w=>a<w.b+minU&&b>w.a-minU))return;
      windows.push({a,b,shape,vertical,scale});
    }
    if(g.mode==='tectonic'&&g.voidProfile!=='none'){
      for(const e of g.events.slice(0,2))add(e.u,Math.min(.035,e.width*.53),'triangle',0,.85);
    }else if(g.mode==='laminar'){
      const cs=g.symmetry==='bilateral'?[.26,.74]:[clamp(g.focus-.17,.20,.46),clamp(g.focus+.17,.54,.80)];
      for(const c of cs)add(c,.105+g.contrast*.035,'lens',0,1);
    }else if(g.mode==='reticular'){
      const count=o.type==='earCuff'?3:o.type==='ring'?6:8;
      for(let k=0;k<count;k++){
        const c=(k+.5)/count, h=Math.min(.39/count,(1/count-minU)*.5);
        const idx=Math.min(k,count-1-k);
        add(c,h,['rect','lens','triangle'][idx%3],0,1);
      }
    }
    function hole(i,j){
      const u=(i+.5)/n,v=(j+.5)/m-.5;
      for(const w of windows){
        if(u<=w.a||u>=w.b)continue;
        const x=(u-w.a)/(w.b-w.a),q=Math.abs(2*x-1);
        const profile=w.shape==='rect'?Math.min(1,(1-q)*4):w.shape==='triangle'?1-q:Math.sqrt(Math.max(0,1-q*q));
        if(Math.abs(v-w.vertical)<maxSpan*.5*w.scale*profile)return true;
      }return false;
    }
    const H=Array.from({length:n},(_,i)=>Array.from({length:m},(_,j)=>hole(i,j)));
    // Eliminate checkerboard contacts at aperture corners: edge-only solids.
    for(let pass=0;pass<3;pass++)for(let i=0;i<n-1;i++)for(let j=0;j<m-1;j++){
      const a=H[i][j],b=H[i+1][j],c=H[i][j+1],d=H[i+1][j+1];
      if(a===d&&b===c&&a!==b){if(a)H[i][j]=false;else H[i+1][j]=false;}
    }
    const V=[],F=[],ids=new Map();
    function vert(i,j,outer){
      if(closed)i=(i+n)%n;
      const key=i+':'+j+':'+outer;if(ids.has(key))return ids.get(key);
      const u=i/n,t=-arc/2+arc*u,v=2*j/m-1, f=field(g,u);
      const seam=closed?smooth(Math.min(u,1-u)*18):smooth(Math.min(u,1-u)*13);
      const a=f.mass*seam,shift=f.axial*seam;
      const widen=g.mode==='laminar'?.24:g.mode==='reticular'?.13:.16;
      const z=W*.5*v*(1-widen+widen*clamp(a,0,1)) + W*.065*shift*(1-v*v);
      const comfort=o.type==='ring'?.15*v*v:0;
      const localFacet=g.mode==='tectonic'?(.18*Math.abs(v)+.10*Math.abs(Math.sin(3*Math.PI*v))):.05*Math.abs(v);
      const memory=g.mode==='laminar'?.13*Math.exp(-v*v/.018):g.mode==='reticular'?.15*Math.exp(-Math.pow(Math.abs(v)-.72,2)/.025):.04;
      const gesture=g.operation==='compression'?-.14:g.operation==='expansion'?.23:g.operation==='fold'?.12:.05;
      const delta=wall*(.08+(g.mode==='tectonic'?.78:g.mode==='laminar'?.54:.25)*a+gesture*a*(1-v*v)+memory-localFacet);
      const ri=R+comfort, ro=ri+Math.max(wall,wall+delta);
      let x=(outer?ro:ri)*Math.cos(t),y=(outer?ro:ri)*Math.sin(t);
      if(o.type==='cuffBracelet'){x*=1.20;y*=.85;}
      const id=V.length;V.push([x,y,z]);ids.set(key,id);return id;
    }
    function q(a,b,c,d){F.push([a,b,c],[a,c,d]);}
    const solid=(i,j)=>j>=0&&j<m&&(closed||i>=0&&i<n)&&!H[(i+n)%n][j];
    for(let i=0;i<n;i++)for(let j=0;j<m;j++)if(solid(i,j)){
      const a=vert(i,j,1),b=vert(i+1,j,1),c=vert(i+1,j+1,1),d=vert(i,j+1,1);
      const A=vert(i,j,0),B=vert(i+1,j,0),C=vert(i+1,j+1,0),D=vert(i,j+1,0);
      q(a,b,c,d);q(A,D,C,B);
      if(!solid(i,j-1))q(a,A,B,b);
      if(!solid(i+1,j))q(b,B,C,c);
      if(!solid(i,j+1))q(c,C,D,d);
      if(!solid(i-1,j))q(d,D,A,a);
    }
    return {V,F,plan:g,windows:windows.length,wall};
  }
  function audit(mesh){
    const {V,F}=mesh, edges=new Map(),parent=V.map((_,i)=>i);
    const find=i=>{while(parent[i]!==i){parent[i]=parent[parent[i]];i=parent[i];}return i;};
    let vol=0,degenerate=0;
    for(const f of F){
      const a=V[f[0]],b=V[f[1]],c=V[f[2]],x=b.map((v,i)=>v-a[i]),y=c.map((v,i)=>v-a[i]),cross=[x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]];
      if(Math.hypot(...cross)<1e-10)degenerate++;
      vol+=(a[0]*(b[1]*c[2]-b[2]*c[1])+a[1]*(b[2]*c[0]-b[0]*c[2])+a[2]*(b[0]*c[1]-b[1]*c[0]))/6;
      for(let i=0;i<3;i++){const a=f[i],b=f[(i+1)%3],k=Math.min(a,b)+':'+Math.max(a,b),e=edges.get(k)||[0,0];e[0]++;e[1]+=a<b?1:-1;edges.set(k,e);parent[find(a)]=find(b);}
    }
    const bad=[...edges.values()].filter(e=>e[0]!==2||e[1]!==0).length,components=new Set(V.map((_,i)=>find(i))).size;
    return {ok:bad===0&&components===1&&vol>0&&degenerate===0&&V.every(v=>v.every(Number.isFinite)),bad,components,volume:vol,degenerate};
  }
  return Object.freeze({plan,field,configure,build,audit});
})();
