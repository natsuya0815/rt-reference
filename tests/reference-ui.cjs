/* Start a static server, then run with Playwright and Chromium installed. */
'use strict';
const {chromium, devices}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');

const base=process.env.RT_BASE_URL||'http://127.0.0.1:8796/';
const key='rt_reference_beta_v01';
const saved={
 customCancers:[{id:'custom_test',name:'検証用癌種',group:'その他'}],
 favorites:['prostate'],
 memos:[{id:'m_test',cancer:'prostate',title:'旧版の検討メモ',body:'合成データ',created:'2026-11-21'}],
 caseRecords:[{id:'case_test',code:'Case Test',cancer:'prostate',body:'合成データ'}],
 knowledgeEntries:[{id:'k_test',cancer:'prostate',section:'knowledge',title:'旧版の独自知見',body:'合成データ'}],
 reviewOverrides:{p003:{checked:'2026-11-21',reviewDue:'2027-02-12',history:[]}},
 audit:[],
 theme:'light'
};

async function run(browser, profile, mobile){
 const context=await browser.newContext(profile);
 try{
  // Seed one synthetic legacy record before entering the app.
  await context.addInitScript(({key,saved})=>{
   if(!localStorage.getItem(key))localStorage.setItem(key,JSON.stringify(saved));
  },{key,saved});
  const page=await context.newPage();
  page.setDefaultTimeout(7000);
  const errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  const content=page.locator('#content');
  const detail=page.locator('.regimen-content');
  const openCancer=id=>content.locator('[data-nav="'+id+'"]').first().click();
  const choose=(name)=>content.locator('[data-regimen]').filter({hasText:name}).first().click();
  const back=()=>content.locator('[data-regimen-back]').click();
  const section=name=>content.locator('[data-regimen-section="'+name+'"]').click();
  const noOverflow=async()=>assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  const viewports=async()=>{
   const sizes=await page.locator('.regimen-option, .regimen-sections button').evaluateAll(nodes=>nodes.map(node=>node.getBoundingClientRect().height));
   assert(sizes.length>0&&sizes.every(size=>size>=44));
   await noOverflow();
  };

  await page.goto(base);
  assert.match(await content.locator('h1').innerText(),/RT Reference/);
  await noOverflow();
  const manifest=await (await context.request.get(new URL('manifest.webmanifest',base).href)).json();
  assert.equal(manifest.display,'standalone');
  assert.equal(manifest.start_url,'./index.html');
  await page.waitForFunction(()=>Boolean(navigator.serviceWorker.controller));

  await openCancer('prostate');
  await viewports();
  await choose('60 Gy / 20 fr');
  await viewports();
  assert.match(await detail.innerText(),/直腸肛門/);
  assert.doesNotMatch(await detail.innerText(),/≤17 cc|≤70 cc|V48 Gy/);
  await section('indications');
  assert.match(await detail.innerText(),/N0M0/);
  await section('evidence');
  assert.match(await detail.innerText(),/90.6%/);
  await back();
  await choose('骨盤SIB・院内臨床運用');
  assert.match(await detail.innerText(),/V40 Gy[\s\S]*≤17 cc[\s\S]*≤70 cc/);
  assert.doesNotMatch(await detail.innerText(),/毒性解析からの提案|Wilkinsの直腸肛門への提案値/);
  await section('indications');
  assert.match(await detail.innerText(),/長期ADT/);
  await back();
  await choose('70 Gy / 28 fr');
  assert.doesNotMatch(await detail.innerText(),/≤17 cc|直腸肛門（anorectum）/);
  await back();
  await choose('60–62 Gy / 20回');
  assert.match(await detail.innerText(),/対応するOAR制約は未収載/);
  assert.doesNotMatch(await detail.innerText(),/≤17 cc|直腸肛門（anorectum）/);

  await page.goto(base);
  await openCancer('rectal');
  await choose('IMRT-SIB＋カペシタビンD法');
  const scoped=detail.locator('.scoped-oar');
  await scoped.locator('summary').click();
  assert.match(await scoped.innerText(),/＜195 cc.*可能な限り/);
  assert.doesNotMatch(await scoped.innerText(),/28回|逐次boost/);
  await back();
  await choose('逐次boost＋カペシタビンD法');
  assert.equal(await detail.locator('.scoped-oar').count(),0);
  assert.doesNotMatch(await detail.innerText(),/＜195 cc/);

  await page.goto(base);
  await openCancer('breast');
  await choose('胸壁＋領域リンパ節：Radixact計画例');
  assert.match(await detail.innerText(),/学会計画目標（25回）/);
  assert.doesNotMatch(await detail.innerText(),/42.56 Gy \/ 16 fr/);
  await back();
  await choose('乳房温存術後・全乳房照射');
  assert.doesNotMatch(await detail.innerText(),/学会計画目標（25回）/);

  await page.goto(base);
  await page.locator('.topbar [data-nav="_manage"]').click();
  await content.locator('[data-nav="_cases"]').click();
  assert.match(await content.innerText(),/Case Test/);
  await page.locator('.topbar [data-nav="_manage"]').click();
  await content.locator('[data-nav="_knowledge"]').click();
  await content.locator('[data-knowledge-cancer="prostate"]').click();
  assert.match(await content.innerText(),/旧版の独自知見/);
  await content.locator('[data-tab="notes"]').click();
  assert.match(await content.innerText(),/旧版の検討メモ/);
  if(!mobile){
   await page.locator('.topbar [data-nav="_manage"]').click();
   const downloadReady=page.waitForEvent('download');
   await content.locator('[data-act="export"]').click();
   const download=await downloadReady;
   const backup=JSON.parse(await fs.readFile(await download.path(),'utf8'));
   assert.equal(backup.schemaVersion,2);
   assert.deepEqual(backup.data.knowledgeEntries,saved.knowledgeEntries);
   for(const schemaVersion of [1,2]){
    await page.locator('.topbar [data-nav="_manage"]').click();
    const chooserReady=page.waitForEvent('filechooser');
    await content.locator('[data-act="import"]').click();
    page.once('dialog',dialog=>dialog.accept());
    await (await chooserReady).setFiles({
     name:'legacy.json',mimeType:'application/json',
     buffer:Buffer.from(JSON.stringify({...backup,schemaVersion}))
    });
    await page.getByText('バックアップを復元しました',{exact:true}).waitFor();
    const restored=await page.evaluate(key=>JSON.parse(localStorage.getItem(key)),key);
    assert.equal(restored.memos[0].body,'合成データ');
    assert.equal(restored.caseRecords[0].code,'Case Test');
    assert.deepEqual(restored.reviewOverrides,saved.reviewOverrides);
   }
  }

  await context.setOffline(true);
  await page.goto(base);
  await openCancer('prostate');
  await choose('60 Gy / 20 fr');
  assert.match(await detail.innerText(),/直腸肛門/);
  await page.goto(base);
  await content.getByRole('link',{name:/線量・BED・EQD2/}).click();
  await page.locator('#inputA_d').fill('3');
  await page.locator('#inputA_n').fill('20');
  assert.equal(Number(await page.locator('#inputA_total').inputValue()),60);
  await noOverflow();
  await page.goto(base);
  await content.getByRole('link',{name:/臨床計算/}).click();
  await page.locator('#ccrSex').selectOption('male');
  await page.locator('#ccrAge').fill('68');
  await page.locator('#ccrWeight').fill('65');
  await page.locator('#ccrScr').fill('1');
  assert.match(await page.locator('#ccrResult').innerText(),/65[.0]*\s*mL\/min/);
  await noOverflow();
  await page.goto(base);
  await content.getByRole('link',{name:/乳癌術後の照射範囲/}).click();
  await page.locator('#caseForm details > summary').click();
  await page.locator('[data-example="masN1"]').click();
  assert.match(await page.locator('#resultSummary').innerText(),/PMRTを個別検討/);
  const reasons=page.locator('.field-evidence').first();
  assert.equal(await reasons.getAttribute('open'),null);
  await reasons.locator('summary').click();
  assert.equal(await reasons.locator('p').isVisible(),true);
  await noOverflow();
  assert.deepEqual(errors,[]);
  console.log('PASS '+(mobile?'iPhone 13 viewport':'desktop')+' — navigation, scoped OAR, legacy storage, PWA, offline tools and planner');
 }finally{await context.close();}
}

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',args:['--no-sandbox']});
 try{
  await run(browser,{viewport:{width:1440,height:1000}},false);
  await run(browser,devices['iPhone 13'],true);
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
