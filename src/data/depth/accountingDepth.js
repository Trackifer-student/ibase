// Original teaching extensions: one precise mechanism and a worked application per topic.
const entries = [
  ['why-accounting-matters','Start with the decision, then find the accounting evidence.',[
    'A buyer is interested in Northstar’s recurring service contracts. “Revenue grew” is not enough evidence of a better business: the buyer needs to know whether customers paid, what it cost to deliver the service, and whether maintenance spending is sufficient to keep the business running.',
    'The income statement records performance over the period; the balance sheet records resources and obligations at a date; cash flow explains movements in cash. An analyst reads them together because a single statement can hide a financing need or a change in collection quality.',
    'Suppose revenue rises by 30 but receivables also rise by 30. With no other effects, the extra revenue has not produced cash yet. That could reflect ordinary timing, rapid growth, weak collections or a recognition issue. The statements identify the question; customer terms and disclosures help answer it.'
  ],'Northstar needs funding despite reporting a profit.',[
    ['Performance','Assume 120 revenue, 80 operating expenses paid in cash, and no depreciation or tax. Profit is 40.'],
    ['Collection','If only 70 of the 120 sales is collected, 50 remains receivable. Operating cash flow is 40 − 50 = −10.'],
    ['Decision','The company needs liquidity to pay its bills even though the income statement is profitable. Investigate the collection cycle before assuming profits can fund expansion.']
  ],'A good accounting answer connects a reported number to the operating event and the cash consequence.'],
  ['revenue-expenses-profit','Margins describe what remains, not what was collected.',[
    'Revenue is the value recognized from providing goods or services under the applicable accounting rules. It is not identical to order bookings, invoices issued or cash received. Each can happen on a different date.',
    'Cost of goods sold captures costs assigned to the products or services delivered. Selling and administrative expenses support the wider business. The classification matters because gross profit and operating profit measure different layers of profitability.',
    'A higher margin can result from higher prices, lower unit costs, product mix or cost classification. Ask which mechanism changed before projecting the same improvement into a valuation model. Revenue growth alone does not establish that profits or cash flow improved.'
  ],'Revenue grows, but incremental costs consume the growth.',[
    ['Starting business','Revenue 100, cost of goods sold 60 and other operating expenses 20 leave operating profit of 20 and a 20% margin.'],
    ['Expansion','Revenue increases to 120; cost of goods sold rises to 78 and other expenses to 25. Operating profit is only 17; margin is 17 / 120 = 14.2%.'],
    ['Explain the outcome','Sales rose 20%, but profit fell 15%. The new business may have lower unit margins or require additional overhead. None of these figures alone tells you cash collections.']
  ],'Write revenue → gross profit → operating profit → net income; explain what gets subtracted at each stage.'],
  ['cash-vs-accrual','Accrual accounting separates earning, collecting, incurring and paying.',[
    'There are two independent timelines in a sale: when the company satisfies the conditions for revenue recognition, and when cash changes hands. A customer can pay before delivery, at delivery or afterward. Those alternatives change balance-sheet accounts even if the underlying service is identical.',
    'A receivable arises when revenue is recognized before collection. Deferred revenue arises when payment arrives before the related revenue is earned. The same company can have both balances across different customers; they are not mutually exclusive business models.',
    'Expenses follow their own recognition rules. Paying for a machine is normally an investment in a long-lived resource, while depreciation allocates that resource’s depreciable cost to periods of use. Cash accounting alone would make the purchase period look unusually weak and later periods unusually strong.'
  ],'Follow the same contract through three dates.',[
    ['Before service','A customer prepays 24 for twelve months of service. Cash and deferred revenue both increase by 24; no service revenue is recognized yet under this assumption.'],
    ['After one month','Recognize 2 of revenue and reduce deferred revenue by 2. No new cash arrives at this step.'],
    ['Alternative terms','If the customer pays at the end instead, recognize 2 revenue and 2 receivable after the first month. The service was the same; the funding provided by the customer was different.']
  ],'Ask “when was it earned?” and “when was it paid?” separately.'],
  ['income-statement','Read an income statement as a series of economic filters.',[
    'Gross profit tests product or service economics before corporate overhead. Operating income includes the costs of running the operating business. Pre-tax income then reflects financing and other non-operating items. Net income includes income taxes and belongs to the relevant equity holders under the statement’s presentation.',
    'A bank analyst comparing companies must use comparable periods and definitions. A full year is not comparable with one quarter, and an adjusted EBITDA number is not automatically comparable with another company’s differently adjusted number.',
    'Profit does not directly reveal cash collection, capital spending, debt repayment or dividends. Those items belong in other parts of the statement system. In an interview, identify the financial-statement location of the event before deciding whether net income changes.'
  ],'Bridge Northstar’s sales to earnings attributable to shareholders.',[
    ['Operations','Revenue 200 less cost of goods sold 110 gives gross profit 90. Less other operating costs 35 and depreciation 5 gives EBIT 50.'],
    ['Financing and tax','Subtract interest 10 to get pre-tax income 40. At a simplified 25% tax rate, subtract tax expense 10 to get net income 30.'],
    ['Useful comparisons','Gross margin is 45%, EBIT margin is 25%, and net margin is 15%. The net margin incorporates the financing structure; the gross margin does not.']
  ],'Show the bridge, label the period, and name which profit measure your ratio uses.'],
  ['balance-sheet','A balance sheet balances because every event has a funding counterpart.',[
    'Assets are resources recognized under accounting rules. Liabilities are obligations. Equity is the residual accounting claim after liabilities; it includes contributed capital and accumulated earnings, along with other applicable equity accounts.',
    'The equation is an accounting identity, not evidence that the company is healthy or fairly valued. A business can balance perfectly while having poor-quality receivables, an obsolete factory, large near-term debts or negative equity.',
    'Distinguish a snapshot from a flow. Receivables of 40 are not revenue of 40 this year; they are amounts still outstanding at the reporting date. Debt of 100 is not necessarily 100 of new borrowing this year. Roll beginning balances forward using the relevant period movements.'
  ],'Borrow cash and then spend it on a factory upgrade.',[
    ['Opening position','Cash 30 and equipment 70 are funded by equity 100. Assets equal equity.'],
    ['Borrow 40','Cash rises to 70 and debt to 40. Assets are 140; debt plus equity is also 140. Profit does not change just because a loan was received.'],
    ['Buy equipment for 40','Cash falls back to 30 and equipment rises to 110. Total assets remain 140. The business changed its asset mix; it did not immediately lose 40 of profit.']
  ],'For each event, identify which asset, liability or equity account supplies the offsetting change.'],
  ['cash-flow-statement','Reconcile profit to operating cash before discussing free cash flow.',[
    'The indirect operating cash-flow section begins with an earnings measure and adjusts for noncash items and operating working-capital movements. It does not simply add every noncash-sounding balance-sheet item. Use changes associated with the period’s operating cash activity and check the reported statement.',
    'Investing cash flow often includes equipment purchases, acquisitions and security transactions. Financing cash flow often includes borrowing, debt repayment, share issuance, buybacks and dividends. Classification can depend on the reporting framework and the item; identify the convention in a real filing.',
    'Free cash flow is an analytical measure with multiple definitions. CFO minus capital expenditure is a common simple measure, but it is not automatically the unlevered cash flow used in a DCF. When starting from net income or CFO, financing and tax treatment need particular care.'
  ],'Reconcile an apparently strong earnings year.',[
    ['Operating bridge','Net income 50 + depreciation 10 − receivable increase 15 − inventory increase 5 + payable increase 8 = CFO 48.'],
    ['Cash movement','Capex of 30 gives investing flow −30. Borrowing 20 and repaying 5 gives financing flow +15. Cash changes by 48 − 30 + 15 = 33.'],
    ['Free cash flow','Simple CFO-minus-capex is 18, not the 33 increase in cash. The 15 of financing inflow is not internally generated free cash flow.']
  ],'A financing inflow improves liquidity without proving the operations generated more cash.'],
  ['three-statements-connect','A link is a reconciliation, not just an arrow between statements.',[
    'Net income usually increases retained earnings, while dividends reduce it. The complete equity roll-forward can also include share issuance, buybacks, other comprehensive income and adjustments. Do not force every change in equity through net income.',
    'The cash-flow statement’s ending cash must reconcile to the balance-sheet cash definition. Real statements can include restricted cash or other reconciliation lines; read the labels rather than assuming every subtotal has the same scope.',
    'An operating schedule often connects several lines simultaneously. A depreciation schedule drives net equipment and depreciation expense; the expense affects net income; the indirect cash flow reverses the noncash expense. The checks should work because of those links, not because a plug was inserted.'
  ],'Explain additional depreciation without confusing expense and cash.',[
    ['Income statement','Additional depreciation 10 reduces EBIT by 10. Assuming an immediate 25% cash-tax benefit and no timing difference, net income falls 7.5.'],
    ['Cash flow statement','Start with −7.5 of net-income change and add back 10 depreciation. CFO and cash rise 2.5 from the assumed tax saving.'],
    ['Balance sheet','Net equipment falls 10 and cash rises 2.5; net assets fall 7.5. Retained earnings fall 7.5. Both sides change equally. Without the assumed usable tax deduction, the cash effect differs.']
  ],'State the tax assumption before repeating the familiar depreciation interview answer.'],
  ['ebitda-ebit-net-income','Choose the earnings measure that matches the claim.',[
    'EBITDA excludes depreciation, amortization, interest and income taxes from earnings. EBIT includes depreciation and amortization but remains before financing costs and tax. Net income reflects interest and taxes as well as other included items.',
    'EBITDA can help compare operating earnings before differences in financing and some noncash charges, but it ignores the need to replace or expand operating assets. A manufacturer that continually buys machinery cannot distribute all EBITDA as cash.',
    'If two companies have identical EBITDA but different depreciation, capex, debt and taxes, their shareholder earnings and cash generation can differ substantially. For valuation multiples, match an enterprise-value numerator with a pre-financing operating measure rather than pairing enterprise value with net income.'
  ],'Compare two equally profitable-looking manufacturers.',[
    ['Same EBITDA','Both companies report EBITDA 60. Company A has D&A 10; company B has D&A 25. EBIT is 50 and 35 respectively.'],
    ['Financing matters','With interest of 5 for A and 15 for B, pre-tax income is 45 and 20. At 25% tax, net income is 33.75 and 15.'],
    ['Cash still needs analysis','Those calculations do not provide capex or working-capital needs. Neither EBITDA nor net income by itself answers how much cash can be paid out sustainably.']
  ],'EBITDA is an earnings measure; operating cash flow and unlevered free cash flow require additional adjustments.'],
  ['depreciation-amortization','Depreciation allocates cost; it does not reprice the asset.',[
    'Capitalizing an asset means recognizing its cost on the balance sheet rather than immediately recording the whole amount as expense. Depreciation or amortization then allocates the depreciable or amortizable amount over the applicable useful life.',
    'Net book value is historical cost less accumulated depreciation/amortization and applicable impairments, not necessarily the price the asset could fetch in a sale. A heavily depreciated machine can remain productive, and a high book value does not guarantee recoverable economic value.',
    'The cash-flow add-back is required because depreciation already reduced net income without being a current cash payment. It is not a second reimbursement of the purchase price. A forecast must separately model capital expenditure and any relevant tax deduction.'
  ],'Build a simple equipment roll-forward.',[
    ['Annual allocation','A 100 machine with a five-year life and zero salvage value has straight-line book depreciation of 20 per full year under these assumptions.'],
    ['Closing net equipment','Opening net equipment 150 + new capex 40 − depreciation 20 − net book value disposed 10 = closing net equipment 160.'],
    ['Explain a disposal','Removing a machine with book value 10 is not the same as receiving 10 of cash. Sale proceeds determine cash; the difference between proceeds and book value determines a gain or loss.']
  ],'Keep asset cost, accumulated depreciation, net book value and cash proceeds distinct.'],
  ['capex','Separate the investment decision from its accounting expense.',[
    'Capital expenditure purchases or improves a long-lived operating asset under the relevant capitalization rules. Ordinary maintenance can instead be expensed. The classification follows the nature of the spending and applicable rules, not whether management wants higher EBITDA.',
    'A capital purchase reduces cash and increases equipment or another asset initially. Future depreciation reduces earnings. In a DCF, capex is deducted because the business must actually fund its assets, even though much of that spending is not in current-period operating expense.',
    'Maintenance and growth capex are economic categories used in analysis; companies do not always disclose a clean split. A low-capex year can temporarily inflate free cash flow if required replacement spending has merely been delayed.'
  ],'Do not double count a cash equipment purchase.',[
    ['Purchase date','Northstar pays 60 cash for equipment. Cash falls 60 and equipment rises 60. Ignoring tax and other effects, total assets and equity do not change.'],
    ['First year of use','Assume a full-year depreciation charge of 10. EBIT falls 10, not 60. The cash-flow statement separately shows the 60 investing outflow and reverses the noncash depreciation in CFO.'],
    ['Forecast test','If equipment eventually wears out, setting capex permanently to zero while maintaining growing capacity needs an explanation. Historical underinvestment is not automatically a sustainable margin improvement.']
  ],'Capex buys capacity; depreciation allocates cost; the cash-flow model must account for both without deducting the same cash twice.'],
  ['working-capital','Operating growth can require cash before customers pay.',[
    'For a simple manufacturer, operating net working capital can be modeled as receivables + inventory − accounts payable. Real definitions may include additional operating accounts and usually exclude financing debt and excess cash. Always state the definition you use.',
    'An increase in receivables means more recognized sales remain uncollected. An increase in inventory means cash or supplier credit has been tied up in goods not yet expensed through sales. An increase in payables means suppliers funded more of the operating cycle.',
    'The cash-flow effect is the negative of the change in the defined operating NWC, holding other effects constant. This is a period movement, not the closing balance. Faster collections or inventory release can help cash temporarily, but neither can improve indefinitely without operating limits.'
  ],'Measure the investment required by a growth plan.',[
    ['Opening balances','Receivables 30 + inventory 20 − payables 15 = operating NWC 35.'],
    ['Closing balances','Receivables 40 + inventory 25 − payables 18 = operating NWC 47. The company invested 12 additional units in operating working capital.'],
    ['Cash-flow consequence','Deduct 12 in the simplified unlevered free-cash-flow calculation. A positive 47 NWC balance is not a 47 cash outflow this year; only the change is used.']
  ],'Write the NWC definition first, calculate both dates, then apply the cash-flow sign.'],
  ['deferred-revenue','A prepayment is funding accompanied by a performance obligation.',[
    'When a customer pays before the company earns the related revenue, cash increases and the company normally records a contract liability under the relevant revenue-recognition rules. In these examples we call it deferred revenue. It is not the same as a deferred tax liability.',
    'The liability declines as the promised service is delivered and revenue is recognized. That later revenue can improve profit without bringing in new cash at that moment. An increase in deferred revenue can therefore support operating cash flow, while a decline can offset earnings in the cash-flow reconciliation.',
    'Customer prepayments can be a valuable funding feature, but the company still has to spend money to provide the service. Do not treat the entire liability as free profit or automatically classify it as financial debt in every valuation bridge.'
  ],'An annual service contract spans several reporting periods.',[
    ['Upfront cash','A customer pays 120 for twelve equal months of service. Before service begins, cash and deferred revenue both rise by 120.'],
    ['Three months delivered','Recognize 30 revenue and reduce deferred revenue to 90, assuming equal recognition and no other changes. Cash does not increase again.'],
    ['Cash-flow intuition','In a no-expense, no-tax illustration, net income is 30 and the deferred-revenue increase from the opening zero balance is 90. CFO is 120, matching the initial receipt.']
  ],'Track cash collected, revenue earned and remaining service obligation separately.'],
  ['stock-based-compensation','A noncash expense can still transfer economic value.',[
    'Stock-based compensation pays employees using equity-related awards. Financial reporting can recognize compensation expense over service or vesting periods under the applicable rules. The timing and valuation of that expense need not match a cash payment or the number of shares issued during the same period.',
    'Adding SBC back in the indirect cash-flow statement addresses current cash mechanics, not whether employee compensation is free. Existing shareholders can bear dilution or the cost of cash repurchases used to offset dilution.',
    'A valuation must treat the cash-flow forecast, compensation assumptions and share count consistently. Adding back all SBC forever, assuming no replacement cash compensation and ignoring dilution can overstate shareholder value. A mechanical add-back is not a complete economic analysis.'
  ],'See the difference between cash generation and value per share.',[
    ['Cash-flow treatment','Assume a 10 SBC expense lowers pre-tax earnings. Ignoring taxes, it lowers net income 10 and is added back 10 in CFO, giving no immediate cash change from the expense alone.'],
    ['Dilution illustration','If equity value is 1,000, dividing by 100 shares gives 10 per share; dividing the same value by 110 shares gives 9.09. This simple illustration isolates the denominator effect.'],
    ['Repurchases are not costless','Using 100 cash to repurchase shares reduces cash available for other uses. It does not make the compensation’s economic cost disappear.']
  ],'Explain both the accounting add-back and the shareholder consequence; neither replaces the other.'],
  ['goodwill-intangibles','Purchase price allocation explains what the buyer paid for.',[
    'A buyer recognizes identifiable acquired assets and assumed liabilities under the applicable acquisition-accounting rules. Identifiable intangible assets can include customer relationships, technology or trademarks when recognition criteria are met. Goodwill is the residual after the relevant identifiable net assets are measured.',
    'Goodwill is not itself a cash balance, a market quotation or a guarantee that synergies will be achieved. It can reflect expected benefits that do not qualify for separate recognition, along with other elements of the acquisition accounting.',
    'Some identifiable intangibles are amortized over finite lives; other treatment depends on the asset and reporting framework. Impairment can reduce carrying value when the applicable test requires it. These later accounting charges do not reverse the original acquisition payment.'
  ],'A larger identifiable asset base can reduce goodwill, but taxes can offset part of that effect.',[
    ['Simple allocation','Assume equity purchase consideration 200 and identifiable net assets at fair value 140. Ignoring all other adjustments, goodwill is 60.'],
    ['Recognize more intangibles','If a previously unrecognized customer asset increases identifiable net assets by 20, goodwill would fall to 40 before deferred-tax effects.'],
    ['Add a hypothetical DTL','If that 20 uplift has no matching tax-basis step-up and creates a 5 DTL under the applicable rules, net identifiable assets rise only 15. Goodwill becomes 45, not 40. State the tax structure rather than assuming every deal has this effect.']
  ],'Goodwill is a residual calculation. Asset valuation, assumed liabilities and deferred taxes affect that residual.'],
  ['financial-ratios','A ratio is a question with a numerator and denominator.',[
    'Ratios make a scale-dependent number comparable, but they do not remove accounting differences, business mix or timing issues. A 20% margin can mean something different for a retailer and a software provider, and a year-end liquidity ratio can be influenced by seasonal collections.',
    'Match periods and definitions. A debt-to-EBITDA ratio uses a debt balance at a date divided by an earnings flow for a specified period. An LTM denominator and an NTM denominator answer different questions. Debt and net debt also give different results.',
    'Do not judge a company from one ratio without explaining its source. Faster asset turnover could reflect efficient operations or an aging asset base. A current ratio above one does not guarantee near-term cash because inventory and receivables may not be readily realizable.'
  ],'Two leverage ratios can be correct while answering different questions.',[
    ['Gross leverage','Debt 300 divided by LTM EBITDA 60 gives 5.0×.'],
    ['Net leverage','If 50 of cash is available and is treated as excess cash, net debt is 250 and net leverage is 250 / 60 = 4.17×.'],
    ['Forward comparison','With forecast EBITDA 75, gross forward leverage would be 4.0×. That is not a historical deleveraging fact: it relies on a forecast that may not occur.']
  ],'Name the definition, date, period, comparison and limitation before drawing a conclusion.'],
]
export const accountingDepth = Object.fromEntries(entries.map(([id, title, paragraphs, caseTitle, steps, takeaway]) => [id, [
  { type: 'teach', eyebrow: 'GO DEEPER', title, paragraphs, calloutTitle: 'Technical reasoning', callout: takeaway },
  { type: 'worked', eyebrow: 'APPLY THE LOGIC', title: caseTitle, scenario: 'Use these stated assumptions and explain every bridge. All figures are fictional; amounts are $ millions unless a different unit is stated.', workedSteps: steps.map(([label,text]) => ({label,text})), takeaway },
]]))
