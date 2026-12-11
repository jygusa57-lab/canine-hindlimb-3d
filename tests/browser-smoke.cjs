const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
(async()=>{
 fs.mkdirSync('test-results',{recursive:true});
 const browser=await chromium.launch({headless:true,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const page=await browser.newPage({viewport:{width:1280,height:900}});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 try{
  // Use the exact pinned Three.js version locally to avoid CDN/network variability.
  await page.route('https://cdn.jsdelivr.net/npm/three@0.147.0/**',route=>{
   const part=route.request().url().split('three@0.147.0/')[1];
   return route.fulfill({path:path.join(process.cwd(),'node_modules/three',part),contentType:'application/javascript'});
  });
  await page.route('https://fonts.googleapis.com/**',r=>r.abort());
  await page.route('https://fonts.gstatic.com/**',r=>r.abort());
  await page.goto('file://'+path.resolve('index.html'));
  await page.waitForFunction(()=>window.__dbg && window.__dbg.R.info.render.calls>0,{},{timeout:30000});
  const initial=await page.evaluate(()=>{
   const d=window.__dbg;return {count:d.S.length,calls:d.R.info.render.calls,triangles:d.R.info.render.triangles,ids:d.S.map(o=>o.id),finite:d.S.every(o=>o.meshes.every(m=>Array.from(m.geometry.attributes.position.array).every(Number.isFinite)))};
  });
  console.log('Initial',JSON.stringify(initial));
  assert.equal(initial.count,94);assert.equal(new Set(initial.ids).size,94);
  assert(initial.calls>0&&initial.triangles>0&&initial.finite);
  await page.screenshot({path:'test-results/lateral.png'});
  await page.locator('#q').fill('meniscus');
  await page.locator('[data-s="meniscus-medial"]').click();
  assert.match(await page.locator('#info').innerText(),/Medial meniscus/);
  assert(await page.locator('#info a').count()>0);
  await page.locator('[data-a=iso]').click();
  await page.waitForTimeout(250);
  await page.screenshot({path:'test-results/meniscus.png'});
  await page.locator('#showAll').click();
  await page.locator('#q').fill('vastus intermedius');
  await page.locator('[data-s=vi]').click();
  await page.locator('[data-a=cut]').click();
  assert(await page.evaluate(()=>window.__dbg.BYID.vi.cut!==null));
  await page.locator('[data-a=refl]').click();
  await page.waitForTimeout(350);
  assert(await page.evaluate(()=>window.__dbg.BYID.vi.reflT===1));
  await page.locator('[data-a=cut]').click();
  assert(await page.evaluate(()=>window.__dbg.BYID.vi.cut===null));
  await page.locator('#j_stifle').evaluate(e=>{e.value='45';e.dispatchEvent(new Event('input',{bubbles:true}));});
  await page.waitForTimeout(600);
  await page.locator('[data-p=sag]').click();
  await page.waitForTimeout(200);
  await page.screenshot({path:'test-results/section.png'});
  await page.locator('#resetAll').click();
  assert.equal(await page.locator('#j_stifle').inputValue(),'0');
  assert.deepEqual(errors,[]);
  console.log('PASS: Chromium rendering, structure selection, sources, isolation, cut/reflect/restore, pose, section, reset');
 } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
