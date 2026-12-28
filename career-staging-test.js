const assert=require("node:assert/strict");
const {chromium}=require("playwright");
(async()=>{const browser=await chromium.launch({headless:true});const base='http://127.0.0.1:8765';
const page=await browser.newPage({viewport:{width:1280,height:900},reducedMotion:'reduce'});const errors=[];page.on('pageerror',e=>errors.push(String(e)));
await page.route('**/rest/v1/**',r=>r.fulfill({status:200,contentType:'application/json',body:'[]'}));
for(const [route,title] of [['ai-engineer','AI Engineer'],['data-scientist','Data Scientist'],['data-analyst','Data Analyst']]){
 assert.equal((await page.goto(base+'/'+route+'/')).status(),200);assert.equal(await page.locator('h1').innerText(),title);assert.ok(await page.getByRole('link',{name:'Download general CV'}).count());assert.equal(await page.getByRole('link',{name:'Download general CV'}).getAttribute('target'),'_blank');console.log('role:',route,'cards:',await page.locator('.career-card').count());
 await page.setViewportSize({width:390,height:844});assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+2),'mobile overflow '+route);await page.setViewportSize({width:1280,height:900})
}
await page.goto(base+'/?profile=data-science'); await page.waitForURL('**/data-scientist/');assert.equal(await page.locator('h1').innerText(),'Data Scientist');
await page.goto(base+'/');assert.equal(await page.locator('h1').innerText(),'Abdullah.');assert.ok(await page.locator('.career-entry a').count()===3);
await page.goto(base+'/admin/');await page.locator('#auth-gate').waitFor({state:'visible'});console.log('configured admin refuses unauthenticated interaction');
 // Explicitly simulate unconfigured localhost in this test only. No production code or Auth policy changes.
 await page.route('**/supabase-config.js',r=>r.fulfill({contentType:'application/javascript',body:'window.PORTFOLIO_SUPABASE_CONFIG={url:"",publishableKey:""};'}));
 await page.reload();await page.locator('#auth-gate').waitFor({state:'hidden'});await page.getByRole('button',{name:'Projects',exact:true}).click();assert.ok(await page.locator('#page-content').innerText());await page.locator('#advanced-nav summary').click();assert.ok(await page.locator('#advanced-nav').evaluate(n=>n.open));await page.getByRole('button',{name:'Skills',exact:true}).click();assert.ok(await page.locator('#page-content').innerText());await page.getByRole('button',{name:'Website Preview'}).click();await page.locator('#website-preview-frame').waitFor();await page.frameLocator('#website-preview-frame').locator('h1').waitFor();console.log('admin navigation & staged preview verified');await page.getByRole('button',{name:'Resume Manager'}).click();await page.locator('.role-cv-input').first().setInputFiles({name:'sample.pdf',mimeType:'application/pdf',buffer:Buffer.from('%PDF-1.4\n% test fixture only')});await page.getByText('sample.pdf',{exact:true}).waitFor();assert.equal(await page.getByRole('link',{name:'Preview PDF',exact:true}).getAttribute('target'),'_blank');console.log('role CV local draft and new-tab preview verified');
assert.deepEqual(errors,[]);await browser.close()})().catch(e=>{console.error(e);process.exit(1)})
