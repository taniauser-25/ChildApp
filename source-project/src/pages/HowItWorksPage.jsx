import RouteButton from '../components/RouteButton'
import { SENSITIVE_RULES } from '../lib/safety'

const flowSteps = [
  'Child enters a question.',
  'The app normalizes the text and extracts keywords.',
  'The text is checked against the sensitive-topic rules.',
  'Safe topics return a local child-friendly reply.',
  'Sensitive topics ask if the child wants a parent notified.',
  'If yes, the app shows the parent-notified popup screen.',
]

export default function HowItWorksPage() {
  return (
    <>
      <section className="card info-section">
        <div className="section-header-row">
          <h1 className="page-title">How the prototype works</h1>
          <div className="button-row compact-row">
            <RouteButton to="/demo">Try the demo</RouteButton>
            <RouteButton to="/deploy" variant="secondary">
              Deployment page
            </RouteButton>
          </div>
        </div>

        <div className="flow-grid">
          {flowSteps.map((step, index) => (
            <div className="flow-card" key={step}>
              <span className="flow-index">{index + 1}</span>
              <p>{step}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="card info-section">
        <h2 className="section-title">Current sensitive-topic categories</h2>
        <div className="rule-grid">
          {SENSITIVE_RULES.map((rule) => (
            <article className="rule-card" key={rule.category}>
              <h3>{rule.label}</h3>
              <div className="keyword-row">
                {rule.terms.map((term) => (
                  <span key={term} className="mini-chip">
                    {term}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
