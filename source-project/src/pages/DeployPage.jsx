import RouteButton from '../components/RouteButton'

const deploySteps = [
  'Create a new GitHub repository and upload this entire project.',
  'Push the repo to the main branch.',
  'Open your GitHub repository settings.',
  'Go to Pages in the left sidebar.',
  'Set the source to GitHub Actions.',
  'The included workflow will build and publish the site automatically.',
  'After the workflow finishes, open the Pages URL from the GitHub Pages section.',
]

export default function DeployPage() {
  return (
    <>
      <section className="card info-section">
        <div className="section-header-row">
          <h1 className="page-title">Deploy to GitHub Pages</h1>
          <div className="button-row compact-row">
            <RouteButton to="/demo">Back to demo</RouteButton>
            <RouteButton to="/" variant="secondary">
              Home
            </RouteButton>
          </div>
        </div>

        <div className="deploy-list">
          {deploySteps.map((step, index) => (
            <div className="deploy-step" key={step}>
              <span className="flow-index">{index + 1}</span>
              <p>{step}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="card info-section">
        <h2 className="section-title">Why this version works on Pages</h2>
        <div className="rule-grid">
          <article className="rule-card">
            <h3>Hash-based routes</h3>
            <p>
              Navigation uses URLs like <code>#/demo</code>, so GitHub Pages can serve the app from a
              static site without breaking route refreshes.
            </p>
          </article>
          <article className="rule-card">
            <h3>Relative asset paths</h3>
            <p>
              The Vite config uses a relative base path, so the built files can work without knowing
              your repository name in advance.
            </p>
          </article>
          <article className="rule-card">
            <h3>Included workflow</h3>
            <p>
              The repo contains a GitHub Actions workflow that installs dependencies, builds the app,
              and publishes the generated static files.
            </p>
          </article>
        </div>
      </section>
    </>
  )
}
