import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp,writeFile,readFile,rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { seoRoutes,seoByPath,siteOrigin } from '../src/data/seoRoutes.js'
import { tracks } from '../src/data/curriculum.js'
import { aiBankingModule } from '../src/data/modules/aiBanking.js'
import { generateSeoAssets,sitemapXml,robotsTxt,renderSeoPage,publicPageBody } from '../scripts/seo-build.js'
const template='<!doctype html><html><head><meta name="description" content="Home description" /><title>Home title</title></head><body><div id="root"></div><script type="module" src="/assets/app-hash.js"></script></body></html>'
test('every public curriculum route has unique canonical metadata and sitemap coverage',()=>{
 const lessons=[...tracks.flatMap(t=>t.modules.flatMap(m=>m.lessons)),...aiBankingModule.lessons]
 assert.equal(new Set(seoRoutes.map(r=>r.path)).size,seoRoutes.length)
 for(const t of tracks){assert.ok(seoByPath.get(`/track/${t.id}`).indexable);for(const m of t.modules)assert.ok(seoByPath.get(`/module/${m.id}`).indexable)}
 for(const l of lessons){const r=seoByPath.get(`/lesson/${l.id}`);assert.ok(r.indexable,l.id);assert.ok(r.title.includes(l.title));assert.ok(r.description.length>20,l.id);assert.ok(sitemapXml().includes(`${siteOrigin}/lesson/${l.id}</loc>`))}
 assert.equal(lessons.length,347)
 assert.equal((sitemapXml().match(/<url>/g)||[]).length,390)
 for(const path of ['/backup','/review','/vocabulary','/search']){assert.equal(seoByPath.get(path).indexable,false);assert.ok(!sitemapXml().includes(`${siteOrigin}${path}</loc>`))}
 assert.ok(!sitemapXml().includes('<lastmod>'),'Do not invent modification dates at build time')
 assert.ok(robotsTxt.includes(`Sitemap: ${siteOrigin}/sitemap.xml`))
})
test('initial HTML includes route metadata, escaped public teaching text and real navigation without personal data',()=>{
 const route=seoByPath.get('/lesson/deferred-revenue'),html=renderSeoPage(template,route)
 assert.ok(html.includes('<title>Deferred Revenue | IBase</title>'))
 assert.ok(html.includes(`rel="canonical" href="${siteOrigin}/lesson/deferred-revenue"`))
 assert.ok(html.includes('revenue is ZERO'))
 assert.ok(html.includes('/assets/app-hash.js'),'Keep the actual built app entry')
 assert.ok(!html.includes('modelAnswer'))
 const escaped=renderSeoPage(template,{path:'/example',title:'A <script> & "quote"',description:'Bad </title><script>alert(1)</script>',indexable:true})
 assert.ok(!escaped.includes('<script>alert(1)</script>'))
 assert.ok(escaped.includes('&lt;script&gt;'))
 assert.ok(publicPageBody(seoByPath.get('/learn')).includes('/track/technical'))
 assert.ok(publicPageBody(seoByPath.get('/module/dcf')).includes('/lesson/dcf-walkthrough'))
 assert.ok(renderSeoPage(template,seoByPath.get('/backup')).includes('noindex,follow'))
})
test('production build generates real crawl files, page HTML, utility pages and a noindex 404',async()=>{
 const dir=await mkdtemp(join(tmpdir(),'ibase-seo-'))
 try{
  await writeFile(join(dir,'index.html'),template)
  assert.equal(await generateSeoAssets(dir),395)
  assert.equal(await readFile(join(dir,'robots.txt'),'utf8'),robotsTxt)
  assert.equal(await readFile(join(dir,'sitemap.xml'),'utf8'),sitemapXml())
  const module=await readFile(join(dir,'module/dcf.html'),'utf8')
  assert.ok(module.includes('<title>DCF | IBase</title>'))
  assert.ok(!module.includes('<title>Home title</title>'))
  assert.ok((await readFile(join(dir,'lesson/deferred-revenue.html'),'utf8')).includes('<title>Deferred Revenue | IBase</title>'))
  assert.ok((await readFile(join(dir,'404.html'),'utf8')).includes('noindex,follow'))
  assert.ok((await readFile(join(dir,'backup.html'),'utf8')).includes('noindex,follow'))
 }finally{await rm(dir,{recursive:true,force:true})}
})
