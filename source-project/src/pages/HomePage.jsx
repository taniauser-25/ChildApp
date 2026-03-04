import RouteButton from '../components/RouteButton'

export default function HomePage() {
  return (
    <>
      <section className="card hero-card">
        <div>
          <h1>Child-safe conversation prototype with multi-page navigation</h1>
          <p>
            This version is set up for GitHub Pages and includes real route-based navigation.
            Children can move through the app using buttons, and you can later replace the local
            reply logic with a real LLM and real parent alerts.
          </p>
          <div className="button-row home-actions">
            <RouteButton to="/demo">Open live demo</RouteButton>
            <RouteButton to="/how-it-works" variant="secondary">
              See the flow
            </RouteButton>
            <RouteButton to="/deploy" variant="secondary">
              Deploy steps
            </RouteButton>
          </div>
        </div>
        <div className="note-box">
          <strong>What changed for GitHub Pages</strong>
          <span>HashRouter keeps page-to-page navigation working on static hosting.</span>
          <span>Buttons now move between dedicated screens inside the app.</span>
          <span>The repo includes a GitHub Actions workflow to build and publish Pages.</span>
        </div>
      </section>

      <section className="overview-grid">
        <article className="card feature-card">
          <h2>Live Demo</h2>
          <p>Test the full child question flow, keyword extraction, and parent popup behavior.</p>
          <RouteButton to="/demo" variant="secondary">
            Go to demo
          </RouteButton>
        </article>

        <article className="card feature-card">
          <h2>How It Works</h2>
          <p>See the exact safe / sensitive decision flow and what logic to customize first.</p>
          <RouteButton to="/how-it-works" variant="secondary">
            Open guide
          </RouteButton>
        </article>

        <article className="card feature-card">
          <h2>Deploy</h2>
          <p>Follow the GitHub Pages steps after uploading the project to your repository.</p>
          <RouteButton to="/deploy" variant="secondary">
            Open deploy page
          </RouteButton>
        </article>
      </section>
    </>
  )
}
