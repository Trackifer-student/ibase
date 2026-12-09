import { tracks } from './curriculum.js'
import { aiBankingModule } from './modules/aiBanking.js'
export const siteOrigin='https://ibasefinance.zachblach07-56c.workers.dev'
export const cleanSeoText=value=>String(value||'').replace(/\[\[([^|\]]+)(?:\|([^\]]+))?\]\]/g,(_,id,label)=>label||id).replace(/\s+/g,' ').trim()
const page=(path,title,description,extra={})=>({path,title:`${title} | IBase`,description:cleanSeoText(description),indexable:true,...extra})
export const seoRoutes=[
 page('/','IBase','Free investment banking lessons, worked examples, interview practice and recruiting guidance. Study without a required account.',{title:'IBase | Learn Investment Banking from Zero'}),
 page('/learn','Investment Banking Curriculum','Explore five finance learning tracks, with accounting, valuation, DCF, M&A, LBO, markets and analyst skills lessons.'),
 page('/interview','Investment Banking Interview Practice','Practice technical and behavioral questions, timed mock interviews and guided self-review with follow-up questions.'),
 page('/study-tools','Study Paths, Flashcards and Reference Sheets','Choose a one-week, four-week or advanced study path. Practice flashcards and review printable financial statement and valuation sheets.'),
 page('/recruiting-plan','Sophomore Recruiting Plan','Build technical knowledge, your resume and story, networking, applications and behavioral preparation in parallel with weekly outputs.'),
 page('/labs','Investment Banking Modeling Labs','Practice financial modeling, DCF, merger accretion and dilution, LBO returns and model repair through guided learning cases.'),
 page('/ai','AI for Banking',aiBankingModule.description||'Learn responsible AI workflows for research, filings, models, presentations and analyst verification.',{module:aiBankingModule}),
 page('/privacy','Privacy Policy','Read how IBase handles device storage, optional accounts and sync, assistant requests, browser speech tools and support correspondence.'),
 page('/terms','Terms and Conditions','Read the conditions for using IBase’s free finance education, practice tools and optional account features.'),
 ...tracks.flatMap(track=>[
  page(`/track/${track.id}`,track.title,track.description,{track}),
  ...track.modules.map(module=>page(`/module/${module.id}`,module.title,module.description||module.subtitle,{module})),
  ...track.modules.flatMap(module=>module.lessons.map(lesson=>page(`/lesson/${lesson.id}`,lesson.title,lesson.summary,{lesson}))),
 ]),
 ...aiBankingModule.lessons.map(lesson=>page(`/lesson/${lesson.id}`,lesson.title,lesson.summary,{lesson})),
 ...[
  ['/search','Search IBase','Search finance lessons, definitions and practice questions.'],
  ['/backup','Back Up Learning Progress','Export or import your device’s learning progress and notes.'],
  ['/review','Review Queue','Review the concepts you have chosen to revisit.'],
  ['/vocabulary','Saved Vocabulary','Review finance terms saved in this browser.'],
 ].map(([path,title,description])=>page(path,title,description,{indexable:false})),
 // Preserve the existing AI module URL, while preferring its established course overview.
 page(`/module/${aiBankingModule.id}`,aiBankingModule.title,aiBankingModule.description,{module:aiBankingModule,canonicalPath:'/ai',indexable:false}),
]
export const seoByPath=new Map(seoRoutes.map(route=>[route.path,route]))
