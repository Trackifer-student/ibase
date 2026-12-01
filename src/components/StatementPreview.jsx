import { useState } from 'react'

const events = [
  { label: 'Sell on credit', description: 'Northstar delivers $40 of services. The customer will pay later. Ignore costs and taxes in this example.', revenue: 40, receivables: 40, cash: 0, profit: 40, explanation: 'Revenue and profit rise when the service is earned. Receivables rise because the customer still owes the money. Cash has not changed.' },
  { label: 'Collect payment', description: 'The same customer now pays the $40 invoice. The service was already recorded in the previous step.', revenue: 0, receivables: -40, cash: 40, profit: 0, explanation: 'Collection exchanges a receivable for cash. It does not create another sale or another $40 of profit.' },
  { label: 'Buy equipment', description: 'Northstar pays $30 cash for equipment that will be used over several years. Assume no depreciation yet.', revenue: 0, receivables: 0, cash: -30, profit: 0, explanation: 'Cash falls $30 and equipment rises $30. The purchase is an investing cash outflow; it is not an immediate $30 operating expense.' },
]
const amount = value => value === 0 ? '—' : `${value > 0 ? '+' : '−'}$${Math.abs(value)}`

export default function StatementPreview({ onLesson }) {
  const [selected, setSelected] = useState(0)
  const event = events[selected]
  return <section className="statement-preview" aria-label="Try a financial statement example">
    <div className="sample-heading"><span>A lesson in practice</span><span>Northstar · fictional company</span></div>
    <h2>Profit is not the same as cash.</h2>
    <p className="sample-intro">Follow one transaction through the statements.</p>
    <div className="sample-controls" role="group" aria-label="Choose a transaction">
      {events.map((item, index) => <button key={item.label} aria-pressed={selected === index} onClick={() => setSelected(index)}>{index + 1}. {item.label}</button>)}
    </div>
    <div className="sample-result" aria-live="polite" aria-atomic="true">
      <p className="sample-scenario">{event.description}</p>
      <table><caption>Change from this transaction only · $ illustrative</caption><thead><tr><th scope="col">Financial statement item</th><th scope="col">Change</th></tr></thead><tbody>
        <tr><th scope="row">Revenue</th><td>{amount(event.revenue)}</td></tr>
        <tr><th scope="row">Net income</th><td>{amount(event.profit)}</td></tr>
        <tr><th scope="row">Accounts receivable</th><td>{amount(event.receivables)}</td></tr>
        <tr><th scope="row">Cash</th><td>{amount(event.cash)}</td></tr>
        {selected === 2 && <tr><th scope="row">Equipment</th><td>+$30</td></tr>}
      </tbody></table>
      <p className="sample-explanation">{event.explanation}</p>
    </div>
    <a href="/lesson/cash-vs-accrual" onClick={event => { if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey && event.button === 0) { event.preventDefault(); onLesson() } }}>Study cash versus accrual <span aria-hidden="true">↗</span></a>
  </section>
}
