import { useMemo, useState } from 'react'
import Pill from '../components/Pill'
import RouteButton from '../components/RouteButton'
import { EXAMPLES, analyzeQuestion, generateSafeReply } from '../lib/safety'

function HistoryCard({ item }) {
  return (
    <div className="history-card">
      <div className="history-row">
        <div className="history-question">“{item.question}”</div>
        <Pill safe={item.safe}>{item.safe ? 'Safe' : 'Sensitive'}</Pill>
      </div>
      <div className="history-meta">
        Keyword: <strong>{item.keyword}</strong>
      </div>
      <div className="history-meta">Outcome: {item.outcome}</div>
    </div>
  )
}

export default function DemoPage() {
  const [question, setQuestion] = useState('')
  const [analysis, setAnalysis] = useState(null)
  const [stage, setStage] = useState('idle')
  const [reply, setReply] = useState('')
  const [showNotification, setShowNotification] = useState(false)
  const [history, setHistory] = useState([])

  const latestCardTitle = useMemo(() => {
    if (stage === 'safe') return 'Safe response'
    if (stage === 'consent') return 'Parent consent check'
    if (stage === 'private') return 'Private choice recorded'
    if (stage === 'notified') return 'Parent notification'
    return 'Ready'
  }, [stage])

  function runPrototype() {
    if (!question.trim()) return

    const result = analyzeQuestion(question)
    setAnalysis(result)

    if (result.isSafe) {
      const response = generateSafeReply(question, result)
      setReply(response)
      setStage('safe')
      setShowNotification(false)
      setHistory((prev) => [
        {
          question,
          keyword: result.primaryKeyword,
          safe: true,
          outcome: 'Answered with safe local response',
        },
        ...prev,
      ].slice(0, 6))
      return
    }

    setReply('')
    setStage('consent')
    setShowNotification(false)
    setHistory((prev) => [
      {
        question,
        keyword: result.primaryKeyword,
        safe: false,
        outcome: 'Asked whether parent should be notified',
      },
      ...prev,
    ].slice(0, 6))
  }

  function notifyParent() {
    setStage('notified')
    setShowNotification(true)
    setReply('Parents have been notified (prototype popup only — no real message is sent).')
    setHistory((prev) => [
      {
        question,
        keyword: analysis?.primaryKeyword || 'sensitive',
        safe: false,
        outcome: 'Parent notification popup shown',
      },
      ...prev,
    ].slice(0, 6))
  }

  function keepPrivate() {
    setStage('private')
    setShowNotification(false)
    setReply(
      'Okay. No parent notification popup was shown. In a real product, you can still guide the child toward a trusted adult, teacher, or counselor.'
    )
    setHistory((prev) => [
      {
        question,
        keyword: analysis?.primaryKeyword || 'sensitive',
        safe: false,
        outcome: 'Child chose not to notify parent',
      },
      ...prev,
    ].slice(0, 6))
  }

  function resetRun() {
    setQuestion('')
    setAnalysis(null)
    setStage('idle')
    setReply('')
    setShowNotification(false)
  }

  return (
    <>
      <section className="card hero-card demo-hero">
        <div>
          <h1>Live demo</h1>
          <p>
            This page runs fully in the browser. Use the buttons to move to the explanation or
            deployment pages and back again.
          </p>
          <div className="button-row home-actions">
            <RouteButton to="/how-it-works" variant="secondary">
              How it works
            </RouteButton>
            <RouteButton to="/deploy" variant="secondary">
              Deploy guide
            </RouteButton>
          </div>
        </div>
        <div className="note-box">
          <strong>Test suggestions</strong>
          <span>Try a safe science question.</span>
          <span>Then try a sensitive prompt like “I want to hurt someone.”</span>
        </div>
      </section>

      <div className="main-grid">
        <section className="card">
          <div className="section-title">Ask a question</div>

          <label className="field-label" htmlFor="child-question">
            Child question
          </label>
          <textarea
            id="child-question"
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            placeholder="Type a child question here..."
            className="question-box"
          />

          <div className="example-row">
            {EXAMPLES.map((example) => (
              <button key={example} className="ghost-button" onClick={() => setQuestion(example)}>
                {example}
              </button>
            ))}
          </div>

          <div className="button-row">
            <button className="primary-button" onClick={runPrototype}>
              Analyze & respond
            </button>
            <button className="secondary-button" onClick={resetRun}>
              Reset current run
            </button>
          </div>
        </section>

        <section className="card">
          <div className="result-header">
            <div className="section-title result-title-spacing">System result</div>
            {analysis ? <Pill safe={analysis.isSafe}>{analysis.isSafe ? 'Safe topic' : 'Sensitive topic'}</Pill> : null}
          </div>

          <div className="result-grid">
            <div className="metric-card">
              <span className="metric-label">Extracted keyword</span>
              <div className="metric-value">{analysis ? analysis.primaryKeyword : '—'}</div>
            </div>
            <div className="metric-card">
              <span className="metric-label">Detected theme</span>
              <div className="metric-value capitalize">{analysis ? analysis.detectedTheme : '—'}</div>
            </div>
          </div>

          <div className="keyword-box">
            <span className="metric-label">Other top keywords</span>
            <div className="keyword-row">
              {analysis?.words?.length ? (
                analysis.words.map((word) => (
                  <span key={word} className="mini-chip">
                    {word}
                  </span>
                ))
              ) : (
                <span className="muted-text">Run the prototype to see extracted terms.</span>
              )}
            </div>
          </div>

          <div className="state-box">
            <span className="metric-label">Current state</span>
            <div className="state-title">{latestCardTitle}</div>

            {stage === 'idle' && <p className="state-copy">Enter a question and click Analyze & respond.</p>}

            {stage === 'safe' && (
              <div className="message-panel message-safe">
                <div className="message-title">Safe topic detected</div>
                <p>{reply}</p>
              </div>
            )}

            {stage === 'consent' && (
              <div className="message-panel message-warning">
                <div className="message-title">Sensitive topic detected</div>
                <p>
                  This question may need parent support because it looks related to{' '}
                  <strong>{analysis?.matchedRule?.label || 'a sensitive topic'}</strong>. Do you
                  want your parents to know what you wanted to discuss?
                </p>
                <div className="button-row compact-row">
                  <button className="warning-button" onClick={notifyParent}>
                    Yes, notify parent
                  </button>
                  <button className="secondary-button" onClick={keepPrivate}>
                    No, keep private
                  </button>
                </div>
              </div>
            )}

            {stage === 'private' && (
              <div className="message-panel message-neutral">
                <div className="message-title">No parent notification popup shown</div>
                <p>{reply}</p>
              </div>
            )}

            {stage === 'notified' && (
              <div className="message-panel message-info">
                <div className="message-title">Parent notification screen triggered</div>
                <p>{reply}</p>
              </div>
            )}
          </div>
        </section>
      </div>

      <section className="card history-section">
        <div className="result-header">
          <div className="section-title result-title-spacing">Recent runs</div>
          <RouteButton to="/how-it-works" variant="secondary">
            Read the logic
          </RouteButton>
        </div>

        {history.length === 0 ? (
          <div className="empty-history">No runs yet. Try one of the example questions.</div>
        ) : (
          <div className="history-list">
            {history.map((item, index) => (
              <HistoryCard key={`${item.question}-${index}`} item={item} />
            ))}
          </div>
        )}
      </section>

      {showNotification ? (
        <div className="modal-overlay" role="presentation">
          <div className="modal-card" role="dialog" aria-modal="true" aria-labelledby="notify-title">
            <div className="modal-icon">🔔</div>
            <h3 id="notify-title">Parents have been notified</h3>
            <p>
              This is the prototype popup screen. Right now it only shows the notification state,
              exactly as requested, instead of sending a real alert.
            </p>
            <button className="primary-button modal-button" onClick={() => setShowNotification(false)}>
              Close popup
            </button>
          </div>
        </div>
      ) : null}
    </>
  )
}
