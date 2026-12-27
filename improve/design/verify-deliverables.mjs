// Functional/static checks. These do not replace browser, accessibility or motion QA.
import assert from 'node:assert/strict';
import { readFile, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
const results=[];
async function check(name,run) {
  try { await run(); results.push({name,status:'pass'}); }
  catch(error) { results.push({name,status:'fail',detail:error.message}); }
}
const json=async name=>JSON.parse(await readFile(`improve/design/${name}`,'utf8'));
const cards=await json('motion-cards.json');
await check('Exactly M01–M35, each with three frames and all required modes/ownership fields',()=>{
  assert.deepEqual(cards.map(card=>card.id),Array.from({length:35},(_,index)=>`M${String(index+1).padStart(2,'0')}`));
  for(const card of cards) {
    assert.equal(card.frames.length,3);
    for(const field of ['trigger','timing','property','ownership','interruption','desktop','touch','reduced','failure','accessibility','dependencies','cleanup','budget','approval']) assert.ok(card[field]?.length>5,`${card.id}: ${field}`);
    assert.match(card.tests,/T\d{2}/,`${card.id}: tests`);
  }
  assert.equal(cards[0].decision,'Protected');
  assert.equal(cards[1].decision,'Protected');
  assert.equal(cards[15].decision,'Reject');
});
await check('Flagship contains all six boundaries and authentic media provenance',async()=>{
  const shots=await json('flagship-shots.json');
  assert.deepEqual(shots.map(shot=>shot.progress),[0,15,40,65,85,100]);
  assert.ok(shots.every(shot=>shot.provenance.includes('not authenticated')));
});
await check('All seven actual opaque text pairs pass 4.5:1; decoration remains separate',async()=>{
  const {pairs}=await json('contrast.json');
  assert.equal(pairs.filter(pair=>pair.role==='text').length,7);
  assert.ok(pairs.filter(pair=>pair.role==='text').every(pair=>pair.normalTextPass));
  assert.equal(pairs.find(pair=>pair.name==='Light separator').normalTextPass,null);
});
await check('Board CSS exactly matches current application Signature CSS',async()=>{
  assert.equal(await readFile('src/app/signature.css','utf8'),await readFile('improve/design/layouts/signature.css','utf8'));
});
await check('Original intro and portrait unchanged; hero font change is owner-authorized',async()=>{
  for(const name of ['src/hooks/motion/intro.ts','public/assets/sahil-hero.webp']) {
    const original=execFileSync('git',['show',`HEAD:${name}`],{maxBuffer:4*1024*1024});
    const current=await readFile(name);
    if(name.endsWith('.webp')) assert.equal(createHash('sha256').update(current).digest('hex'),createHash('sha256').update(original).digest('hex'),name);
    else assert.equal(current.toString('utf8').replaceAll('\r\n','\n'),original.toString('utf8').replaceAll('\r\n','\n'),name);
  }
});
await check('Source contract: dock focus guard does not recenter section hash targets',async()=>{
  const source=await readFile('src/components/Navigation.tsx','utf8');
  assert.ok(source.indexOf("target.matches('a, button, summary, input, select, textarea')")<source.indexOf('target.scrollIntoView'));
});
await check('Actual SSR homepage has six ordered chapters, seven anchors and one H1',async()=>{
  const response=await fetch('http://127.0.0.1:3130/');
  assert.equal(response.status,200);
  const html=await response.text();
  assert.deepEqual([...html.matchAll(/<section\b[^>]*\bid="([^"]+)"/g)].map(match=>match[1]),['home','work','experience','skills','about','contact']);
  assert.ok(html.includes('id="education"'));
  assert.equal((html.match(/<h1\b/g)||[]).length,1);
  for(const slug of ['prepstack','inforge','vaultdrive']) assert.ok(html.includes(`href="/work/${slug}"`));
  for(const excluded of ['5.1×','3,457','122 requests','41 suites','70 tests','~2.3 sec']) assert.ok(!html.includes(excluded),excluded);
});
for(const slug of ['prepstack','inforge','vaultdrive']) await check(`Actual case route ${slug}: SSR narrative, evidence, source, next/back, one H1`,async()=>{
  const response=await fetch(`http://127.0.0.1:3130/work/${slug}`);
  assert.equal(response.status,200);
  const html=await response.text();
  assert.equal((html.match(/<h1\b/g)||[]).length,1);
  for(const token of ['id="evidence"','trade-offs','Selected work','github.com/SahilSameer18/']) assert.ok(html.includes(token),token);
});
await check('Actual unknown route returns 404 and résumé returns PDF',async()=>{
  assert.equal((await fetch('http://127.0.0.1:3130/not-a-portfolio-page')).status,404);
  const resume=await fetch('http://127.0.0.1:3130/assets/sameer-resume.pdf');
  assert.equal(resume.status,200);
  assert.ok(resume.headers.get('content-type').includes('application/pdf'));
});
await check('All five new design artifact routes resolve through the artifact server',async()=>{
  for(const file of ['index','system','states-v3','storyboards','flagship']) {
    const response=await fetch(`http://127.0.0.1:3120/layouts/${file}.html`);
    assert.equal(response.status,200,file);
    const html=await response.text();
    assert.equal((html.match(/<h1\b/g)||[]).length,1,file);
  }
});
await check('Local fonts match manifest hashes and OFL notices; requested hero/dock source rules exist',async()=>{
  const manifest=await json('fonts/manifest.json');
  assert.equal(manifest.fonts.length,4);
  for(const font of manifest.fonts){
    const bytes=await readFile(`${manifest.assetDirectory}/${font.file}`);
    assert.equal(bytes.toString('ascii',0,4),'wOF2');
    assert.equal(createHash('sha256').update(bytes).digest('hex'),font.sha256);
    for(const port of [3120,3130]) {
      const response=await fetch(`http://127.0.0.1:${port}/fonts/signature/${font.file}`);
      assert.equal(response.status,200);
      assert.equal(createHash('sha256').update(Buffer.from(await response.arrayBuffer())).digest('hex'),font.sha256);
    }
  }
  for(const family of ['bodonimoda','newsreader','courierprime']) assert.ok((await readFile(`${manifest.assetDirectory}/${family}-OFL.txt`,'utf8')).includes('SIL OPEN FONT LICENSE'));
  const css=await readFile('src/app/signature.css','utf8');
  assert.ok(css.includes('@media(max-width:899px),(max-height:519px)'));
  assert.ok((await readFile('src/components/Hero.tsx','utf8')).includes('signature-hero'));
  assert.ok((await readFile('src/components/Navigation.tsx','utf8')).includes("? 'SS' : label"));
});
const report={checkedAt:new Date().toISOString(),method:'Node assertions, source/hash inspection and local HTTP against production build; not browser interaction tests.',results,passed:results.filter(result=>result.status==='pass').length,failed:results.filter(result=>result.status==='fail').length};
await writeFile('improve/design/verification.json',JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify(report,null,2));
if(report.failed)process.exitCode=1;
