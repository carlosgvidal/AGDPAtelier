/* The current edition is the single source of editorial cards. Keep static fallback if fetch fails. */
(async()=>{try{
 const res=await fetch('/intelligence/assets/home-edition.json',{cache:'no-cache'});
 if(!res.ok)throw Error('Edition unavailable');
 const data=await res.json();
 if(data.schema_version!==1||!Array.isArray(data.news)||!Array.isArray(data.reports))throw Error('Invalid edition');
 const valid=x=>x&&typeof x.path==='string'&&/^\/intelligence\/(design|industry|markets|materials|research)\/[a-z0-9-]+\.html$/.test(x.path)&&['title','description','category','date'].every(k=>typeof x[k]==='string');
 if(![...data.news,...data.reports].every(valid))throw Error('Invalid article');
 const make=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e;};
 const card=(x,desc)=>{const a=make('article','editorial-card');a.append(make('div','kicker',x.category));const h=make('h3'),l=make('a',null,x.title);l.href=x.path;h.append(l);a.append(h);if(desc)a.append(make('p',null,x.description));a.append(make('div','byline',x.date+' · AGDP Intelligence'));return a;};
 const seen=new Set(['state of jewellery']);
 const reports=data.reports.filter(x=>{if(typeof x.report_type!=='string')return false;const k=x.report_type.toLowerCase();if(seen.has(k))return false;seen.add(k);return true;}).slice(0,4);
 const news=document.querySelector('#intelligence .editorial-grid'),list=document.querySelector('#research .report-list');
 if(news)news.replaceChildren(...data.news.slice(0,3).map(x=>card(x,true)));
 if(list)list.replaceChildren(...reports.map(x=>card(x,false)));
 const feature=document.querySelector('.feature-band');if(feature&&!data.reports.some(x=>x.path==='/intelligence/research/state-of-jewellery-2025-gold-demand.html'))feature.hidden=true;
 }catch(e){console.warn('AGDP: edition refresh unavailable; static cards retained.',e);}})();
