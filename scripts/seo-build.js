import { mkdir,readFile,writeFile } from 'node:fs/promises'
import { join,dirname } from 'node:path'
import { seoRoutes,siteOrigin,cleanSeoText } from '../src/data/seoRoutes.js'
const esc=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
const link=(path,label)=>`<a href="${esc(path)}">${esc(cleanSeoText(label))}</a>`
const list=items=>`<ul>${items.map(item=>`<li>${item}</li>`).join('')}</ul>`
export function publicPageBody(route) {
 let content=`<main><h1>${esc(route.title.replace(/ \| IBase$/,''))}</h1><p>${esc(route.description)}</p>`
 if(route.track)content+=list(route.track.modules.map(m=>link(`/module/${m.id}`,m.title)))
 if(route.module)content+=list(route.module.lessons.map(l=>link(`/lesson/${l.id}`,l.title)))
 if(route.path==='/learn'||route.path==='/')content+=list(seoRoutes.filter(r=>r.track).map(r=>link(r.path,r.track.title)))
 if(route.lesson){
  for(const step of route.lesson.steps){
   if(!['intro','teach','worked','concept','list'].includes(step.type))continue
   content+=`<section><h2>${esc(cleanSeoText(step.title||'Lesson explanation'))}</h2>`
   for(const text of [step.body,step.note,...(step.paragraphs||[]),step.scenario,step.callout,step.plainText].filter(Boolean))content+=`<p>${esc(cleanSeoText(text))}</p>`
   const points=[...(step.items||[]),...(step.cards||[]).map(c=>`${c.title}: ${c.text}`),...(step.workedSteps||[]).map(s=>`${s.label}: ${s.text}`)].filter(text=>typeof text==='string')
   if(points.length)content+=list(points.map(text=>esc(cleanSeoText(text))))
   content+='</section>'
  }
  if(route.lesson.sources?.length)content+='<h2>Sources</h2>'+list(route.lesson.sources.map(s=>link(s.url,s.title||s.label||'Source')))
 }
 return content+`<nav aria-label="Course navigation">${link('/learn','All courses')} · ${link('/study-tools','Study tools')} · ${link('/interview','Interview practice')}</nav><p>Enable JavaScript to use interactive lesson steps, quizzes, saved progress and optional account features. The public teaching text above does not include your personal learning data.</p></main>`
}
export function renderSeoPage(template,route) {
 const canonical=siteOrigin+(route.canonicalPath||route.path)
 const robots=route.indexable?'index,follow':'noindex,follow'
 let html=template.replace(/<title>[\s\S]*?<\/title>/i,`<title>${esc(route.title)}</title>`)
 html=html.replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/?\s*>/i,`<meta name="description" content="${esc(route.description)}" />`)
 html=html.replace('</head>',`<link rel="canonical" href="${esc(canonical)}" />\n<meta name="robots" content="${robots}" />\n<meta property="og:title" content="${esc(route.title)}" />\n<meta property="og:description" content="${esc(route.description)}" />\n<meta property="og:url" content="${esc(canonical)}" />\n</head>`)
 return html.replace('<div id="root"></div>',`<div id="root">${publicPageBody(route)}</div>`)
}
export function sitemapXml(routes=seoRoutes) {
 const urls=[...new Set(routes.filter(r=>r.indexable&&!r.canonicalPath).map(r=>siteOrigin+r.path))]
 return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(url=>`  <url><loc>${esc(url)}</loc></url>`).join('\n')}\n</urlset>\n`
}
export const robotsTxt=`User-agent: *\nAllow: /\n\nSitemap: ${siteOrigin}/sitemap.xml\n`
export async function generateSeoAssets(directory) {
 const template=await readFile(join(directory,'index.html'),'utf8')
 if(!template.includes('<div id="root"></div>'))throw new Error('Expected the app entry root before generating SEO pages')
 const paths=new Set()
 for(const route of seoRoutes){
  if(paths.has(route.path))throw new Error(`Duplicate SEO route: ${route.path}`)
  paths.add(route.path)
  const file=join(directory,route.path==='/'?'index.html':`${route.path.slice(1)}.html`)
  await mkdir(dirname(file),{recursive:true});await writeFile(file,renderSeoPage(template,route))
 }
 const missing={path:'/404',title:'Page Not Found | IBase',description:'This page does not exist. Browse the IBase finance curriculum to find a lesson.',indexable:false}
 await writeFile(join(directory,'404.html'),renderSeoPage(template,missing))
 await writeFile(join(directory,'sitemap.xml'),sitemapXml())
 await writeFile(join(directory,'robots.txt'),robotsTxt)
 return paths.size
}
