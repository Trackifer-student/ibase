import { termsUpdated, termsSections, termsContact } from '../data/terms.js'

export default function TermsContent() {
  return <>
    <div className="terms-overview"><p className="legal-intro">The conditions for using IBase’s free lessons, practice tools and optional account features.</p><p>Effective and last updated <time dateTime="2026-12-01">{termsUpdated}</time></p><p className="terms-plain">In brief: study freely, check important information independently, respect other people’s rights and keep a backup of your work. The full terms below apply.</p></div>
    <div className="terms-layout">
      <nav className="terms-index" aria-label="Terms contents"><h2>On this page</h2><ol>{termsSections.map(section => <li key={section.id}><a href={`#terms-${section.id}`}>{section.title}</a></li>)}</ol><button type="button" onClick={() => window.print()}>Print or save a copy</button><a href="/privacy">Read the Privacy Policy</a></nav>
      <article className="legal-copy terms-document" aria-label="Full Terms and Conditions">{termsSections.map((section, index) => <section id={`terms-${section.id}`} key={section.id} tabIndex={-1}><h2><span>{index + 1}.</span> {section.title}</h2>{section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}{section.bullets && <ul>{section.bullets.map(item => <li key={item}>{item}</li>)}</ul>}{section.id === 'progress' && <p><a href="/privacy">Read the Privacy Policy</a> for details about browser storage, optional sync and AI requests.</p>}{section.id === 'contact' && <p><a href={termsContact} target="_blank" rel="noreferrer">Contact IBase through GitHub Issues <span aria-hidden="true">↗</span></a></p>}</section>)}</article>
    </div>
  </>
}
