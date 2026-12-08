import { makeLesson } from '../lessonFactory.js'
export const sources={
 fx:{title:'Public investor education: currency quotes and market structure',url:'https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/foreign'},
 property:{title:'Public banking handbook: commercial property lending',url:'https://www.occ.treas.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html'},
 stocks:{title:'Public investor education: ownership and shares',url:'https://www.investor.gov/introduction-investing/investing-basics/investment-products/stocks'},
 orders:{title:'Public investor education: market and limit orders',url:'https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-14'},
 bonds:{title:'Open finance textbook: bond characteristics',url:'https://openstax.org/books/principles-finance-2e/pages/10-1-characteristics-of-bonds'},
 options:{title:'Public investor education: option rights and premiums',url:'https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-63'},
 derivatives:{title:'Public regulator education: futures market basics',url:'https://www.cftc.gov/LearnAndProtect/EducationCenter/FuturesMarketBasics/index2.htm'},
 finance:{title:'Open finance textbook: capital structure',url:'https://openstax.org/books/principles-finance-2e/pages/17-1-the-concept-of-capital-structure'},
 fit:{title:'Public university career guidance: interviewing',url:'https://careerservices.fas.harvard.edu/resources/interviewing/'},
 banks:{title:'Public banking report: definitions and balance-sheet conditions',url:'https://www.federalreserve.gov/publications/2026-june-supervision-and-regulation-report-report-banking-system-conditions.htm'},
 health:{title:'Public health agency: drug development process',url:'https://www.fda.gov/patients/learn-about-drug-and-device-approvals/drug-development-process'},
 restructuring:{title:'Public courts education: reorganization basics',url:'https://www.uscourts.gov/court-programs/bankruptcy/bankruptcy-basics/chapter-11-bankruptcy-basics'},
 energy:{title:'Public energy statistics: oil production and resources',url:'https://www.eia.gov/energyexplained/oil-and-petroleum-products/where-our-oil-comes-from-in-depth.php'},
}
export function originalLesson([id,title,idea,mechanism,scenario,steps,question,options,correctIndex,takeaway,refs=[]]) {
 const shift=[...id].reduce((sum,char)=>sum+char.charCodeAt(0),0)%options.length
 const orderedOptions=[...options.slice(shift),...options.slice(0,shift)]
 const orderedKey=(correctIndex-shift+options.length)%options.length
 const lesson=makeLesson({id,title,summary:idea,teachTitle:'Understand the idea before using the shortcut',teach:[idea,mechanism],why:takeaway,example:{title:'Work through an original example',scenario,steps,takeaway},check:{question,options:orderedOptions,correctIndex:orderedKey,explanation:'The answer is '+options[correctIndex]+'. '+takeaway+' '+steps.join(' ')},takeaway})
 return {...lesson,expansion2026:true,updatedAt:'December 8, 2026',sources:refs.map(key=>sources[key])}
}
export const makeModule=(id,number,title,description,specs)=>({id,number,title,subtitle:description,description,quizTitle:`${title} Quiz`,lessons:specs.map(originalLesson)})
