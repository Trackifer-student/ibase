import { privacyUpdated, privacySections, privacyContact } from '../data/privacy.js'

export default function PrivacyContent() {
  return <>
    <div className="terms-overview"><p className="legal-intro">What stays on your device, what optional features send and how to manage your information.</p><p>Effective and last updated <time dateTime="2026-12-02">{privacyUpdated}</time></p><p className="terms-plain">Study without an account. Cloud sync and the lesson assistant are optional. Saved notes are not automatically sent to the assistant; synced notes can be stored with your account.</p></div>
    <div className="terms-layout">
      <nav className="terms-index" aria-label="Privacy contents"><h2>On this page</h2><ol>{privacySections.map(section => <li key={section.id}><a href={`#privacy-${section.id}`}>{section.title}</a></li>)}</ol><button type="button" onClick={() => window.print()}>Print or save a copy</button><a href="/terms">Read the Terms and Conditions</a></nav>
      <article className="legal-copy terms-document" aria-label="Full Privacy Policy">{privacySections.map((section, index) => <section id={`privacy-${section.id}`} key={section.id} tabIndex={-1}><h2><span>{index + 1}.</span> {section.title}</h2>{section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}{section.bullets && <ul>{section.bullets.map(item => <li key={item}>{item}</li>)}</ul>}{section.links && <ul className="policy-provider-links" aria-label="Provider information">{section.links.map(link => <li key={link.url}><a href={link.url} target="_blank" rel="noreferrer">{link.label} <span aria-hidden="true">↗</span></a></li>)}</ul>}{section.id === 'contact' && <><p><a href={privacyContact} target="_blank" rel="noreferrer">Contact IBase through GitHub Issues <span aria-hidden="true">↗</span></a></p><p><a href="/terms">Read the Terms and Conditions</a></p></>}</section>)}</article>
    </div>
  </>
}
