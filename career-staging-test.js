const assert=require("node:assert/strict");
const fs=require('node:fs');const vm=require('node:vm');const ctx={window:{}};vm.runInNewContext(fs.readFileSync('admin/supabase-adapter.js','utf8'),ctx);const prototype=ctx.window.SupabasePortfolioAdapter.prototype;const draft={publishedRevisionId:null,collections:{projects:[{id:'fixture'}]},singletons:{},publishedSnapshot:{collections:{projects:[{id:'fixture'}]},singletons:{}},dirty:false};assert.equal(prototype.workflowStatus.call(draft).changed,true);assert.equal(prototype.workflowStatus.call(draft).canDiscard,false);console.log('first published revision readiness validated');

const {chromium}=require('playwright');
(async()=>{
const browser=await chromium.launch({headless:true}),base='http://127.0.0.1:8765';
const page=await browser.newPage({viewport:{width:1280,height:900},reducedMotion:'reduce'});const errors=[];page.on('pageerror',e=>errors.push(String(e)));
await page.route('**/rest/v1/**',r=>r.fulfill({status:200,contentType:'application/json',body:'[]'}));
let rootStyle;
for(const [route,role,first] of [['','General','smart'],['ai-engineer/','AI Engineer','smart'],['data-scientist/','Data Scientist','freight'],['data-analyst/','Data Analyst','freight']]){
 assert.equal((await page.goto(base+'/'+route)).status(),200);
 assert.equal(await page.locator('h1').innerText(),'Abdullah.');
 await page.locator('#cards .card').first().waitFor();
 assert.equal(await page.locator('.career-entry,nav[aria-label="Career pages"],.career-page,.career-card').count(),0);
 assert.equal(await page.getByRole('link',{name:'Main portfolio ↗'}).count(),0);
 assert.equal(await page.locator('#cards .card').first().getAttribute('id'),first);
 assert.equal(await page.locator('a.resume').getAttribute('target'),'_blank');
 assert.ok(await page.locator('#cards .card').count()>=3);
 const color=await page.evaluate(()=>getComputedStyle(document.body).getPropertyValue('--bg').trim());
 if(!rootStyle)rootStyle=color;else assert.equal(color,rootStyle,'shared dark theme');
 assert.ok(await page.locator('.face .portrait-photo').count());
 assert.ok(await page.locator('.card .graphic .demo').count());
 if(role!=='General')assert.ok((await page.locator('.hero .lead').innerText()).includes(role));
 assert.equal(await page.locator('#cards .card img:not(.image-cover img)').count(),0);
 assert.ok(await page.locator('button.theme').count());
 await page.setViewportSize({width:390,height:844});assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+2),'mobile overflow '+route);await page.setViewportSize({width:1280,height:900});
 console.log('shared UI route passed',role,'cards',await page.locator('#cards .card').count());
}
await page.goto(base+'/?profile=data-science');assert.ok((await page.locator('.hero .lead').innerText()).includes('Data Scientist'));assert.equal(await page.locator('#cards .card').first().getAttribute('id'),'freight');
await page.goto(base+'/');for(const id of ['smart','freight','care','detect'])assert.equal(await page.locator('#'+id).count(),1);
await page.getByRole('button',{name:'Switch to light theme'}).click();assert.ok(await page.locator('body.light').count());await page.getByRole('button',{name:'Switch to dark theme'}).click();
await page.goto(base+'/ai-engineer/');const fixture=await page.evaluate(()=>{const s=JSON.parse(JSON.stringify(window.PORTFOLIO_INITIAL_DATA));const a=s.collections.profiles.find(p=>p.slug==='ai-ml');s.collections.projects=[{id:'bare',title:'Minimal project',status:'published'},{id:'shots',title:'Test gallery',status:'published',screenshots:[{url:'https://example.com/image.png',alt:'Test screenshot'}]}];s.collections.profileProjects=[{profileId:a.id,projectId:'bare',visible:true},{profileId:a.id,projectId:'shots',visible:true}];a.projectOverrides={bare:'Role-specific evidence fixture'};window.renderCareerSnapshot(s,a.id);return a.id});
await page.locator('.card .copy p').filter({hasText:'Role-specific evidence fixture'}).waitFor();
const minimal=page.locator('.card').filter({has:page.getByRole('heading',{name:'Minimal project',exact:true})});
assert.equal(await minimal.locator('.copy details,.copy .links,.copy .tags,.copy img').count(),0);
assert.equal(await page.locator('#cards img').count(),0);
await page.getByRole('button',{name:'View screenshots ↗',exact:true}).click();assert.ok(await page.getByRole('dialog',{name:'Test gallery screenshots'}).isVisible());await page.getByRole('button',{name:'Close',exact:true}).click();assert.equal(await page.getByRole('dialog',{name:'Test gallery screenshots'}).isVisible(),false);
console.log('role overrides and separate screenshot dialog passed');
const fallback=await browser.newPage();await fallback.route('**/rest/v1/**',r=>r.fulfill({status:200,contentType:'application/json',body:'[]'}));await fallback.route('**/storage/v1/object/sign/**',r=>r.fulfill({status:403,contentType:'application/json',body:'{}'}));
await fallback.goto(base+'/ai-engineer/');await fallback.evaluate(()=>{const s=JSON.parse(JSON.stringify(window.PORTFOLIO_INITIAL_DATA));const a=s.collections.profiles.find(p=>p.slug==='ai-ml');s.__remote=true;s.singletons.resume.roles={'ai-ml':{assetId:'cv1'}};s.collections.media=[{id:'cv1',role:'resume',itemId:a.id,storagePath:'test/role.pdf'}];localStorage.setItem('career-public-snapshot-v1',JSON.stringify(s));});await fallback.goto(base+'/ai-engineer/?cv=1');await fallback.getByRole('link',{name:'Open general CV ↗'}).waitFor();await fallback.close();
await page.goto(base+'/admin/');await page.locator('#auth-gate').waitFor({state:'visible'});await page.route('**/supabase-config.js',r=>r.fulfill({contentType:'application/javascript',body:'window.PORTFOLIO_SUPABASE_CONFIG={url:"",publishableKey:""};'}));await page.reload();await page.locator('#auth-gate').waitFor({state:'hidden'});
await page.getByRole('button',{name:'Website Preview'}).click();await page.locator('#website-preview-frame').waitFor();await page.frameLocator('#website-preview-frame').locator('h1').waitFor();assert.equal(await page.frameLocator('#website-preview-frame').locator('h1').innerText(),'Abdullah.');console.log('shared template inside admin preview passed');
await page.getByRole('button',{name:'Resume Manager'}).click();await page.locator('.role-cv-input').first().setInputFiles({name:'sample.pdf',mimeType:'application/pdf',buffer:Buffer.from('%PDF-1.4\n% test fixture only')});await page.getByText('sample.pdf',{exact:true}).waitFor();assert.equal(await page.getByRole('link',{name:'Preview PDF',exact:true}).getAttribute('target'),'_blank');
await page.locator('#advanced-nav summary').click();await page.getByRole('button',{name:'Career tools'}).click();await page.getByText('Private application tracker',{exact:true}).waitFor();await page.getByRole('button',{name:'Homepage projects',exact:true}).click();await page.getByRole('heading',{name:'General homepage projects'}).waitFor();assert.equal(await page.locator('#ops-general-form select').count(),5);
await page.getByRole('button',{name:'Link health',exact:true}).click();await page.getByRole('button',{name:'Check links',exact:true}).click();await page.getByText('OK (200)',{exact:true}).first().waitFor();
assert.deepEqual(errors,[]);await browser.close();console.log('Unified supplied design, role routing, gallery, CV, mobile and admin regressions passed.');
})().catch(e=>{console.error(e);process.exit(1)});
