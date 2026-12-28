(function(){
'use strict';
const routes={'ai-ml':'ai-engineer','data-science':'data-scientist','data-analytics':'data-analyst'};
const ids={'ai-ml-engineer':'ai-ml','data-scientist':'data-science','data-analyst':'data-analytics'};
const label={'ai-ml':'AI Engineer','data-science':'Data Scientist','data-analytics':'Data Analyst'};
const container=document.getElementById('career-content'), isRole=!!container;
const config=window.PORTFOLIO_SUPABASE_CONFIG;
const cvRequest=new URLSearchParams(location.search).get('cv')==='1';
// Legacy static HTML résumé links also open separately.
document.querySelectorAll('a[href$="resume.pdf"]').forEach(a=>{a.target='_blank';a.rel='noopener noreferrer'});
let currentSnapshot=null;
const requested=()=>new URLSearchParams(location.search).get('profile')||Object.keys(routes).find(s=>location.pathname.replace(/\/$/,'').endsWith('/'+routes[s]))||null;
const text=(tag,value,cls)=>{const n=document.createElement(tag);n.textContent=String(value||'');if(cls)n.className=cls;return n};
const safeLink=(raw)=>{if(typeof raw!=='string'||!raw.trim())return null;try{const u=new URL(raw,location.origin);if(u.protocol==='https:'||u.origin===location.origin&&u.protocol==='http:')return u.href}catch(_){}return null};
function link(t,url,cls){const u=safeLink(url);if(!u)return null;const n=text('a',t,cls);n.href=u;if(cls==='career-button'){n.target='_blank';n.rel='noopener noreferrer'}return n}
function add(parent,child){if(child)parent.append(child)}
function make(tag,cls){const n=document.createElement(tag);if(cls)n.className=cls;return n}
function chooseProfile(snapshot,id){const profiles=snapshot.collections.profiles||[];return profiles.find(p=>p.id===id)||profiles.find(p=>p.slug===id)||profiles.find(p=>p.slug===requested())||profiles.find(p=>p.id===snapshot.singletons?.homepage?.activeProfileId)||profiles[0]}
function assigned(snapshot,profile){const c=snapshot.collections;if(!profile)return [];return (c.profileProjects||[]).filter(a=>a.profileId===profile.id&&a.visible!==false).sort((a,b)=>(a.order||0)-(b.order||0)).map(a=>{const p=(c.projects||[]).find(x=>x.id===a.projectId&&x.status!=='draft');return p?{...p,description:profile.projectOverrides?.[p.id]||p.description}:null}).filter(Boolean)}
async function signAsset(path){if(!config?.url||!config?.publishableKey||typeof path!=='string')throw new Error('Asset unavailable');const endpoint=config.url.replace(/\/$/,'')+'/storage/v1/object/sign/'+encodeURIComponent(config.bucket||'portfolio-assets')+'/'+path.split('/').map(encodeURIComponent).join('/');const r=await fetch(endpoint,{method:'POST',headers:{apikey:config.publishableKey,Authorization:'Bearer '+config.publishableKey,'Content-Type':'application/json'},body:JSON.stringify({expiresIn:600})});if(!r.ok)throw new Error('File unavailable');const j=await r.json(), raw=j.signedURL||j.signedUrl;if(!raw)throw new Error('No file URL');const full=raw.startsWith('https://')?raw:config.url.replace(/\/$/,'')+'/storage/v1'+raw;const safe=safeLink(full);if(!safe||new URL(safe).origin!==new URL(config.url).origin)throw new Error('Unexpected file URL');return safe}
function card(p){const article=make('article','career-card');const repo=String(p.github||'');const legacy=repo.includes('smartreco-behavioral-ai-agent')?'smart':repo.includes('spotter-freight-rate-ml')?'freight':repo.includes('agentcare-ai-patient-coordination')?'care':repo.includes('phishing-detection-mlops')||repo.includes('End-to-End-Mloops-Project')?'detect':null;if(legacy)article.id=legacy;const cover=p.cover?.url&&safeLink(p.cover.url), storagePath=p.cover?.storagePath;if(cover||storagePath){const img=make('img','career-cover');img.alt=p.cover.alt||p.title+' cover';img.loading='lazy';img.addEventListener('error',()=>{img.hidden=true});img.hidden=!cover;if(cover)img.src=cover;else signAsset(storagePath).then(url=>{img.src=url;img.hidden=false}).catch(()=>{});article.append(img)}
if(p.category)article.append(text('div',p.category,'career-kicker'));article.append(text('h3',p.title));if(p.description)article.append(text('p',p.description));if(p.award)article.append(text('p',p.award,'career-kicker'));
if(p.details){const d=make('details');d.append(text('summary','Project evidence and approach'),text('p',p.details));article.append(d)}
const shots=(Array.isArray(p.screenshots)?p.screenshots:[]).filter(x=>x&&(x.storagePath||safeLink(x.url)));if(shots.length){const gallery=make('details','career-gallery');gallery.append(text('summary','Application screenshots'));const images=make('div','career-gallery-grid');shots.forEach((shot)=>{const img=make('img','career-cover');img.alt=shot.alt||shot.name||p.title+' screenshot';img.loading='lazy';const url=shot.url&&safeLink(shot.url);if(url)img.src=url;else if(shot.storagePath){img.hidden=true;gallery.addEventListener('toggle',()=>{if(gallery.open&&!img.src)signAsset(shot.storagePath).then(u=>{img.src=u;img.hidden=false}).catch(()=>{})});}images.append(img)});gallery.append(images);article.append(gallery)}
 const tech=make('div','career-tags');(Array.isArray(p.technologies)?p.technologies:[]).forEach(t=>tech.append(text('span',t)));if(tech.childElementCount)article.append(tech);
const actions=make('div','career-links');add(actions,link('Source code ↗',p.github));add(actions,link('Watch demo ↗',p.demo));if(actions.childElementCount)article.append(actions);
return article}
function section(root,title,items,render){if(!items.length)return;const sec=make('section','career-section');sec.append(text('h2',title));const grid=make('div','career-grid');items.forEach(p=>grid.append(render(p)));sec.append(grid);root.append(sec)}
function render(snapshot,id){
 if(!snapshot?.collections||!snapshot.singletons)return;currentSnapshot=snapshot;const c=snapshot.collections,p=chooseProfile(snapshot,id);
 if(isRole&&p){container.replaceChildren();const slug=p.slug||ids[p.id]||requested(),head=make('section','career-hero');head.append(text('div','Career profile • Abdullah','career-kicker'),text('h1',label[slug]||p.name),text('p',p.intro||'BS Data Science student · Islamabad, Pakistan'));
 const cv=snapshot.singletons.resume?.roles?.[slug],cvAsset=(c.media||[]).find(a=>a.id===cv?.assetId&&a.role==='resume'&&a.itemId===p.id);const actions=make('div','career-links');const previewFile=(c.media||[]).find(a=>a.id===cv?.assetId)?.url||cv?.localUrl;
 if(new URLSearchParams(location.search).has('portfolio-preview')&&previewFile){const a=text('a','Preview role CV ↗','career-button');a.href=previewFile;a.target='_blank';a.rel='noopener noreferrer';actions.append(a)}else add(actions,link(cvAsset?'Download role-specific CV ↗':'Download general CV ↗',cvAsset?'/'+routes[slug]+'/?cv=1':'/resume.pdf','career-button'));add(actions,link('Main portfolio ↗','/'));head.append(actions);container.append(head);
 const projects=assigned(snapshot,p);section(container,'Selected projects',projects,card);
 if(!projects.length){const sec=make('section','career-section');sec.append(text('h2','Selected projects'),text('p','Role-specific project evidence will appear here when published.'));container.append(sec)}
 const skills=(c.profileSkills||[]).filter(x=>x.profileId===p.id&&x.visible!==false).sort((a,b)=>(a.order||0)-(b.order||0)).map(a=>(c.skills||[]).find(s=>s.id===a.skillId)).filter(Boolean);
 if(skills.length){const sec=make('section','career-section');sec.append(text('h2','Relevant skills'));const tags=make('div','career-tags');skills.forEach(s=>tags.append(text('span',s.name)));sec.append(tags);container.append(sec)}
 function record(x){const elm=make('article','career-card');const dates=[x.startDate,x.current?'Present':x.endDate].filter(Boolean).join(' – ');const responsibility=Array.isArray(x.responsibilities)?x.responsibilities.join('\n'):x.responsibilities;elm.append(text('h3',x.role||x.title||x.degree||x.name||x.university),text('p',[x.organization||x.issuer||x.company||x.university,x.date||dates||x.graduationYear].filter(Boolean).join(' · ')),text('p',responsibility||x.description||x.details||x.coursework));return elm}
 section(container,'Experience',c.experience||[],record);section(container,'Education',c.education||[],record);section(container,'Certificates and recognition',[...(c.certifications||[]),...(c.achievements||[])],record)
 }else if(!isRole){
 const role=requested();if(role&&routes[role]&&!new URLSearchParams(location.search).has('portfolio-preview')){location.replace('/'+routes[role]+'/');return}
 if(snapshot.__remote){const cards=document.getElementById('cards');if(cards){cards.replaceChildren();(c.projects||[]).filter(x=>x.status!=='draft').forEach(x=>cards.append(card(x)))}
 const lead=document.querySelector('.hero .summary');if(lead&&snapshot.singletons.profile?.intro)lead.textContent=snapshot.singletons.profile.intro}
 }
}
window.renderCareerSnapshot=render;
function publicSnapshot(all){
 const profiles=all.profiles;if(!profiles.length)return null;
 const versions=new Set(Object.values(all).flat().filter(r=>r.revision_id).map(r=>r.site_id+'|'+r.revision_id));
 if(versions.size!==1)throw new Error('Mixed published revisions');
 function map(rows,key){return rows.map(r=>({...r.payload,id:r[key],slug:r.slug||r.payload?.slug,order:r.sort_order}))}
 const settings=Object.fromEntries(all.settings.map(r=>[r.setting_key,r.payload]));
 const projects=map(all.projects,'project_id');for(const p of projects){const a=all.media.find(a=>a.item_id===p.id&&a.role==='project_cover');p.cover=a?{storagePath:a.storage_path,alt:a.alt_text}:null;p.screenshots=all.media.filter(m=>m.item_id===p.id&&m.role==='project_screenshot').sort((a,b)=>a.sort_order-b.sort_order).map(m=>({storagePath:m.storage_path,alt:m.alt_text}));}
 return {__remote:true,collections:{projects,profiles:map(profiles,'profile_id'),profileProjects:all.assignments.map(r=>({profileId:r.profile_id,projectId:r.project_id,order:r.sort_order,presentation:r.presentation,visible:true})),skills:map(all.skills,'item_id'),profileSkills:all.skillAssignments.map(r=>({profileId:r.profile_id,skillId:r.skill_id,order:r.sort_order,visible:true})),education:map(all.education,'item_id'),experience:map(all.experience,'item_id'),certifications:map(all.certifications,'item_id'),achievements:map(all.achievements,'item_id'),media:all.media.map(a=>({id:a.id,role:a.role,itemId:a.item_id,storagePath:a.storage_path,fileName:a.file_name}))},singletons:settings};
}
async function loadPublished(){
 if(!config?.url||!config?.publishableKey||new URLSearchParams(location.search).has('portfolio-preview'))return;
 const paths={profiles:'profiles',projects:'projects',assignments:'project_assignments',skills:'skills',skillAssignments:'profile_skill_assignments',experience:'experience',education:'education',certifications:'certifications',achievements:'achievements',settings:'settings',media:'media'};
 const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),6500);
 try{const all=Object.fromEntries(await Promise.all(Object.entries(paths).map(async ([k,v])=>{const resp=await fetch(config.url.replace(/\/$/,'')+'/rest/v1/portfolio_public_'+v+'?select=*',{headers:{apikey:config.publishableKey,Authorization:'Bearer '+config.publishableKey},signal:ctrl.signal});if(!resp.ok)throw new Error('Public snapshot unavailable');const rows=await resp.json();if(!Array.isArray(rows))throw new Error('Invalid data');return [k,rows]})));let snapshot=publicSnapshot(all);if(snapshot){try{localStorage.setItem('career-public-snapshot-v1',JSON.stringify(snapshot))}catch(_){}render(snapshot)}}catch(err){/* keep the bundled static or cached published snapshot; nothing is cleared */}finally{clearTimeout(timer)}
}

function initAnalytics(){
 if(!config?.url||!config?.publishableKey||cvRequest||new URLSearchParams(location.search).has('portfolio-preview'))return;
 const footer=document.querySelector('footer')||document.body;const notice=make('p');notice.style.fontSize='0.8rem';
 const privacy=text('span','Anonymous page and link counts, approximate screen size and referral category only. No cookies, identity, exact location or IP stored in our analytics. ');
 const opt=text('button','Opt out of analytics');opt.type='button';opt.style.cursor='pointer';
 let disabled=false;try{disabled=localStorage.getItem('career-analytics-optout')==='1'}catch(_){disabled=true}
 if(disabled)opt.textContent='Enable anonymous analytics';
 opt.onclick=()=>{disabled=!disabled;try{localStorage.setItem('career-analytics-optout',disabled?'1':'0')}catch(_){disabled=true}opt.textContent=disabled?'Enable anonymous analytics':'Opt out of analytics';};
 notice.append(privacy,opt);footer.append(notice);
 let page=routes[requested()]||'home',source='direct';
 try{if(document.referrer){const host=new URL(document.referrer).hostname;source=/(^|\.)(google\.[a-z.]+|bing\.com|duckduckgo\.com)$/.test(host)?'search':/(^|\.)(linkedin\.com|facebook\.com|instagram\.com|x\.com|twitter\.com)$/.test(host)?'social':'other';}}catch(_){source='other'}
 function record(event,key){if(disabled||navigator.doNotTrack==='1'||navigator.globalPrivacyControl===true)return;const dedupe='career-metric:'+page+':'+key;try{if(sessionStorage.getItem(dedupe))return;sessionStorage.setItem(dedupe,'1')}catch(_){return}
  fetch(config.url.replace(/\/$/,'')+'/rest/v1/rpc/record_career_metric',{method:'POST',keepalive:true,headers:{apikey:config.publishableKey,Authorization:'Bearer '+config.publishableKey,'Content-Type':'application/json'},body:JSON.stringify({p_slug:config.siteSlug,p_page:page,p_event:event,p_device:matchMedia('(max-width: 767px)').matches?'small-screen':'large-screen',p_source:source})}).catch(()=>{});
 }
 record('page_view','view');
 document.addEventListener('click',e=>{const a=e.target.closest?.('a');if(!a)return;if(/\bCV\b|résumé|resume/i.test(a.textContent))record('cv_click','cv');else if(a.closest('.career-card')&&/Source code|Watch demo/.test(a.textContent))record('project_click','project:'+a.href);});
}
initAnalytics();
if(!new URLSearchParams(location.search).has('portfolio-preview')){
 try{const cached=JSON.parse(localStorage.getItem('career-public-snapshot-v1')||'null');if(cached?.__remote)render(cached)}catch(_){}
 if(window.PORTFOLIO_INITIAL_DATA && isRole && !container.querySelector('.career-hero'))render(window.PORTFOLIO_INITIAL_DATA);
 if(!isRole&&requested()&&routes[requested()]){location.replace('/'+routes[requested()]+'/');return}
 loadPublished().then(async()=>{if(!cvRequest||!isRole)return;const p=chooseProfile(currentSnapshot||window.PORTFOLIO_INITIAL_DATA),slug=p?.slug;const cv=currentSnapshot?.singletons?.resume?.roles?.[slug],asset=(currentSnapshot?.collections?.media||[]).find(a=>a.id===cv?.assetId&&a.role==='resume'&&a.itemId===p?.id);
 if(!asset){location.replace('/resume.pdf');return}try{location.replace(await signAsset(asset.storagePath))}catch(_){const note=make('div','career-card');note.setAttribute('role','status');note.append(text('p','The role CV is temporarily unavailable.'));add(note,link('Open general CV ↗','/resume.pdf','career-button'));container.prepend(note)}
 })
}else if(window.PORTFOLIO_INITIAL_DATA&&isRole)render(window.PORTFOLIO_INITIAL_DATA);
})();
