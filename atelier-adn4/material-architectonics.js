/* AGDP ADN-4 / public experimental grammar */
window.AGDP_MaterialArchitectonics = (function materialArchitectonics(){
  'use strict';
  const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
  const smooth=x=>{x=clamp(x,0,1);return x*x*(3-2*x);};
  function rng(seed){let h=2166136261;for(const c of String(seed)){h=Math.imul(h^c.charCodeAt(0),16777619);}return ()=>{h=(h+0x6D2B79F5)|0;let t=Math.imul(h^(h>>>15),1|h);t^=t+Math.imul(t^(t>>>7),61|t);return ((t^(t>>>14))>>>0)/4294967296;};}
  const modes=['tectonic','laminar','reticular'];
  // Expression and freedom are independent, continuous and seed-reproducible.
  function plan(p){
    const r=rng((p.seed||'AGDP')+'|ADN4-03'), c=rng((p.collectionSeed||p.seed||'AGDP')+'|architecture');
    const family=modes[Math.floor(c()*3)];
    const expression=Number.isFinite(p.sculpturality)?clamp(p.sculpturality,0,1):r();
    const freedom=Number.isFinite(p.freedom)?clamp(p.freedom,0,1):.30+.70*r();
    const mode=modes.includes(p.studyMode)?p.studyMode:r()<.67-.37*freedom?family:modes[Math.floor(r()*3)];
    const sig=p.motifSignature||{}, graph=p.loadGraph||{}, nodes=(graph.nodes||[]).filter(n=>n.id!=='loop0');
    const sympathy=mode==='reticular'?.26:.12;
    const symmetry=r()<sympathy*(1-.65*freedom)?'bilateral':'free';
    const focus=clamp((Number(sig.focusU)||.5)*(1-freedom)+(.12+.76*r())*freedom,.10,.90);
    const silence=clamp(.73-.58*expression+(r()-.5)*.20+(mode==='reticular'?-.09:0),.04,.85);
    const n=1+Math.floor((1+5*expression)*r()+expression*2);
    const events=Array.from({length:n},(_,i)=>{
      const node=nodes[i%Math.max(1,nodes.length)], graphU=Number(node?.u);
      const ordered=(i+.5)/n, random=Number.isFinite(graphU)?(.45*graphU+.55*r()):r();
      const pos=ordered*(1-freedom)+random*freedom;
      const u=clamp(focus+(pos-.5)*(1-silence),.04,.96);
      const rhythm=Number(sig.rhythm?.[i])||(.3+r()*.8);
      return {u,width:(.025+.115*r())*(.70+.60*expression),strength:clamp(.16+rhythm*.44+r()*.76,.18,1.35),polarity:r()<.5?-1:1,edge:r()*2-1,operation:r(),role:node?.role||'articulation'};
    });
    const blend=Array.from({length:3},(_,i)=>(i===modes.indexOf(mode)?1.1:.08)+freedom*r()*1.4);
    const total=blend.reduce((a,b)=>a+b,0), mix=Object.fromEntries(modes.map((m,i)=>[m,blend[i]/total]));
    return {version:'AGDP-ADN-4-study.8',mode,family,symmetry,focus,silence,events,mix,expression,freedom,phase:r()*Math.PI*2,phase2:r()*Math.PI*2,contrast:.35+.65*r(),axialGain:.65+.35*r(),skew:.25+.65*r(),railProfile:sig.railProfile||'paired-bridge',voidProfile:sig.voidProfile||'shallow-slot'};
  }
  function field(g,u){
    const q=g.symmetry==='bilateral'?Math.min(u,1-u):u;
    let mass=0,axial=0,edge=0,gesture=0,activity=0;
    for(const e of g.events){
      const center=g.symmetry==='bilateral'?Math.min(e.u,1-e.u):e.u;
      const d0=Math.abs(q-center),d=Math.min(d0,1-d0)/e.width;
      const soft=Math.pow(Math.max(0,1-d*d),2), hard=smooth((1-d)*2.8);
      const w=soft*(1-g.mix.tectonic)+hard*g.mix.tectonic;
      mass+=w*e.strength;axial+=w*e.polarity*e.strength;edge+=w*e.edge;
      gesture+=w*(e.operation*2-1);activity=Math.max(activity,w);
    }
    const x=g.symmetry==='bilateral'?0:g.phase;
    const wave=.58*Math.cos(2*Math.PI*u+x)+.27*Math.cos(4*Math.PI*u-x*.73)+.15*Math.cos(6*Math.PI*u+x*.41);
    const twist=.65*Math.cos(2*Math.PI*u-x)+.35*Math.cos(4*Math.PI*u+x);
    const amplitude=.10+.90*Math.pow(g.expression,1.25);
    return {mass:clamp(mass,0,1.65)*amplitude,axial:clamp(.64*axial+.65*wave,-1,1)*amplitude,
      twist:clamp(.62*twist+.38*axial,-1,1)*amplitude,edge:clamp(edge,-1,1)*amplitude,
      gesture:clamp(gesture,-1,1)*amplitude,opening:clamp((.25+.75*activity)*(.65+.35*g.mix.laminar),0,1),activity};
  }
  function configure(p){
    const g=plan(p), x={...p,studyPlan:g};
    const fw={...(p.featureWeights||{})};
    const presets={tectonic:{lattice:.46,cellular:.25,vessel:.32,dome:.35,wrapped:.44,cage:.32,interweave:.36,continuity:.93},laminar:{lattice:.40,cellular:.32,vessel:.62,dome:.27,wrapped:.88,cage:.45,interweave:.82,continuity:.9},reticular:{lattice:.92,cellular:.56,vessel:.30,dome:.25,wrapped:.45,cage:.94,interweave:.79,continuity:.83}};
    for(const k of Object.keys(presets.tectonic)){
      const v=modes.reduce((a,m)=>a+g.mix[m]*presets[m][k],0);
      fw[k]=k==='continuity'?clamp(.93-.16*g.expression,0,1):clamp((.68*v+.32*(Number(fw[k])||.4))*(.30+.70*g.expression),.04,1);
    }
    x.featureWeights=fw;x.asymmetry=g.symmetry==='bilateral'?.04:.22+.48*g.freedom;
    x.faceting=(.12+.50*g.mix.tectonic)*(.25+.75*g.expression);
    x.architectural=(.25+.65*g.mix.reticular)*(.30+.70*g.expression);
    x.organic=.42+.45*g.mix.laminar;x.smoothness=.73+.18*g.mix.laminar;
    x.nodes=Math.floor(3*g.expression*g.mix.tectonic);x.rivets=0;x.screws=0;x.hinges=0;x.spikes=0;
    x.railCount=g.expression<.28?0:Math.round(2*g.expression);x.holes=g.expression<.28?0:Math.round(3*g.expression);
    x.surfaceRelief=(Number(p.surfaceRelief)||0)*(.15+.85*g.expression);
    x.sideRelief=(Number(p.sideRelief)||0)*(.15+.85*g.expression);
    return x;
  }
  // Both annular and compact domains use this exact field, aperture planner,
  // conforming grid and boundary stitching. Only the coordinate map changes.
  // Conforming circumferential mesh. Aperture borders are explicit curves,
  // not a bitmap of deleted grid cells. Every surface shares its boundary IDs.
  function build(p,o){
    const g=p.studyPlan||plan(p),compact=!!o.compact;
    const R=Number(o.innerD)/2,W=Number(o.width),closed=!!o.closed;
    if(!(R>0&&W>0))throw Error('ADN4 invalid dimensions');
    const n=Math.max(180,Math.min(320,Math.round(p.segments||240))), per=10;
    const arc=closed?2*Math.PI:2*Math.PI-clamp(Number(o.opening)||45,10,180)*Math.PI/180;
    const wall=Math.max(1.3,Number(p.minFeature)||0),rail=Math.max(wall,1.3);
    const span=Math.max(0,1-2*rail/W), minU=Math.max(.018,rail/(o.compact?.ribbon?o.compact.length:R*arc));
    const r=rng((p.seed||'AGDP')+'|apertures-v3'), windows=[];
    const expression=g.expression, freedom=g.freedom;
    const length=o.compact?.ribbon?o.compact.length:R*arc;
    // Apertures are derived from local activity and physical surface dimensions.
    // Continuous exponents and drift replace a catalogue of named polygons.
    function add(c,h,scale,offset,power,bend,taper,mirror=false){
      const a=c-h,b=c+h;
      if(a<minU||b>1-minU||b-a<Math.max(.009,1.25/length)||span*W<.65)return false;
      if(windows.some(w=>a<w.b+minU&&b>w.a-minU))return false;
      const protectedMount=(aa,bb)=>o.compact?.mountU!=null&&aa<o.compact.mountU+o.compact.mountReserve&&bb>o.compact.mountU-o.compact.mountReserve;
      if(protectedMount(a,b))return false;
      const w={a,b,scale,offset,power,bend,taper};
      if(mirror){
        const ma=1-b,mb=1-a;
        if(ma<b+minU||protectedMount(ma,mb)||windows.some(w=>ma<w.b+minU&&mb>w.a-minU))return false;
        windows.push(w,{a:ma,b:mb,scale,offset,power,bend:-bend,taper:-taper});
      }else windows.push(w);
      return true;
    }
    const budget=expression<.16?0:Math.floor((.7+expression*5.8+g.mix.reticular*2.0)*(.55+.65*r()));
    const maxWindows=Math.min(o.type==='earCuff'?4:compact&&o.type==='cufflinks'?4:compact?6:8,budget);
    const coverageLimit=.07+.40*expression;
    let coverage=0;
    const candidates=[];
    for(let k=0;k<42;k++){
      const u=.06+.88*r(), f=field(g,u);
      const score=f.opening*(1-freedom*.55)+r()*(.25+.65*freedom);
      candidates.push({u,score});
    }
    candidates.sort((a,b)=>b.score-a.score);
    for(const candidate of candidates){
      if(windows.length>=maxWindows||coverage>=coverageLimit)break;
      const c=g.symmetry==='bilateral'?Math.min(candidate.u,1-candidate.u):candidate.u;
      const f=field(g,c);
      const targetHeight=Math.min(span*W, W*(.11+.42*expression)*(.60+.40*r()));
      if(targetHeight<.42)continue;
      const aspect=1.8+5.2*r()+2.6*g.mix.laminar;
      const half=Math.min(.16,targetHeight*aspect/(2*length),(.035+.12*expression)*(.65+.35*f.opening));
      const scale=clamp(targetHeight/(span*W),.08,.98);
      const power=.32+.30*r(); // flatter slits through rounded organic openings
      const offset=(r()-.5)*1.1*freedom;
      const bend=(r()-.5)*1.45*freedom*expression,taper=(r()-.5)*.85*freedom;
      const mirror=g.symmetry==='bilateral'&&!o.compact?.ribbon;
      if(windows.length+(mirror?2:1)>maxWindows||coverage+2*half*(mirror?2:1)>coverageLimit)continue;
      if(add(c,half,scale,offset,power,bend,taper,mirror))coverage+=2*half*(mirror?2:1);
    }
    windows.sort((a,b)=>a.a-b.a);
    function profile(w,u){
      const x=clamp((u-w.a)/(w.b-w.a),0,1),t=2*x-1;
      // Curvature is smooth in the aperture interior; a small finite tip
      // protects the conforming grid from singular triangles.
      const envelope=Math.pow(Math.max(0,1-t*t),w.power);
      const local=1+w.taper*t*.55;
      const height=clamp(span*w.scale*(.018+.982*envelope)*local,span*.001,span*.98);
      const drift=w.offset+w.bend*Math.sin(Math.PI*t);
      const center=clamp(drift,-.92,.92)*(span-height)*.80;
      return [center-height,center+height];
    }
    const columns=[0];
    function segment(a,b,w){
      if(b-a<1e-10)return;
      const count=w?Math.max(48,Math.ceil(n*(b-a)*1.25)):Math.max(1,Math.ceil(n*(b-a)));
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
    function ribbonPoint(u,v,outer){
      const d=o.compact,f=field(g,u),expr=g.expression;
      const taper=.28+.72*smooth(Math.min(u,1-u)/(.055+.065*d.endShape));
      const rhythm=.84+.16*Math.cos(2*Math.PI*u+d.phase)+.22*expr*f.mass;
      let half=d.width*.5*taper*rhythm;
      const mount=d.mountU==null?0:smooth(1-Math.abs(u-d.mountU)/d.mountReserve);
      if(mount>0)half=Math.max(half,d.mountHalfWidth*mount);
      let sway=d.width*(.12*Math.sin(2*Math.PI*u+d.phase)+.15*expr*Math.sin(3*Math.PI*u+d.phase*.7)+.22*f.edge);
      let center=d.depth*(.48*f.axial+.19*f.twist*v+.16*f.gesture*(1-v*v)+.14*expr*Math.sin(2*Math.PI*u+d.phase)*v);
      if(d.earring){
        // Open trajectory regimes: folded strip and bowed crescent.
        const bow=Math.sin(Math.PI*u);
        sway+=d.length*d.bow*bow;
        center+=d.depth*d.sag*bow*(.75+.25*v);
        const fix=smooth((u-.68)/.20),q=d.mountU,ff=field(g,q);
        const fixedSway=d.width*(.12*Math.sin(2*Math.PI*q+d.phase)+.15*expr*Math.sin(3*Math.PI*q+d.phase*.7)+.22*ff.edge)+d.length*d.bow*Math.sin(Math.PI*q);
        const fixedZ=d.depth*(.48*ff.axial+.16*ff.gesture*(1-v*v)+d.sag*Math.sin(Math.PI*q)*.75);
        sway=sway*(1-fix)+fixedSway*fix;
        center=center*(1-fix)+fixedZ*fix;
        half=Math.max(half,1.45*smooth((u-.72)/.16));
      }
      // Cross sections are volumes in a moving frame, not a displaced
      // flat face. X stays monotone: each section is an injective map of
      // (v, thickness), even when the section twists around its own axis.
      const protect=d.mountU==null?0:smooth(1-Math.abs(u-d.mountU)/(d.mountReserve*1.45));
      const endProtect=d.vertical?smooth((u-.72)/.17):0;
      const lock=Math.max(protect,endProtect);
      const activity=clamp(f.mass,0,1.4),shape=clamp(1-v*v,0,1);
      const exponent=.55+.60*g.mix.tectonic;
      const roundness=Math.pow(shape,exponent);
      const size=d.earring?Math.min(d.depth,d.width*.65):Math.max(d.depth,d.width*.38);
      const energy=.20+.80*expr;
      const bulk=size*(.19+.48*energy)*(.45+.55*activity);
      const offset=clamp(.40*f.edge+.19*Math.sin(2*Math.PI*u+g.phase2),-.45,.45);
      const shoulder=Math.exp(-Math.pow((v-offset)/(.43+.20*g.mix.laminar),2))*roundness;
      const relief=(bulk*(.42*roundness+.58*shoulder))*(1-.78*lock);
      const ridge=size*energy*(.24*f.gesture+.20*f.twist)*v*shape*(1-lock);
      const thick=d.gauge+relief;
      const rearRoot=mount*Math.max(0,1-v*v)*(.55+.55*expr);
      const zLocal=ridge+(outer?thick*.52:-thick*.48-rearRoot);
      const angle=(.17+.88*expr)*(.66*f.twist+.34*Math.sin(2*Math.PI*u+g.phase2)*energy)*(1-lock);
      const co=Math.cos(angle),si=Math.sin(angle),yy=v*half;
      const y=sway+yy*co-zLocal*si,x=d.length*(u-.5);
      const z=center+yy*si+zLocal*co;
      return d.vertical?[-y,x,z]:[x,y,z];
    }
    function vert(i,j,outer){
      if(closed)i=(i+num)%num;
      const key=i+':'+j+':'+outer;if(ids.has(key))return ids.get(key);
      const u=columns[i],t=-arc/2+arc*u,v=levels[i][j],f=field(g,u);
      const edge=closed?1:smooth(Math.min(u,1-u)*10);
      const a=f.mass*edge,shift=f.axial*edge,twist=f.twist*edge;
      if(compact&&o.compact.ribbon){const id=V.length;V.push(ribbonPoint(u,v,outer));ids.set(key,id);return id;}
      if(compact){
        // Map the same material strip onto an inward-facing polar surface.
        // Both skins use the same XY coordinates; thickness and displacement
        // are independent fields. Central closure is optional, not a preset.
        const d=o.compact,rho=(1-v)*.5,angle=t;
        const phase=g.symmetry==='bilateral'?0:d.phase;
        const wave=.62*Math.cos(2*angle+phase)+.38*Math.cos(3*angle-phase*.7);
        const outline=1+d.outline*(.60*wave+.32*a-.18*f.gesture);
        const r0=d.inner*(1+(d.open?.20*g.expression*f.edge:0));
        const radial=r0+(d.radius*outline-r0)*rho;
        const x=radial*Math.cos(angle)*d.sx,y=radial*Math.sin(angle)*d.sy;
        const radialFade=smooth(rho);
        const shiftZ=d.depth*(.37*g.axialGain*shift+.16*twist*(2*rho-1)+.10*f.edge*(rho*rho-.3));
        const fold=d.depth*(.18*f.gesture*(1-2*rho)+.11*a*Math.sin(Math.PI*rho));
        const quiet=d.depth*(.035+.13*g.mix.laminar)*g.expression*Math.cos(2*Math.PI*rho+phase)*radialFade;
        const centerZ=(shiftZ+fold)*(.22+.78*radialFade)+quiet;
        // Polar pendants keep their opening, but develop a rounded body
        // around the material track, with independent local mass and relief.
        // Fade out at the central seam so the small cap remains coherent.
        const section=d.gauge+radialFade*d.depth*(.22+.55*g.expression)*(.35+.65*clamp(a,0,1.5))*(.4+.6*Math.sin(Math.PI*rho));
        const crest=d.depth*(.25+.65*g.expression)*radialFade*(.45*shift+.25*twist*Math.sin(Math.PI*rho)+.30*f.gesture*rho);
        const z=centerZ+crest+(outer?1:-1)*section*.5;
        const id=V.length;V.push([x,y,z]);ids.set(key,id);return id;
      }
      const wear=o.type==='earCuff'?.60:o.type==='cuffBracelet'?.78:1;
      const widen=.22+.22*g.expression+.12*g.mix.laminar;
      const width=1+widen*clamp(a,0,1.35);
      const comfort=o.type==='ring'?.15*v*v:0;
      // A common axial centerline, cross-section tilt, and asymmetric edge
      // flare. The bore radius is unchanged and the v mapping is monotone.
      const z=W*(.5*v*width+.37*wear*g.axialGain*shift+.10*wear*twist*(v*v-.35)
        +(outer?.17:0)*wear*twist+.07*wear*f.edge*(v*v-.2));
      const localFacet=(.04+.14*g.mix.tectonic)*Math.abs(v)*(.3+.7*g.expression);
      const memory=g.expression*(.11*g.mix.laminar*Math.exp(-v*v/.035)+.13*g.mix.reticular*Math.exp(-Math.pow(Math.abs(v)-.72,2)/.045));
      const skew=g.symmetry==='bilateral'?0:.32*g.skew*shift*v;
      const delta=wall*(.035+(.55+.80*g.expression)*a+.25*f.gesture*(1-v*v)+memory-localFacet+skew);
      const ri=R+comfort,ro=ri+Math.max(wall,wall+delta);
      let x=(outer?ro:ri)*Math.cos(t),y=(outer?ro:ri)*Math.sin(t);
      // The opening is centered on +X, the short anteroposterior axis.
      // The long mediolateral wrist axis is Y, as in the original builder.
      if(o.type==='cuffBracelet'){x*=.85;y*=1.20;}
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
      if(!solid(i,j+1)&&!(compact&&!o.compact.ribbon&&!o.compact.open&&j===m-1))q(c,C,D,d);
      if(!solid(i-1,j))q(d,D,A,a);
    }
    if(compact&&!o.compact.ribbon&&!o.compact.open){
      // Cap the small central domain without a seam, an overlay plate or a
      // Boolean union. The perimeter of each cap is shared with the skin.
      const front=V.length;V.push([0,0,o.compact.gauge*.5]);
      const rear=V.length;V.push([0,0,-o.compact.gauge*.5]);
      for(let i=0;i<num;i++){
        F.push([vert(i,m,1),vert(i+1,m,1),front]);
        F.push([vert(i+1,m,0),vert(i,m,0),rear]);
      }
    }
    return {V,F,plan:g,windows:windows.length,wall,apertureMethod:'continuous-surface-v3',apertureCoverage:coverage,
      domain:compact?(o.compact.ribbon?'longitudinal':'compact'):'annular',centralOpening:compact&&!o.compact.ribbon?o.compact.open:false,
      mount:compact&&o.compact.ribbon&&o.compact.mountU!=null?ribbonPoint(o.compact.mountU,0,0):null,
      nominalGauge:compact?o.compact.gauge:wall};
  }
  function buildCompact(p,o){
    const g=p.studyPlan||plan(p),radius=Number(o.outerR),depth=Number(o.depth);
    if(!(radius>=4&&depth>0))throw Error('ADN4 invalid compact dimensions');
    const r=rng((p.seed||'AGDP')+'|compact-domain-v1'),expr=g.expression;
    const wall=Math.max(1.3,Number(p.minFeature)||0);
    const gauge=Math.max(wall,Math.min(depth*.83,depth*(.49+.25*expr)));
    if(o.type==='hoopEarring'){
      const length=2*radius*(.88+.10*r());
      const width=Math.max(3.3,length*(.22+.14*r()));
      const crescent=r()<.35+.40*expr;
      const bow=(r()<.5?-1:1)*(crescent?.16+.14*r():.025+.065*expr*r());
      const compact={ribbon:true,open:true,earring:true,vertical:true,length,width,depth,
        gauge:Math.max(wall,Math.min(1.85,depth*(.36+.10*expr))),mountU:.92,
        mountReserve:.24,mountHalfWidth:1.65,phase:r()*Math.PI*2,endShape:r(),
        bow,sag:(r()<.5?-1:1)*(.12+.32*expr),trajectory:crescent?'crescent':'folded-strip'};
      const mesh=build({...p,studyPlan:g},{type:o.type,innerD:length/Math.PI,width:Math.max(.5,width*.72),closed:false,opening:30,compact});
      mesh.trajectory=compact.trajectory;
      return mesh;
    }
    const ribbon=o.type==='brooch'||o.type==='cufflinks'||(o.type==='pendant'&&r()<.83);
    if(ribbon){
      const length=o.type==='brooch'?Number(o.targetW)||26:radius*2;
      const width=o.type==='brooch'?Math.min(Number(o.targetH)||20,length*(.32+.38*r())):o.type==='cufflinks'?length*(.64+.19*r()):length*(.31+.36*r());
      const mountU=o.type==='brooch'?.26:o.type==='cufflinks'?.5:null;
      const mountReserve=mountU==null?0:Math.min(.23,(o.type==='brooch'?4.3:3.2)/length);
      const compact={ribbon:true,open:true,length,width,depth,gauge,vertical:o.type==='pendant',mountU,mountReserve,mountHalfWidth:o.type==='brooch'?3.9:3.1,phase:r()*Math.PI*2,endShape:r()};
      return build({...p,studyPlan:g},{type:o.type,innerD:length/Math.PI,width:Math.max(.5,width*.72),closed:false,opening:30,compact});
    }
    // An expressive continuum of filled, pierced and open bodies. Small
    // pieces preserve contact area for their functional rear fittings.
    const openChance=(.12+.50*g.mix.reticular+.30*g.mix.laminar)*(.25+.75*expr);
    const open=expr>.22&&r()<openChance&&radius>=5.5;
    const inner=open?Math.min(radius-2.7*wall,radius*(.19+.36*r())):radius*(.11+.05*r());
    const shape=.035+.19*expr*g.freedom;
    const aspect=1+(.09+.31*g.freedom)*(.30+.70*expr)*r();
    const sx=r()<.5?aspect:1/aspect,sy=1/sx;
    const compact={radius,depth,gauge,open,inner:Math.max(radius*.08,inner),
      outline:shape,sx,sy,phase:r()*Math.PI*2};
    // Reserve aperture margins in the worst local radial span, not just in
    // the nominal silhouette. A narrower region simply omits the opening.
    const usable=Math.max(.5,(radius*(1-shape*.8)-compact.inner*(1+.20*expr))*Math.min(sx,sy));
    const mean=(radius+compact.inner)*.5*Math.min(sx,sy);
    const mesh=build({...p,studyPlan:g},{type:o.type,innerD:2*mean,width:usable,closed:true,compact});
    // Fit within the chosen display envelope without stretching the mesh.
    // A single positive XY scale preserves the profile and directional cut.
    // Do not reduce below nominal: dimensions are a reference envelope.
    return mesh;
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
  // Reflect the complete assembled left unit in the sagittal plane X=0.
  // A reflection has determinant -1; reversing triangle winding keeps
  // the outward normal, signed volume and front (+Z) intact.
  function anatomicalPair(unitV,unitF,centerSpacing){
    let min=Infinity,max=-Infinity;
    for(const v of unitV){min=Math.min(min,v[0]);max=Math.max(max,v[0]);}
    const mid=(min+max)*.5,half=Math.max(centerSpacing,max-min+6)*.5;
    const left=unitV.map(v=>[v[0]-mid-half,v[1],v[2]]);
    const right=left.map(v=>[-v[0],v[1],v[2]]);
    const n=left.length;
    return {V:left.concat(right),F:unitF.map(f=>f.slice()).concat(unitF.map(f=>[f[0]+n,f[2]+n,f[1]+n])),centerSpacing:2*half};
  }
  return Object.freeze({plan,field,configure,build,buildCompact,audit,anatomicalPair});
})();
