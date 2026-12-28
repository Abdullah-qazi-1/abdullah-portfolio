(function(){
'use strict';
const routes={'ai-ml':'ai-engineer','data-science':'data-scientist','data-analytics':'data-analyst'};
const aliases={'ai-engineer':'ai-ml','ai-ml-engineer':'ai-ml','data-scientist':'data-science','data-analyst':'data-analytics'};
const label={'ai-ml':'AI Engineer','data-science':'Data Scientist','data-analytics':'Data Analyst'};
const query=new URLSearchParams(location.search),isPreview=query.has('portfolio-preview'),cvRequest=query.get('cv')==='1';
const pathSlug=Object.keys(routes).find(s=>location.pathname.replace(/\/$/,'')==='/'+routes[s]);
const querySlug=aliases[query.get('profile')]||query.get('profile');
const requested=()=>pathSlug||(Object.hasOwn(routes,querySlug)?querySlug:null);
const isRole=!!requested();
const config=window.PORTFOLIO_SUPABASE_CONFIG;
const mount=document.getElementById('cards'),main=document.querySelector('main')||document.body;
if(!mount)return; // This renderer runs only on the supplied shared template.
let currentSnapshot=null;
const text=(tag,value,cls)=>{const n=document.createElement(tag);n.textContent=String(value??'');if(cls)n.className=cls;return n};
const make=(tag,cls)=>text(tag,'',cls);
const safeLink=(raw)=>{if(typeof raw!=='string'||!raw.trim())return null;try{const u=new URL(raw,location.origin);if(u.protocol==='https:'||u.origin===location.origin&&u.protocol==='http:')return u.href}catch(_){}return null};
function link(t,url,cls){const u=safeLink(url);if(!u)return null;const n=text('a',t,cls);n.href=u;n.target='_blank';n.rel='noopener noreferrer';return n}
const add=(p,c)=>{if(c)p.append(c)};
const oldNodes=new Map([...mount.querySelectorAll('.card')].map(el=>[el.id,el]));
const sources={
 smart:'smartreco-behavioral-ai-agent',freight:'spotter-freight-rate-ml',care:'agentcare-ai-patient-coordination',detect:'phishing-detection-mlops',qaz:'qazterion-agent'
};
function legacyId(project){const url=String(project.github||'').toLowerCase();return Object.keys(sources).find(k=>url.includes(sources[k]))||(url.includes('end-to-end-mloops-project')?'detect':null);}
function chooseProfile(snapshot,id){const profiles=snapshot.collections.profiles||[];const wanted=aliases[id]||id||requested();return profiles.find(p=>p.id===wanted)||profiles.find(p=>p.slug===wanted)||null}
function assigned(snapshot,profile){const c=snapshot.collections;if(!profile)return [];return (c.profileProjects||[]).filter(a=>a.profileId===profile.id&&a.visible!==false).sort((a,b)=>(a.order||0)-(b.order||0)).map(a=>{const p=(c.projects||[]).find(x=>x.id===a.projectId&&x.status!=='draft'&&x.visible!==false);return p?{...p,description:profile.projectOverrides?.[p.id]||p.description}:null}).filter(Boolean)}
function generalProjects(snapshot){const projects=(snapshot.collections.projects||[]).filter(p=>p.status!=='draft'&&p.visible!==false);const ids=snapshot.singletons.homepage?.generalProjectIds||[];if(ids.length){return ids.map(id=>projects.find(p=>p.id===id)).filter(Boolean).slice(0,5)}
 const keys=['smart','freight','care','detect','qaz'];return [...projects].sort((a,b)=>{const ai=keys.indexOf(legacyId(a)),bi=keys.indexOf(legacyId(b));return (ai<0?999:ai)-(bi<0?999:bi)||(a.order||0)-(b.order||0)}).slice(0,5)}
function bundledSnapshot(){if(!window.PORTFOLIO_INITIAL_DATA)return null;const s=JSON.parse(JSON.stringify(window.PORTFOLIO_INITIAL_DATA));const c=s.collections;
 if(!c.projects.some(p=>legacyId(p)==='freight'))c.projects.push({id:'freight-static',title:'Freight Rate Prediction',category:'Regression and model evaluation',description:'A CatBoost model that estimates truckload prices from routes, equipment, dates and weight.',details:'Evaluated on later shipments with a time-based holdout. Tuned CatBoost reduced MAE from $143.18 to $133.09 (7%), with holdout R² of 0.8235.',technologies:['Python','CatBoost','pandas','Model evaluation'],github:'https://github.com/Abdullah-qazi-1/spotter-freight-rate-ml',status:'published'});
 const ordering={'ai-ml':['smart','care','qaz','detect','freight'],'data-science':['freight','detect','smart','care'],'data-analytics':['freight','detect','smart']};
 c.profileProjects=c.profiles.flatMap(p=>(ordering[p.slug]||[]).map(k=>c.projects.find(x=>legacyId(x)===k)).filter(Boolean).map((project,order)=>({profileId:p.id,projectId:project.id,order,visible:true})));
 // Existing public demo URL remains available even before the remote CMS responds.
 const ag=c.projects.find(p=>legacyId(p)==='care');if(ag){ag.github='https://github.com/Abdullah-qazi-1/agentcare-ai-patient-coordination';ag.demo='https://drive.google.com/file/d/1LkAwLvk5h72r-1uE6hNrwLHmdJ8nACqj/view'}
 const phishing=c.projects.find(p=>legacyId(p)==='detect');if(phishing)phishing.github='https://github.com/Abdullah-qazi-1/phishing-detection-mlops';
 return s;
}
async function signAsset(path){if(!config?.url||!config?.publishableKey||typeof path!=='string')throw new Error('Asset unavailable');const endpoint=config.url.replace(/\/$/,'')+'/storage/v1/object/sign/'+encodeURIComponent(config.bucket||'portfolio-assets')+'/'+path.split('/').map(encodeURIComponent).join('/');const r=await fetch(endpoint,{method:'POST',headers:{apikey:config.publishableKey,Authorization:'Bearer '+config.publishableKey,'Content-Type':'application/json'},body:JSON.stringify({expiresIn:600})});if(!r.ok)throw new Error('File unavailable');const j=await r.json(), raw=j.signedURL||j.signedUrl;if(!raw)throw new Error('No file URL');const full=raw.startsWith('https://')?raw:config.url.replace(/\/$/,'')+'/storage/v1'+raw;const safe=safeLink(full);if(!safe||new URL(safe).origin!==new URL(config.url).origin)throw new Error('Unexpected file URL');return safe}
let gallery=null;
function openGallery(project){
 if(gallery){gallery.close();gallery.remove()}
 gallery=make('dialog','portfolio-gallery-dialog');gallery.setAttribute('aria-label',project.title+' screenshots');const close=text('button','Close','gallery-close');close.type='button';close.onclick=()=>gallery.close();gallery.append(close,text('h2',project.title+' · Application screenshots'));
 const grid=make('div','gallery-grid');gallery.append(grid);document.body.append(gallery);
 const shots=(project.screenshots||[]).filter(x=>x&&(x.storagePath||safeLink(x.url)));
 for(const shot of shots){const f=make('figure'),im=make('img');im.alt=shot.alt||shot.name||project.title+' screenshot';im.loading='lazy';f.hidden=true;f.append(im,text('figcaption',im.alt));grid.append(f);im.addEventListener('load',()=>f.hidden=false);const u=safeLink(shot.url);if(u)im.src=u;else signAsset(shot.storagePath).then(url=>im.src=url).catch(()=>{});}
 const fallback=link('View repository ↗',project.github);if(fallback)gallery.append(fallback);
 gallery.showModal();close.focus();
}
function setOptional(parent,selector,tag,value,cls){
 let el=parent.querySelector(selector);if(value==null||String(value).trim()===''){el?.remove();return null}
 if(!el){el=make(tag,cls);parent.append(el)}el.textContent=value;return el
}
function projectCard(p,i){
 const legacy=legacyId(p);const existing=legacy&&oldNodes.get(legacy);const article=existing||make('article','card');
 article.hidden=false;article.id=legacy||'project-'+String(p.id||i).replace(/[^a-z0-9_-]/gi,'-');article.dataset.project=String(p.id||'');
 let graphic=article.querySelector('.graphic'),copy=article.querySelector('.copy');
 if(!graphic){graphic=make('div','graphic');const demo=make('div','demo');const head=make('div','demohead');head.append(text('b',p.category||p.title));demo.append(head,text('div',p.description||p.title,'resultline'),text('div','Project overview','demofoot'));graphic.append(demo);article.append(graphic)}
 // Preserve the supplied animated graphics for the four established projects. Other projects may use a selected cover.
 if(!existing&&(p.cover?.storagePath||safeLink(p.cover?.url))){const image=make('img');image.alt=p.cover?.alt||p.title+' concept cover';image.loading='lazy';image.hidden=true;image.addEventListener('load',()=>{graphic.classList.add('image-cover');graphic.replaceChildren(image);image.hidden=false});const u=safeLink(p.cover?.url);if(u)image.src=u;else signAsset(p.cover.storagePath).then(url=>image.src=url).catch(()=>{});}
 if(!copy){copy=make('div','copy');article.append(copy)}
 copy.replaceChildren();
 if(p.category)copy.append(text('div',p.category,'index'));copy.append(text('h3',p.title||'Project'));if(p.description)copy.append(text('p',p.description));
 const tags=make('div','tags');(Array.isArray(p.technologies)?p.technologies:[]).filter(Boolean).forEach(t=>tags.append(text('span',t)));if(tags.childElementCount)copy.append(tags);
 if(p.details||p.problem||p.solution||p.implementation||p.features?.length){const details=make('details');details.append(text('summary','Inside the project'));const body=make('div','detail');if(p.details)body.append(text('p',p.details));for(const [name,value] of [['Problem',p.problem],['Solution',p.solution],['Implementation',p.implementation]])if(value)body.append(text('small',name),text('p',value));if(p.features?.length){const list=make('ul');p.features.forEach(v=>list.append(text('li',v)));body.append(list)}details.append(body);copy.append(details)}
 const links=make('div','links');add(links,link('View code ↗',p.github));add(links,link('Watch demo ↗',p.demo));
 if((p.screenshots||[]).some(s=>s&&(s.storagePath||safeLink(s.url)))){const b=text('button','View screenshots ↗','portfolio-gallery-link');b.type='button';b.onclick=()=>openGallery(p);links.append(b)}
 else if(legacy==='care')add(links,link('View screenshots ↗','https://github.com/Abdullah-qazi-1/agentcare-ai-patient-coordination/blob/main/README.md#application-screenshots'));
 if(links.childElementCount)copy.append(links);
 if(!existing){article.style.setProperty('--c',['#65eed5','#8cb9ff','#c4a4ff','#ffc48b'][i%4]);window.portfolioObserveCard?.(article)}
 return article;
}
const groupMap={'Languages':'Data analysis','Data science':'Data analysis','Core concepts':'Data analysis','Machine learning':'Machine learning','Deep learning':'Deep learning','Databases':'Databases','Generative AI':'AI agents','Backend and APIs':'APIs & tooling','MLOps':'APIs & tooling','Cloud':'APIs & tooling','Tools':'APIs & tooling'};
function skillsFor(snapshot,profile){
 const c=snapshot.collections,all=c.skills||[];
 if(!profile)return all;
 return (c.profileSkills||[]).filter(x=>x.profileId===profile.id&&x.visible!==false).sort((a,b)=>(a.order||0)-(b.order||0)).map(a=>all.find(s=>s.id===a.skillId)).filter(Boolean)
}
function renderSkills(skills,projects){
 const nav=document.querySelector('#skills .choices'),panel=document.getElementById('skillpanel');if(!nav||!panel)return;
 const groups=new Map();for(const skill of skills){if(!skill.name)continue;const group=groupMap[skill.category]||skill.category||'Other';if(!groups.has(group))groups.set(group,[]);groups.get(group).push(skill.name)}
 nav.replaceChildren();panel.replaceChildren();const entries=[...groups];if(!entries.length){document.getElementById('skills').hidden=true;return}document.getElementById('skills').hidden=false;
 function select(i){
 const [title,items]=entries[i],fresh=make('div','fresh');const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 500 100');svg.setAttribute('preserveAspectRatio','none');svg.setAttribute('aria-hidden','true');svg.setAttribute('fill','none');svg.setAttribute('stroke','currentColor');
 for(let k=0;k<14;k++){let d='';for(let n=0;n<=100;n++)d+=(n?'L':'M')+(n*5)+' '+(48+Math.sin(n*.075*(i+1)+k*.14)*Math.sin(Math.PI*n/100)*27+(k-7)*2).toFixed(2);const path=document.createElementNS(svg.namespaceURI,'path');path.setAttribute('d',d);path.setAttribute('opacity',.25+k*.05);svg.append(path)}
 fresh.append(svg,text('h3',title));const chips=make('div','tags');items.forEach(t=>chips.append(text('span',t)));fresh.append(chips);
 const matches=projects.find(p=>(p.technologies||[]).some(tech=>items.some(skill=>tech.toLowerCase()===skill.toLowerCase())));
 if(matches){fresh.append(text('p','Relevant project'));const a=text('a',matches.title+' ↗');a.href='#'+(legacyId(matches)||'project-'+String(matches.id).replace(/[^a-z0-9_-]/gi,'-'));fresh.append(a)}
 panel.replaceChildren(fresh);[...nav.querySelectorAll('button')].forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
 }
 entries.forEach(([title],i)=>{const b=text('button',title);b.type='button';b.setAttribute('aria-controls','skillpanel');b.append(text('span','↗'));b.onclick=()=>select(i);nav.append(b)});select(0)
}
function updateStats(projects){const stat=document.querySelector('.stat');if(!stat)return;let visible=0;const keys=new Set(projects.map(legacyId));for(const a of stat.querySelectorAll('a')){a.hidden=!keys.has(a.getAttribute('href')?.replace('#',''));if(!a.hidden)visible++}stat.hidden=!visible}
function renderJourney(c,projects){const box=document.querySelector('#about .journey');if(!box)return;const data=[];for(const a of c.achievements||[])data.push({title:a.title||a.name,sub:[a.date,a.issuer].filter(Boolean).join(' · '),desc:a.description,href:a.url,key:/SmartReco/i.test(a.title||'')?'smart':null});for(const e of c.experience||[])data.push({title:e.role||e.title,sub:[e.startDate,e.endDate,e.organization||e.company].filter(Boolean).join(' · '),desc:(Array.isArray(e.responsibilities)?e.responsibilities.join(' '):e.responsibilities)||e.description});const volunteer=(c.certifications||[]).find(x=>/datafest/i.test(x.title||''));if(volunteer)data.push({title:volunteer.title,sub:[volunteer.date,volunteer.issuer].filter(Boolean).join(' · '),desc:volunteer.description});
 if(!data.length)return;box.replaceChildren(text('div','Experience & recognition','eyebrow'));for(const v of data.filter(x=>x.title)){const article=make('article');if(v.sub)article.append(text('small',v.sub));article.append(text('h3',v.title));if(v.desc)article.append(text('p',v.desc));if(v.key&&projects.some(p=>legacyId(p)===v.key)){const a=text('a','Explore the project ↗');a.href='#'+v.key;article.append(a)}else add(article,link('View evidence ↗',v.href));box.append(article)}
}
function renderCredentials(c){const box=document.querySelector('#credentials .certs');if(!box||!c.certifications?.length)return;const originalIcon=box.querySelector('svg')?.cloneNode(true)||null;const originals=[...box.querySelectorAll('details')];const originalLinks=originals.map(d=>({title:(d.querySelector('b')?.textContent||'').toLowerCase(),url:d.querySelector('a')?.getAttribute('href')}));
 const records=c.certifications.filter(x=>x.title&&!/datafest/i.test(x.title));box.replaceChildren();for(const x of records){const d=make('details'),sum=make('summary'),span=make('span');if(originalIcon)sum.append(originalIcon.cloneNode(true));span.append(text('small',[x.issuer,x.date].filter(Boolean).join(' / ')),text('b',x.title));sum.append(span,text('i','+'));d.append(sum);const body=make('div');if(x.description)body.append(text('p',x.description));const prior=originalLinks.find(y=>y.title&&x.title.toLowerCase().includes(y.title.slice(0,24)));add(body,link('View credential ↗',x.credentialUrl||x.url||prior?.url));if(body.childElementCount)d.append(body);box.append(d)}
 document.getElementById('credentials').hidden=!records.length;
}
function render(snapshot,id){
 if(!snapshot?.collections||!snapshot.singletons)return;currentSnapshot=snapshot;const c=snapshot.collections;
 const p=chooseProfile(snapshot,id),projects=p?assigned(snapshot,p):generalProjects(snapshot);
 const originalLead=document.querySelector('.hero .lead'),summary=document.querySelector('.hero .summary');
 if(p){const name=label[p.slug]||p.name||'Career profile';const headline=p.headline||p.title;
  if(originalLead)originalLead.textContent=headline&&headline.toLowerCase().includes(name.toLowerCase())?headline:name+' · '+(headline||'Data Science student');
  if(summary)summary.textContent=p.intro||'Data Science student at Air University, Islamabad.';
  const title=document.querySelector('#about .story > div:first-child h2');if(title){title.replaceChildren(text('span','How I approach'),document.createElement('br'),text('em',p.slug==='ai-ml'?'AI engineering.':p.slug==='data-science'?'data science.':'data analysis.'))}
  const paragraphs=document.querySelectorAll('#about .story > div:first-child > p');if(paragraphs[0])paragraphs[0].textContent=p.intro||'';if(paragraphs[1])paragraphs[1].textContent=p.focus||'At Air University, I apply what I learn through practical projects.';
 }else if(snapshot.__remote&&summary&&snapshot.singletons.profile?.intro)summary.textContent=snapshot.singletons.profile.intro;
 const resumeLink=document.querySelector('.hero .resume'),slug=p?.slug,cv=slug&&snapshot.singletons.resume?.roles?.[slug];
 if(resumeLink){const asset=(c.media||[]).find(a=>a.id===cv?.assetId),previewURL=asset?.url||cv?.localUrl;
 const publicAsset=asset&&asset.role==='resume'&&asset.itemId===p?.id;
 resumeLink.href=isPreview&&previewURL?(String(previewURL).startsWith('blob:')?previewURL:safeLink(previewURL)||'/resume.pdf'):publicAsset?'/'+routes[slug]+'/?cv=1':'/resume.pdf';
 resumeLink.textContent=p?(publicAsset||isPreview&&previewURL?'View role CV ↗':'View general CV ↗'):'View résumé ↗';
 resumeLink.target='_blank';resumeLink.rel='noopener noreferrer';
 }
 const fragment=document.createDocumentFragment();projects.forEach((project,i)=>fragment.append(projectCard(project,i)));mount.replaceChildren(fragment);window.portfolioThemeCards?.();projects.forEach(project=>{const el=document.getElementById(legacyId(project)||'project-'+String(project.id).replace(/[^a-z0-9_-]/gi,'-'));if(el){el.classList.add('appear');}});
 updateStats(projects);renderSkills(skillsFor(snapshot,p),projects);
 if(snapshot.__remote||isPreview){renderJourney(c,projects);renderCredentials(c)}
 // Keep role-specific content selected by URL only; no public role switcher or alternate links.
 document.querySelectorAll('.career-entry,nav[aria-label="Career pages"]').forEach(n=>n.remove());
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
 const footer=document.querySelector('footer')||document.body;const notice=make('p','portfolio-privacy');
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
 document.addEventListener('click',e=>{const a=e.target.closest?.('a');if(!a)return;if(/\bCV\b|résumé|resume/i.test(a.textContent))record('cv_click','cv');else if(a.closest('.card')&&/View code|Source code|Watch demo|View screenshots/.test(a.textContent))record('project_click','project:'+a.href);});
}


initAnalytics();
const fallback=bundledSnapshot();
if(!isPreview){
 if(fallback)render(fallback);
 try{const cached=JSON.parse(localStorage.getItem('career-public-snapshot-v1')||'null');if(cached?.__remote)render(cached)}catch(_){}
 loadPublished().then(async()=>{if(!cvRequest||!isRole)return;const p=chooseProfile(currentSnapshot||fallback),slug=p?.slug;const cv=currentSnapshot?.singletons?.resume?.roles?.[slug],asset=(currentSnapshot?.collections?.media||[]).find(a=>a.id===cv?.assetId&&a.role==='resume'&&a.itemId===p?.id);if(!asset){location.replace('/resume.pdf');return}try{location.replace(await signAsset(asset.storagePath))}catch(_){const note=make('div','wrap');note.setAttribute('role','status');note.append(text('p','The role CV is temporarily unavailable.'));add(note,link('Open general CV ↗','/resume.pdf','resume'));main.prepend(note)}})
}else if(fallback)render(fallback);
})();
