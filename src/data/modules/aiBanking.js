import { aiDepth } from '../depth/aiDepth'
import { aiWorkflowCases } from '../ai/workflows.js'

const titles = {
 'ai-company-research': 'Company Profiles & Research Briefs',
 'ai-industry-research': 'Industry Research & Comparable Screens',
 'ai-sec-filings': 'Filing Extraction & LTM Financials',
 'ai-excel': 'Excel Formulas & Debt Schedules',
 'ai-model-checking': 'DCF Review & Model Exception Logs',
 'ai-presentations': 'Pitchbook Headlines & Presentation QA',
 'ai-prompting': 'Prompting for Diligence & Analyst Handoffs',
 'ai-hallucinations': 'Source Verification & Valuation Bridges',
 'ai-confidentiality': 'Tool Approval, Confidentiality & Safe Use',
}
const sources = id => [
 { title: 'FINRA · Notice 24-09: existing obligations and supervision when member firms use GenAI', url: 'https://www.finra.org/rules-guidance/notices/24-09' },
 ...(['ai-company-research','ai-industry-research','ai-sec-filings','ai-hallucinations'].includes(id) ? [{ title: 'SEC · Search original company filings through EDGAR', url: 'https://www.sec.gov/search-filings' }] : []),
 ...(id === 'ai-excel' ? [{ title: 'Microsoft · Excel MIN function', url: 'https://support.microsoft.com/en-us/excel/functions/min-function' }] : []),
]
export const aiBankingModule = {
 id: 'ai-banking', number: 'AI', title: 'AI for Banking',
 subtitle: 'From an analyst assignment to a checked deliverable.',
 description: 'Nine practical workflows: company profiles, peer screens, filing extraction, Excel, DCF checks, pitchbooks, diligence logs, source verification and confidential information.',
 quizTitle: 'AI for Banking Quiz',
 lessons: Object.entries(aiWorkflowCases).map(([id, pack]) => ({
  id, title: titles[id], summary: pack.deliverable, concepts: [], prerequisites: [], updatedAt: '2026-12-01', sources: sources(id),
  steps: [
   { type: 'intro', eyebrow: 'THE ANALYST ASSIGNMENT', title: pack.jobTitle, body: pack.brief, noteTitle: 'Your deliverable', note: `${pack.deliverable} Practice uses fictional Northstar data. In a real firm, use only tools, data and actions approved for your assignment.` },
   { type: 'teach', eyebrow: 'HOW THE WORK GETS DONE', title: 'Define the output, then control the evidence.', paragraphs: pack.mechanism, calloutTitle: 'The operating rule', callout: 'Use authorized inputs, specify the work, verify material facts and calculations, and hand over evidence with open questions. AI output is a draft for review.' },
   { type: 'worked', eyebrow: 'WORKED ANALYST EXAMPLE', title: pack.jobTitle, scenario: pack.brief, workedSteps: pack.walkthrough.map(([label, text]) => ({label, text})), takeaway: pack.checks.at(-1) },
   aiDepth[id],
   { type: 'ai-workflow', title: `Review the draft: ${titles[id]}`, caseId: id },
   { type: 'list', eyebrow: 'BEFORE THE HANDOFF', title: 'Send a deliverable someone else can reproduce.', body: 'Use this checklist on your own training output. In real work, the team’s process determines review, recordkeeping and distribution.', items: pack.checks, noteTitle: 'What the exercise checks', note: 'The review exercise checks whether you identified specific supported and unsupported statements. Your prompt quality, written handoff and professional judgment still require human review.' },
   { type: 'complete', title: 'From a plausible draft to a checked deliverable.', body: `You have practiced ${pack.deliverable.toLowerCase()} Return to the source pack and rebuild the handoff without the sample before treating the task as independent practice.`, takeaway: 'AI can help produce a draft. The source trail, independent checks, confidentiality decision and reviewer handoff make it usable.' },
  ],
 })),
}
