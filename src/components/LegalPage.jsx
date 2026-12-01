import TermsContent from './TermsContent'
import PrivacyContent from './PrivacyContent'

function LegalPage({ type, onBack }) {
  const privacy = type === 'privacy'
  return (
    <section className="legal-page terms-page">
      <button className="back-button" onClick={onBack}>← Back to IBase</button>
      <p className="eyebrow">{privacy ? 'PRIVACY' : 'TERMS'}</p>
      <h1>{privacy ? 'Privacy Policy' : 'Terms and Conditions'}</h1>
      {privacy ? <PrivacyContent /> : <TermsContent />}
    </section>
  )
}

export default LegalPage
