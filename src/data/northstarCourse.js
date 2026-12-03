// Original fictional teaching case. All amounts in $ millions unless labeled.
// Later-period opening balances are a new case snapshot, not a roll-forward of the introductory workshop.
export const northstarOpening = { revenue: 1000, cash: 180, ar: 100, inventory: 200, ppe: 500, debt: 300, ap: 100, equity: 580, shares: 50 }
export function northstarForecast(growth = .10, margin = .15) {
  let revenue = northstarOpening.revenue, nwc = 200
  return Array.from({ length: 3 }, (_, i) => {
    revenue *= 1 + growth
    const ebit = revenue * margin, da = revenue * .04, capex = revenue * .06
    const ar = revenue * .10, inventory = revenue * .20, ap = revenue * .10
    const nextNwc = ar + inventory - ap, deltaNwc = nextNwc - nwc
    nwc = nextNwc
    const nopat = ebit * .75, ni = (ebit - 24) * .75, cfo = ni + da - deltaNwc
    return { year: i + 1, revenue, ebit, da, capex, ar, inventory, ap, nwc, deltaNwc, nopat, ni, cfo, ufcf: nopat + da - capex - deltaNwc }
  })
}
export function northstarDcf(growth = .10, margin = .15, wacc = .10, terminalGrowth = .03) {
  const years = northstarForecast(growth, margin)
  const terminalFcf = years[2].ufcf * (1 + terminalGrowth)
  const terminalValue = terminalFcf / (wacc - terminalGrowth)
  const pvExplicit = years.reduce((sum, y) => sum + y.ufcf / (1 + wacc) ** y.year, 0)
  const pvTerminal = terminalValue / (1 + wacc) ** 3
  const ev = pvExplicit + pvTerminal, equity = ev - 300 + 180
  return { years, terminalFcf, terminalValue, pvExplicit, pvTerminal, ev, equity, perShare: equity / 50 }
}
const num = (id, label, answer, explanation, unit = '$mm', tolerance = .02) => ({ id, label, answer, explanation, unit, tolerance })
const choice = (id, label, answer, options, explanation) => ({ id, label, answer, options, explanation })
const y = northstarForecast()[0], d = northstarDcf()
export const northstarChapters = [
  {
    id: 'reporting', lessonId: 'three-statements-connect', title: 'From customer order to three statements',
    brief: 'Northstar Equipment manufactures industrial machinery and sells maintenance contracts across the United States. Years after the introductory workshop, its revenue has reached $1 billion. Use the later-period opening balances below; the intervening years are not modeled. This exercise is a separate transaction overlay on that opening snapshot, before the annual forecast.',
    inputs: [['Opening cash',180],['Receivables',100],['Inventory',200],['Net PP&E',500],['Debt',300],['Trade payables',100],['Equity',580]],
    notes: [
      ['Read the statements in time order', 'The income statement measures a period of activity. The balance sheet is a snapshot at a date. The cash-flow statement explains the movement between two cash snapshots. Do not add a year of revenue to a closing asset balance as if they measured the same thing.'],
      ['Separate earning from collecting', 'Delivering goods can create revenue and a receivable before cash arrives. Collection then exchanges the receivable for cash. Recognizing revenue again at collection would count the same sale twice. Always identify what has been delivered and what is still owed.'],
      ['Reconcile instead of plugging', 'Equity begins at 580. With no dividends or other equity movements, add net income to find closing equity. Independently add cash, receivables, inventory and equipment to find assets. A zero difference is a useful error alarm, but incorrect classifications can still balance.'],
    ],
    task: 'Deliver an order for 120. Collect 80 now, use inventory costing 50, and pay operating costs of 30. Ignore taxes and depreciation for this transaction overlay. No other changes occur.',
    fields: [num('profit','Profit on the order',40,'120 revenue − 50 inventory expense − 30 operating expense = 40. The uncollected 40 remains revenue under the delivery assumption.'),num('cash','Cash after the order',230,'180 + 80 receipts − 30 operating payments = 230. The inventory was already owned; no purchase is paid for here.'),num('ar','Closing receivables',140,'Opening receivables 100 + 40 newly uncollected = 140.'),num('equity','Closing equity',620,'580 opening equity + 40 profit = 620.'),choice('collect','If the remaining 40 is collected tomorrow, what happens to revenue?','unchanged',[['unchanged','No new revenue'],['up','Revenue rises by 40'],['down','Revenue falls by 40']],'Collection replaces a receivable with cash. Delivery already generated the revenue.')],
    reasoning: 'Explain why profit is 40 but the immediate cash increase is 50. Which opening asset makes that possible?',
    takeaway: 'Record the event once; distinguish income, cash movement and closing balances.',
  },
  {
    id:'forecast',lessonId:'revenue-forecasting',title:'Build a forecast from operating assumptions',
    brief:'Return to Northstar’s later-period opening snapshot. The transaction overlay above is not added again. Start with historical annual revenue of 1,000 and operating NWC of 200. The board expects 10% annual revenue growth, a 15% EBIT margin, D&A at 4% of revenue and capex at 6%. These are teaching assumptions, not market forecasts.',
    inputs:[['Historical revenue',1000],['Opening operating NWC',200],['AR / revenue','10%'],['Inventory / revenue','20%'],['AP / revenue','10%'],['Interest each year',24],['Tax rate','25%']],
    notes:[
      ['Start with the business driver','A 10% revenue increase means 1,000 × 1.10 = 1,100 in year 1. In a real model, split price, unit volumes, service contracts and acquisitions to see what produces that growth. Northstar’s equipment and recurring service business may need different drivers. A single growth assumption is a simplification to make the links visible.'],
      ['Use a margin as a ratio, not a dollar change','A 15% EBIT margin means 15 cents of operating profit per dollar of revenue. EBIT is revenue × margin; it is not last year’s EBIT plus 15. D&A is already included in EBIT here, so EBITDA requires adding it back. Do not subtract it twice.'],
      ['Growth also ties up money','AR and inventory increase as sales grow. Payables partly finance that investment. Operating NWC is AR + inventory − AP in this case. A higher closing NWC is a use of cash, so subtract the change, not the entire closing balance.'],
    ],
    task:'Build year 1 using the assumptions. Enter positive balances and positive spending amounts; the cash-flow bridge will subtract cash uses.',
    fields:[num('revenue','Year 1 revenue',y.revenue,'1,000 × 1.10 = 1,100.'),num('ebit','Year 1 EBIT',y.ebit,'1,100 × 15% = 165. EBITDA is a different subtotal.'),num('ebitda','Year 1 EBITDA',y.ebit+y.da,'D&A is 1,100 × 4% = 44; EBITDA = 165 + 44 = 209.'),num('nwc','Closing operating NWC',y.nwc,'110 AR + 220 inventory − 110 AP = 220.'),num('delta','Increase in operating NWC',y.deltaNwc,'220 closing NWC − 200 opening NWC = 20, a cash use.')],
    reasoning:'Why can faster sales growth increase earnings while reducing cash conversion? Name two assumptions you would investigate.',
    takeaway:'Revenue → operating profit → reinvestment. Model all three links rather than increasing earnings alone.',
  },
  {
    id:'cash-flow',lessonId:'ufcf',title:'Bridge operating profit to cash available to investors',
    brief:'Use the same year 1 forecast: revenue 1,100; EBIT 165; D&A 44; capex 66; operating NWC rises from 200 to 220. Debt stays at 300, interest is 24, tax is 25%, and there are no dividends. Assume all tax deductions are immediately usable, book and cash taxes match, and all listed cash movements occur during the year.',
    inputs:[['Opening cash',180],['Opening net PP&E',500],['Opening equity',580],['Closing AR',110],['Closing inventory',220],['Closing AP',110]],
    notes:[
      ['Why NOPAT comes before the add-backs','An enterprise DCF values operating cash available to both lenders and shareholders. Start with EBIT after hypothetical operating taxes: 165 × 75% = 123.75. Interest is excluded because financing is treated separately. Net income includes interest and therefore is not the same starting point.'],
      ['Why the add-back and capex both appear','D&A reduced EBIT but does not itself require a cash payment this period. Add 44 back. Capex purchases real equipment and uses 66 of cash, so subtract it. Adding back D&A without subtracting investment would make machines appear free; subtracting both D&A and capex without an add-back would count the asset cost twice in this simplified bridge.'],
      ['Why CFO minus capex is different here','Actual net income is (165 − 24) × 75% = 105.75. CFO is 105.75 + 44 − 20 = 129.75. CFO less capex is 63.75. UFCF is 81.75, higher by after-tax interest of 18. This difference explains why you must label the cash-flow definition before choosing a discount rate.'],
    ],
    task:'Complete both bridges and the closing balance sheet. Do not use debt issuance as an operating inflow.',
    fields:[num('nopat','NOPAT',123.75,'165 × (1 − 25%) = 123.75.'),num('ufcf','Unlevered free cash flow',81.75,'123.75 + 44 − 66 − 20 = 81.75.'),num('ni','Actual net income',105.75,'(165 − 24 interest) × 75% = 105.75.'),num('cash','Closing cash',243.75,'180 + 105.75 + 44 − 20 − 66 = 243.75. No principal movements or dividends.'),num('ppe','Closing net PP&E',522,'500 + 66 capex − 44 depreciation = 522.'),num('equity','Closing equity',685.75,'580 + 105.75 = 685.75. Assets are 243.75 + 110 + 220 + 522 = 1,095.75; liabilities and equity are 300 + 110 + 685.75 = 1,095.75.')],
    reasoning:'Explain why subtracting interest in UFCF and then discounting at WACC would mix financing into the operating cash-flow calculation.',
    takeaway:'UFCF = EBIT × (1 − tax rate) + D&A − capex − increase in operating NWC.',
  },
  {
    id:'comparables',lessonId:'ev-ebitda',title:'Choose the right multiple and bridge the value',
    brief:'At the valuation date before forecast year 1, Northstar has debt of 300, cash of 180 and 50 million diluted shares. For this teaching valuation all cash is assumed excess. Forward EBITDA is 209. Three fictional peers trade at 7×, 8× and 9× forward EV/EBITDA. Assume consistent lease and accounting treatment. A fourth company has negative EBITDA and is excluded from this EBITDA-multiple sample; that does not mean it has no value.',
    inputs:[['Forward EBITDA',209],['Peer median EV / forward EBITDA','8×'],['Debt',300],['Assumed excess cash',180],['Diluted shares (millions)',50]],
    notes:[
      ['Match the numerator and denominator','EBITDA is before financing costs, so compare it with enterprise value, which represents the operating business across capital providers. Net income is after interest and belongs with an equity-value numerator. EV/EBITDA and P/E answer different questions; changing one to the other is not a cosmetic swap.'],
      ['Use the same period','A forward multiple must multiply forward EBITDA for a matching period. Applying an 8× forward multiple to historical EBITDA embeds an unspoken change in timing. Check fiscal year-ends, accounting adjustments and whether the figure includes a full year of acquired operations.'],
      ['Treat the median as evidence, not a verdict','The median is the middle observation, not a proof of fair value. Growth, service mix, margins, cyclicality and capex needs affect comparability. EBITDA omits reinvestment: a factory-heavy manufacturer may convert less of it to cash than a capital-light service business. Explain the peer choice before defending the range.'],
    ],
    task:'Value Northstar at the peer median. Then identify why a higher multiple might be justified.',
    fields:[num('ev','Implied enterprise value',1672,'8 × 209 = 1,672.'),num('equity','Implied equity value',1552,'1,672 EV − 300 debt + 180 excess cash = 1,552.'),num('price','Implied value per share',31.04,'1,552 ÷ 50 = 31.04. Equity value, not EV, belongs above diluted shares.','$/share'),choice('peer','Which fact most directly supports a premium, all else equal?','cash',[['cash','More sustainable growth and stronger cash conversion'],['logo','A more familiar company logo'],['price','A higher nominal share price']],'Better growth and cash conversion may support a premium; a share price alone depends on share count and is not a valuation multiple.')],
    reasoning:'Why might 8× EBITDA overvalue Northstar if its maintenance capex is much higher than the peers’?',
    takeaway:'Comparable metric and period first; multiple second; EV-to-equity bridge last.',
  },
  {
    id:'dcf',lessonId:'dcf-walkthrough',title:'Build Northstar’s DCF and challenge the terminal value',
    brief:'Value the same operating forecast at the start of year 1. Revenue grows 10% for three years; EBIT margin is 15%, D&A 4%, capex 6%, NWC 20% of revenue and tax 25%. Use end-of-year cash flows, WACC of 10% and terminal growth of 3%. For this short teaching DCF, assume year 3 UFCF is a sustainable base and grows by 3% thereafter. This is an imposed terminal simplification, not a proof that its reinvestment supports growth indefinitely.',
    inputs:[['WACC','10%'],['Terminal growth','3%'],['Debt / excess cash','300 / 180'],['Diluted shares (millions)',50]],
    notes:[
      ['Give every value a date','Year 1 cash flow is discounted once, year 2 twice and year 3 three times. The perpetuity formula gives terminal value at the end of year 3. You cannot add that future value directly to present-value cash flows. Discount it over the same three years.'],
      ['Use the next year’s cash flow in the numerator','Terminal value = year 4 UFCF ÷ (WACC − g). Year 4 is year 3 × 1.03 under this case assumption. Using year 3 without growth mismatches the first payment in the perpetuity. WACC must exceed g for this formula; a tiny denominator is an economic warning rather than an attractive free valuation boost.'],
      ['Ask what the terminal assumption hides','Only three years are explicit, so much of the result reflects distant cash flows. A real industrial DCF needs a longer justified forecast, normalized margins and taxes, and sustainable reinvestment. Temporary inventory liquidation cannot fund perpetual growth. Test a lower margin and explain why cash generation changes, rather than choosing a discount rate to reach a desired price.'],
    ],
    task:'Calculate the DCF using the supplied cash flows. Keep full precision in intermediate calculations and round final entries to two decimals. Select “Margin pressure” for a second coherent scenario: annual growth 5%, EBIT margin 12%; all other operating ratios and valuation assumptions stay unchanged.',
    scenarioSwitch:true,
    fields:[num('terminalFcf','Year 4 terminal UFCF',d.terminalFcf,'Year 3 UFCF × 1.03. The numerator represents the next payment.'),num('terminalValue','Terminal value at year 3',d.terminalValue,'Year 4 UFCF ÷ (10% − 3%). This is not present value yet.'),num('pvTerminal','Present value of terminal value',d.pvTerminal,'Discount terminal value by 1.10³.'),num('ev','Enterprise value today',d.ev,'Add UFCF₁/1.10 + UFCF₂/1.10² + UFCF₃/1.10³ and the discounted terminal value.'),num('perShare','Value per diluted share',d.perShare,'Subtract 300 debt and add 180 excess cash; divide common equity by 50 million shares.','$/share')],
    reasoning:'Compare the margin-pressure value with the base case. Explain how lower profit and lower working-capital investment push cash flow in opposite directions. Which effect dominates?',
    takeaway:'Forecast → UFCF → present values → terminal value → common equity → per-share value.',
  },
  {
    id:'acquisition',lessonId:'accretion-walkthrough',title:'Evaluate a service-business acquisition',
    brief:'Northstar considers buying a national service network. Use a separate transaction illustration: buyer standalone net income 100 and 50 million shares; target annual net income 20. Purchase equity for 300 entirely with new debt at 8%. Annual recurring pre-tax cost synergies are 12. Incremental purchase-accounting amortization is 4. Tax is 25%, with immediately usable deductions. Ignore fees, debt principal changes and other adjustments. These earnings assumptions are separate from the operating DCF, not an automatic combined forecast.',
    inputs:[['Buyer net income / shares','100 / 50'],['Target net income',20],['New acquisition debt',300],['Debt interest rate','8%'],['Pre-tax synergies',12],['New amortization',4],['Tax rate','25%']],
    notes:[
      ['Build the earnings bridge before judging the deal','Start with buyer plus target earnings. Add after-tax synergies, subtract after-tax new interest and incremental amortization. Target net income already includes its own standalone costs, so do not deduct them a second time. New financing and purchase accounting are the incremental adjustments.'],
      ['Keep the share denominator honest','An all-debt acquisition creates no new common shares here. A stock deal would require dividing combined earnings by buyer shares plus shares issued, not the old share count. Price paid, financing mix and buyer share price interact; an accretion result without financing assumptions is incomplete.'],
      ['Separate EPS from value creation','A small increase in EPS can coexist with overpayment, integration problems or excessive leverage. Synergies may arrive late or cost money to achieve. Compare price with expected incremental cash flows and risk. The arithmetic below isolates recurring full-year EPS; it is not an investment recommendation.'],
    ],
    task:'Compute full-year recurring EPS effects. Then remove all synergies as an execution-risk scenario. Keep amortization in both cases.',
    fields:[num('interest','New annual interest expense',24,'300 × 8% = 24 pre-tax.'),num('combined','Combined net income with synergies',108,'100 + 20 + 12 × .75 − 24 × .75 − 4 × .75 = 108.'),num('eps','Combined EPS',2.16,'108 ÷ 50 = 2.16. Standalone EPS is 100 ÷ 50 = 2.00.','$/share'),num('accretion','EPS accretion',8,'(2.16 ÷ 2.00 − 1) × 100 = 8.','%'),num('noSynergy','Combined EPS without synergies',1.98,'(100 + 20 − 18 − 3) ÷ 50 = 1.98; the deal becomes 1% dilutive.','$/share')],
    reasoning:'Would you approve the acquisition solely because base-case EPS increases 8%? Identify an execution risk and a valuation question.',
    takeaway:'Accretion is an earnings-per-share result. It does not establish value creation.',
  },
  {
    id:'buyout',lessonId:'paper-lbo',title:'Follow sponsor equity from entry to exit',
    brief:'An alternative owner proposes buying Northstar. This is a separate LBO valuation, not the DCF purchase price. Assume cash-free, debt-free entry EV of 1,600, financed with 900 new debt and 700 sponsor equity. Existing debt is refinanced and existing cash is removed in the transaction convention; no extra cash or debt is added again. Ignore fees. After five years, EBITDA is 250, the exit multiple is 8×, remaining net debt is 500 and there are no interim distributions.',
    inputs:[['Entry EV',1600],['New debt / sponsor equity','900 / 700'],['Exit EBITDA',250],['Exit multiple','8×'],['Exit net debt',500],['Holding period','5 years']],
    notes:[
      ['Sources must fund uses','In this stripped-down cash-free, debt-free convention, the 1,600 operating purchase is funded by 900 debt plus 700 sponsor equity. Real sources and uses also reconcile fees, refinancing, acquired cash and minimum operating cash. State the convention so an existing debt balance is not paid twice.'],
      ['Debt paydown changes the residual claim','At exit, operating value belongs to debt and equity capital providers. Subtract remaining net debt to find sponsor equity proceeds. Repaying debt can increase equity proceeds even with an unchanged EV, but cash needed for interest, maintenance capex and operating needs limits repayment. Do not assume EBITDA equals debt-repayment cash.'],
      ['Distinguish multiple and annual return','MOIC compares total proceeds with invested equity; it ignores how long the investment took. With no intermediate cash flows, annual IRR is MOIC^(1/years) − 1. The same MOIC produces a lower annual return over a longer holding period. With interim distributions, use their actual dates instead.'],
    ],
    task:'Calculate sponsor returns. Then stress the exit multiple to 6× while holding EBITDA and exit net debt constant. This is an isolated multiple sensitivity, not a fully modeled recession.',
    fields:[num('ev','Exit enterprise value',2000,'250 × 8 = 2,000.'),num('equity','Exit sponsor equity proceeds',1500,'2,000 − 500 = 1,500.'),num('moic','Sponsor MOIC',1500/700,'1,500 ÷ 700 = 2.142857…','×'),num('irr','Annual IRR',((1500/700)**.2-1)*100,'(1,500 ÷ 700)^(1/5) − 1; multiply by 100 for percent.','%'),num('stress','Equity proceeds at 6× exit',1000,'250 × 6 − 500 = 1,000. Debt amplifies the decline in sponsor equity.')],
    reasoning:'Why does a 25% fall in exit EV cause a larger percentage decline in equity proceeds? What operating assumption could make the downside worse?',
    takeaway:'Exit EV − exit net debt = equity proceeds; proceeds ÷ sponsor investment = MOIC.',
  },
  {
    id:'repair',lessonId:'advanced-model-error-hunt',title:'Repair the forecast before sending the valuation',
    brief:'A junior analyst has mixed historical balances, financing costs and future values in Northstar’s base-case model. Use the same annual forecast and DCF assumptions as earlier. Repair the deliberately wrong output cells. The editor checks the outputs and classification choices shown here; it does not inspect spreadsheet formulas.',
    inputs:[['Year 1 EBIT / D&A','165 / 44'],['Capex / increase in NWC','66 / 20'],['Tax / interest','25% / 24'],['Opening net PP&E / equity','500 / 580'],['Terminal value at year 3',d.terminalValue]],
    notes:[
      ['Trace a suspect number to its definition','A formula can calculate correctly and still refer to the wrong concept. NWC of 220 is a balance; its increase of 20 is the cash use. Interest is a financing cost; NOPAT removes it from the enterprise cash-flow starting point. Label the input before editing the formula.'],
      ['Check two independent bridges','PP&E must equal opening PP&E + capex − D&A. Equity must equal opening equity + actual net income when there are no distributions or other changes. Separately reconcile the cash-flow statement to ending cash. A single balance-sheet plug hides errors rather than resolving them.'],
      ['Explain the repair','A reviewer needs to understand the incorrect logic, the corrected calculation and its effect on the conclusion. “Changed the formula” is not enough. Identify the unit, timing and claim basis. Then check another output that should move as a consequence.'],
    ],
    task:'Replace each planted error. In the DCF cell, discount terminal value to today rather than copying its year 3 amount.',
    fields:[{...num('ufcf','UFCF (analyst entered 63.75)',81.75,'63.75 is CFO less capex after interest. UFCF adds back the 18 after-tax interest effect: 81.75.'),initial:'63.75'},{...num('nwcUse','NWC cash use (analyst entered 220)',20,'Subtract the increase: 220 closing − 200 opening = 20, not the whole balance.'),initial:'220'},{...num('ppe','Closing PP&E (analyst entered 478)',522,'500 + 66 − 44 = 522. The analyst reversed the capex and depreciation signs.'),initial:'478'},{...num('equity','Closing equity (analyst entered 703.75)',685.75,'Use actual net income 105.75, not unlevered NOPAT 123.75. 580 + 105.75 = 685.75.'),initial:'703.75'},{...num('pvTerminal','PV of terminal value (analyst copied future value)',d.pvTerminal,'Divide the end-year-3 terminal value by 1.10³. Values at different dates cannot be added directly.'),initial:d.terminalValue.toFixed(2)}],
    reasoning:'Write a brief reviewer handoff: identify one error, its corrected logic and one other output you checked. Do not claim the whole model is correct from these five checks.',
    takeaway:'Check definitions, signs, periods and independent reconciliations before trusting a valuation.',
  },
]
export function chapterFields(chapter, scenario = 'base') {
  if (!chapter.scenarioSwitch || scenario !== 'pressure') return chapter.fields
  const result = northstarDcf(.05,.12)
  return chapter.fields.map(field => ({...field, answer:result[field.id]}))
}
export function gradeNorthstar(chapter, answers, scenario = 'base') {
  return chapterFields(chapter,scenario).map(field => {
    const raw = String(answers[field.id] ?? '').trim()
    const numeric = /^-?(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d+)?$/.test(raw) ? Number(raw.replaceAll(',','')) : NaN
    return {...field, correct:field.options ? raw === field.answer : Number.isFinite(numeric) && Math.abs(numeric-field.answer) <= field.tolerance}
  })
}
