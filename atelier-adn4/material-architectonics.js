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
    const symmetry=mode==='reticular'?(r()<.25?'bilateral':'free'):(r()<.07?'bilateral':'free');
    const focus=clamp(Number(sig.focusU)||.5,.17,.83), silence=mode==='reticular'?0:clamp(Number(sig.silenceRatio)||.45,.28,.60);
    const n=mode==='tectonic'?clamp(Math.round(sig.clusterCount||3),2,4):mode==='laminar'?2:4;
    const weights=Array.from({length:n},(_,i)=>Number(sig.rhythm?.[i])||(.7+r()*.6));
    const events=weights.map((w,i)=>{
      const g=nodes[i%Math.max(1,nodes.length)], graphU=Number(g?.u);
      const pos=clamp((i+.5)/n+(Number.isFinite(graphU)?(graphU-.5)*.34+(r()-.5)*.12:(r()-.5)*.36),.08,.92);
      return {u:clamp(focus+(pos-.5)*(1-silence),.10,.90),width:(.026+.065*r())*(mode==='laminar'?2.2:1),strength:clamp(.28+w*.75+(Number(g?.radius)||0)*.18+r()*.46,.30,1.48),polarity:r()<.5?-1:1,role:g?.role||'articulation'};
    });
    const operation=['compression','fold','displacement','expansion'][Math.floor(r()*4)];
    return {version:'AGDP-ADN-4-study.2',mode,family,symmetry,focus,silence,events,operation,phase:r()*Math.PI*2,contrast:.45+.55*r(),axialGain:.68+.32*r(),skew:.25+.65*r(),railProfile:sig.railProfile||'paired-bridge',voidProfile:sig.voidProfile||'shallow-slot',graphEdges:(graph.edges||[]).filter(e=>e.type==='bridge'||e.type==='traverse').length};
  }
  function field(g,u){
    const q=g.symmetry==='bilateral'?Math.min(u,1-u):u;
    let f=0,axial=0;
    for(let i=0;i<g.events.length;i++){
      const e=g.events[i],center=g.symmetry==='bilateral'?Math.min(e.u,1-e.u):e.u,d=Math.abs(q-center)/e.width;
      let w=g.mode==='tectonic'?smooth((1-d)*2.8):Math.pow(Math.max(0,1-d*d),2);
      f=Math.max(f,w*e.strength);axial+=w*(e.polarity||1)*e.strength;
    }
    if(g.mode==='reticular'){
      f=.16+.26*(.5+.5*Math.cos(4*Math.PI*q+(g.symmetry==='bilateral'?0:g.phase)))+.78*f;
    }
    const wave=g.symmetry==='bilateral'?Math.cos(2*Math.PI*u)*.62+Math.cos(4*Math.PI*u)*.18:
      .52*Math.sin(2*Math.PI*u+g.phase)+.29*Math.sin(4*Math.PI*u-g.phase*.73)+.19*Math.sin(6*Math.PI*u+g.phase*.41);
    const twist=g.symmetry==='bilateral'?Math.cos(2*Math.PI*u)*.55:
      Math.sin(2*Math.PI*u-g.phase)*.55+Math.sin(4*Math.PI*u+g.phase)*.30;
    return {mass:clamp(f,0,1.65),axial:clamp(.64*axial+.72*wave,-1,1),twist:clamp(.68*twist+.32*axial,-1,1)};
  }
  function configure(p){
    const g=plan(p), x={...p,studyPlan:g};
    const fw={...(p.featureWeights||{})};
    const presets={tectonic:{lattice:.46,cellular:.25,vessel:.32,dome:.35,wrapped:.44,cage:.32,interweave:.36,continuity:.93},laminar:{lattice:.40,cellular:.32,vessel:.62,dome:.27,wrapped:.88,cage:.45,interweave:.82,continuity:.9},reticular:{lattice:.92,cellular:.56,vessel:.30,dome:.25,wrapped:.45,cage:.94,interweave:.79,continuity:.83}};
    for(const [k,v] of Object.entries(presets[g.mode]))fw[k]=.8*v+.2*(Number(fw[k])||.4);
    x.featureWeights=fw;x.asymmetry=g.symmetry==='bilateral'?.04:.50+.20*g.skew;
    x.faceting=g.mode==='tectonic'?.66:g.mode==='laminar'?.12:.35;
    x.architectural=g.mode==='reticular'?.82:g.mode==='tectonic'?.67:.36;
    x.organic=g.mode==='laminar'?.72:.35;x.smoothness=g.mode==='tectonic'?.45:.76;
    x.nodes=g.mode==='tectonic'?2:0;x.rivets=0;x.screws=0;x.hinges=0;x.spikes=0;
    x.railCount=g.mode==='tectonic'?1:2;x.holes=g.mode==='tectonic'?1:2;
    // Preserve functional envelopes, connectors, and all downstream audits.
    return x;
  }
  // Conforming circumferential mesh. Aperture borders are explicit curves,
  // not a bitmap of deleted grid cells. Every surface shares its boundary IDs.
  function build(p,o){
    const g=p.studyPlan||plan(p),R=Number(o.innerD)/2,W=Number(o.width),closed=!!o.closed;
    if(!(R>0&&W>0))throw Error('ADN4 invalid dimensions');
    const n=Math.max(180,Math.min(320,Math.round(p.segments||240))), per=10;
    const arc=closed?2*Math.PI:2*Math.PI-clamp(Number(o.opening)||45,10,180)*Math.PI/180;
    const wall=Math.max(1.3,Number(p.minFeature)||0),rail=Math.max(wall,1.3);
    const span=Math.max(0,1-2*rail/W), minU=Math.max(.018,rail/(R*arc));
    const r=rng((p.seed||'AGDP')+'|apertures-v2'), windows=[];
    function add(c,h,shape,offset=0,scale=1){
      const a=Math.max(minU,c-h),b=Math.min(1-minU,c+h);
      if(b-a<Math.max(.012,1.0/(R*arc))||span*W<.79)return;
      if(windows.some(w=>a<w.b+minU&&b>w.a-minU))return;
      windows.push({a,b,shape,offset:clamp(offset,-1,1),scale:clamp(scale,.65,1)});
    }
    if(g.mode==='tectonic'&&g.voidProfile!=='none'){
      for(const ev of g.events.slice(0,2)){
        const h=Math.min(.054,ev.width*.58);
        add(ev.u,h,'triangle',g.symmetry==='bilateral'?0:(r()-.5)*1.4,.88);
      }
    }else if(g.mode==='laminar'){
      const cs=g.symmetry==='bilateral'?[.27,.73]:[clamp(g.focus-.15+(r()-.5)*.12,.17,.43),clamp(g.focus+.18+(r()-.5)*.16,.52,.83)];
      for(let k=0;k<cs.length;k++)add(cs[k],g.symmetry==='bilateral'?.125:.075+r()*.07,'lens',g.symmetry==='bilateral'?0:(r()-.5)*1.4,g.symmetry==='bilateral'?1:.79+r()*.21);
    }else if(g.mode==='reticular'){
      const count=o.type==='earCuff'?3:o.type==='ring'?6:8;
      for(let k=0;k<count;k++){
        const c=(k+.5)/count+(g.symmetry==='bilateral'?0:(r()-.5)*.37/count);
        const h=Math.min((g.symmetry==='bilateral'?.36:.24+r()*.16)/count,(1/count-minU)*.44);
        const idx=g.symmetry==='bilateral'?Math.min(k,count-1-k):k;
        add(c,h,['rect','lens','triangle'][idx%3],g.symmetry==='bilateral'?0:(r()-.5)*1.6,g.symmetry==='bilateral'?1:.70+r()*.30);
      }
    }
    // An exactly reflected geometry uses reflected apertures as well.
    if(g.symmetry==='bilateral'&&g.mode==='tectonic'){
      for(const w of windows.slice())add(1-(w.a+w.b)*.5,(w.b-w.a)*.5,w.shape,0,w.scale);
    }
    windows.sort((a,b)=>a.a-b.a);
    function profile(w,u){
      const x=clamp((u-w.a)/(w.b-w.a),0,1),q=Math.abs(2*x-1);
      // Small finite end cap prevents singular triangles at an aperture tip.
      // Cosine-spaced samples resolve the elliptical ends without stair steps.
      let a;
      if(w.shape==='rect'){
        const d=Math.min(x,1-x)/.16;
        a=d>=1?1:Math.sqrt(Math.max(0,1-(1-d)*(1-d)));
      }else if(w.shape==='triangle'){
        a=(Math.sqrt(Math.max(0,1-q*q))*.18+(1-q)*.82);
      }else a=Math.sqrt(Math.max(0,1-q*q));
      const height=span*w.scale*(.035+.965*a);
      const center=w.offset*(span-height)*.80;
      return [center-height,center+height];
    }
    const columns=[0];
    function segment(a,b,w){
      if(b-a<1e-10)return;
      const count=w?Math.max(28,Math.ceil(n*(b-a))):Math.max(1,Math.ceil(n*(b-a)));
      for(let k=1;k<=count;k++){
        const t=k/count,f=w?(1-Math.cos(Math.PI*t))*.5:t;
        columns.push(k===count?b:a+(b-a)*f);
      }
    }
    let prev=0;
    for(const w of windows){segment(prev,w.a,null);segment(w.a,w.b,w);prev=w.b;}
    segment(prev,1,null);
    function limits(u){
      for(const w of windows)if(u>=w.a-1e-10&&u<=w.b+1e-10)return profile(w,u);
      let a=null,b=null;
      for(const w of windows){if(w.b<u)a=w;else if(w.a>u){b=w;break;}}
      const def=[-.12,.12], from=a?profile(a,a.b):def,to=b?profile(b,b.a):def;
      const x=smooth((u-(a?a.b:0))/Math.max(1e-9,(b?b.a:1)-(a?a.b:0)));
      return [from[0]*(1-x)+to[0]*x,from[1]*(1-x)+to[1]*x];
    }
    const V=[],F=[],ids=new Map(),num=columns.length-1,m=3*per;
    const levels=columns.map(u=>{
      const [lo,hi]=limits(u), v=[];
      for(let j=0;j<=m;j++){
        if(j<=per)v.push(-1+(lo+1)*j/per);
        else if(j<=2*per)v.push(lo+(hi-lo)*(j-per)/per);
        else v.push(hi+(1-hi)*(j-2*per)/per);
      }return v;
    });
    function vert(i,j,outer){
      if(closed)i=(i+num)%num;
      const key=i+':'+j+':'+outer;if(ids.has(key))return ids.get(key);
      const u=columns[i],t=-arc/2+arc*u,v=levels[i][j],f=field(g,u);
      const edge=closed?1:smooth(Math.min(u,1-u)*10);
      const a=f.mass*edge,shift=f.axial*edge,twist=f.twist*edge;
      const wear=o.type==='earCuff'?.60:o.type==='cuffBracelet'?.78:1;
      const widen=g.mode==='laminar'?.29:g.mode==='reticular'?.16:.24;
      const width=1+widen*clamp(a,0,1.35);
      const comfort=o.type==='ring'?.15*v*v:0;
      // A common axial centerline, cross-section tilt, and asymmetric edge
      // flare. The bore radius is unchanged and the v mapping is monotone.
      const z=W*(.5*v*width+.29*wear*g.axialGain*shift+.085*wear*twist*(v*v-.35)
        +(outer?.13:0)*wear*twist);
      const localFacet=g.mode==='tectonic'?(.17*Math.abs(v)+.09*Math.abs(Math.sin(3*Math.PI*v))):.05*Math.abs(v);
      const memory=g.mode==='laminar'?.13*Math.exp(-v*v/.018):g.mode==='reticular'?.15*Math.exp(-Math.pow(Math.abs(v)-.72,2)/.025):.04;
      const gesture=g.operation==='compression'?-.14:g.operation==='expansion'?.23:g.operation==='fold'?.12:.05;
      const skew=g.symmetry==='bilateral'?0:.26*g.skew*shift*v;
      const delta=wall*(.09+(g.mode==='tectonic'?.91:g.mode==='laminar'?.62:.38)*a+gesture*a*(1-v*v)+memory-localFacet+skew);
      const ri=R+comfort,ro=ri+Math.max(wall,wall+delta);
      let x=(outer?ro:ri)*Math.cos(t),y=(outer?ro:ri)*Math.sin(t);
      if(o.type==='cuffBracelet'){x*=1.20;y*=.85;}
      const id=V.length;V.push([x,y,z]);ids.set(key,id);return id;
    }
    function q(a,b,c,d){F.push([a,b,c],[a,c,d]);}
    const active=columns.slice(0,-1).map((u,i)=>windows.some(w=>(u+columns[i+1])*.5>w.a&&(u+columns[i+1])*.5<w.b));
    const solid=(i,j)=>j>=0&&j<m&&(closed||i>=0&&i<num)&&!(active[(i+num)%num]&&j>=per&&j<2*per);
    for(let i=0;i<num;i++)for(let j=0;j<m;j++)if(solid(i,j)){
      const a=vert(i,j,1),b=vert(i+1,j,1),c=vert(i+1,j+1,1),d=vert(i,j+1,1);
      const A=vert(i,j,0),B=vert(i+1,j,0),C=vert(i+1,j+1,0),D=vert(i,j+1,0);
      q(a,b,c,d);q(A,D,C,B);
      if(!solid(i,j-1))q(a,A,B,b);
      if(!solid(i+1,j))q(b,B,C,c);
      if(!solid(i,j+1))q(c,C,D,d);
      if(!solid(i-1,j))q(d,D,A,a);
    }
    return {V,F,plan:g,windows:windows.length,wall,apertureMethod:'conforming-parametric-v2'};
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
