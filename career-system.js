(function(){
'use strict';
const routes={'ai-ml':'ai-engineer','data-science':'data-scientist','data-analytics':'data-analyst'};
const ids={'ai-ml-engineer':'ai-ml','data-scientist':'data-science','data-analyst':'data-analytics'};
const label={'ai-ml':'AI Engineer','data-science':'Data Scientist','data-analytics':'Data Analyst'};
const container=document.getElementById('career-content'), isRole=!!container;
const config=window.PORTFOLIO_SUPABASE_CONFIG;
const requested=()=>new URLSearchParams(location.search).get('profile')||Object.keys(routes).find(s=>location.pathname.replace(/\/$/,'').endsWith('/'+routes[s]))||null;
const text=(tag,value,cls)=>{const n=document.createElement(tag);n.textContent=String(value||'');if(cls)n.className=cls;return n};
const safeLink=(raw)=>{try{const u=new URL(raw,location.origin);if(u.protocol==='https:'||u.origin===location.origin&&u.protocol==='http:')return u.href}catch(_){}return null};
function link(t,url,cls){const u=safeLink(url);if(!u)return null;const n=text('a',t,cls);n.href=u;return n}
function add(parent,child){if(child)parent.append(child)}
function make(tag,cls){const n=document.createElement(tag);if(cls)n.className=cls;return n}
function chooseProfile(snapshot,id){const profiles=snapshot.collections.profiles||[];return profiles.find(p=>p.id===id)||profiles.find(p=>p.slug===id)||profiles.find(p=>p.slug===requested())||profiles.find(p=>p.id===snapshot.singletons?.homepage?.activeProfileId)||profiles[0]}
function assigned(snapshot,profile){const c=snapshot.collections;if(!profile)return [];return (c.profileProjects||[]).filter(a=>a.profileId===profile.id&&a.visible!==false).sort((a,b)=>(a.order||0)-(b.order||0)).map(a=>{const p=(c.projects||[]).find(x=>x.id===a.projectId&&x.status!=='draft');return p?{...p,description:a.description||p.description}:null}).filter(Boolean)}
function card(p){const article=make('article','career-card'); const cover=p.cover?.url&&safeLink(p.cover.url);if(cover){const img=make('img','career-cover');img.src=cover;img.alt=p.cover.alt||p.title+' cover';img.loading='lazy';article.append(img)}
article.append(text('div',p.category,'career-kicker'),text('h3',p.title),text('p',p.description));
if(p.details){const d=make('details');d.append(text('summary','Project evidence and approach'),text('p',p.details));article.append(d)}
const tech=make('div','career-tags');(Array.isArray(p.technologies)?p.technologies:[]).forEach(t=>tech.append(text('span',t)));article.append(tech);
const actions=make('div','career-links');add(actions,link('Source code ↗',p.github));add(actions,link('Watch demo ↗',p.demo));article.append(actions);
return article}
function section(root,title,items,render){if(!items.length)return;const sec=make('section','career-section');sec.append(text('h2',title));const grid=make('div','career-grid');items.forEach(p=>grid.append(render(p)));sec.append(grid);root.append(sec)}
function render(snapshot,id){
 if(!snapshot?.collections||!snapshot.singletons)return;const c=snapshot.collections,p=chooseProfile(snapshot,id);
 if(isRole&&p){container.replaceChildren();const slug=p.slug||ids[p.id]||requested(),head=make('section','career-hero');head.append(text('div','Career profile • Abdullah','career-kicker'),text('h1',label[slug]||p.name),text('p',p.intro||'BS Data Science student · Islamabad, Pakistan'));
 const cv=snapshot.singletons.resume?.roles?.[slug];const actions=make('div','career-links');add(actions,link(cv?.url?'Download role-specific CV ↗':'Download general CV ↗',cv?.url||'/resume.pdf','career-button'));add(actions,link('Main portfolio ↗','/'));head.append(actions);container.append(head);
 const projects=assigned(snapshot,p);section(container,'Selected projects',projects,card);
 if(!projects.length){const sec=make('section','career-section');sec.append(text('h2','Selected projects'),text('p','Role-specific project evidence will appear here when published.'));container.append(sec)}
 const skills=(c.profileSkills||[]).filter(x=>x.profileId===p.id&&x.visible!==false).sort((a,b)=>(a.order||0)-(b.order||0)).map(a=>(c.skills||[]).find(s=>s.id===a.skillId)).filter(Boolean);
 if(skills.length){const sec=make('section','career-section');sec.append(text('h2','Relevant skills'));const tags=make('div','career-tags');skills.forEach(s=>tags.append(text('span',s.name)));sec.append(tags);container.append(sec)}
 function record(x){const elm=make('article','career-card');elm.append(text('h3',x.title||x.degree||x.name||x.university),text('p',[x.issuer||x.company||x.university,x.date||x.graduationYear].filter(Boolean).join(' · ')),text('p',x.description||x.details||x.coursework));return elm}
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
 const projects=map(all.projects,'project_id');for(const p of projects){
  const assets=all.media.filter(a=>a.item_id===p.id&&a.role==='cover');if(assets[0]&&config?.url){const a=assets[0];p.cover={url:config.url.replace(/\/$/,'')+'/storage/v1/object/public/portfolio-assets/'+a.storage_path.split('/').map(encodeURIComponent).join('/'),alt:a.alt_text}}
 }
 return {__remote:true,collections:{projects,profiles:map(profiles,'profile_id'),profileProjects:all.assignments.map(r=>({profileId:r.profile_id,projectId:r.project_id,order:r.sort_order,presentation:r.presentation,visible:true})),skills:map(all.skills,'item_id'),profileSkills:all.skillAssignments.map(r=>({profileId:r.profile_id,skillId:r.skill_id,order:r.sort_order,visible:true})),education:map(all.education,'item_id'),experience:map(all.experience,'item_id'),certifications:map(all.certifications,'item_id'),achievements:map(all.achievements,'item_id')},singletons:settings};
}
async function loadPublished(){
 if(!config?.url||!config?.publishableKey||new URLSearchParams(location.search).has('portfolio-preview'))return;
 const paths={profiles:'profiles',projects:'projects',assignments:'project_assignments',skills:'skills',skillAssignments:'profile_skill_assignments',experience:'experience',education:'education',certifications:'certifications',achievements:'achievements',settings:'settings',media:'media'};
 const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),6500);
 try{const all=Object.fromEntries(await Promise.all(Object.entries(paths).map(async ([k,v])=>{const resp=await fetch(config.url.replace(/\/$/,'')+'/rest/v1/portfolio_public_'+v+'?select=*',{headers:{apikey:config.publishableKey,Authorization:'Bearer '+config.publishableKey},signal:ctrl.signal});if(!resp.ok)throw new Error('Public snapshot unavailable');const rows=await resp.json();if(!Array.isArray(rows))throw new Error('Invalid data');return [k,rows]})));let snapshot=publicSnapshot(all);if(snapshot){try{localStorage.setItem('career-public-snapshot-v1',JSON.stringify(snapshot))}catch(_){}render(snapshot)}}catch(err){/* keep the bundled static or cached published snapshot; nothing is cleared */}finally{clearTimeout(timer)}
}
if(!new URLSearchParams(location.search).has('portfolio-preview')){
 try{const cached=JSON.parse(localStorage.getItem('career-public-snapshot-v1')||'null');if(cached?.__remote)render(cached)}catch(_){}
 if(window.PORTFOLIO_INITIAL_DATA && isRole && !container.querySelector('.career-hero'))render(window.PORTFOLIO_INITIAL_DATA);
 if(!isRole&&requested()&&routes[requested()]){location.replace('/'+routes[requested()]+'/');return}
 loadPublished()
}else if(window.PORTFOLIO_INITIAL_DATA&&isRole)render(window.PORTFOLIO_INITIAL_DATA);
})();
