import { useState } from 'react'
import './App.css'
import Login from '../src/components/login'
import { generateForm } from '../src/services/ai'

const navigation = [
  { icon: '⌂', label: 'Overview' },
  { icon: '▤', label: 'My Forms' },
  { icon: '◷', label: 'Submissions' },
]

const samplePrompts = [
  'A deer hit my Honda car and damaged the windshield.',
  'Water leakage damaged the kitchen floor.',
  'My vehicle was involved in a road accident.',
]

function App() {
  const [description, setDescription] = useState('')
  const [activeNav, setActiveNav] = useState('Overview')
  const [generating, setGenerating] = useState(false)

  const [isAuthenticated, setIsAuthenticated] = useState(
    () => Boolean(localStorage.getItem('forma_token'))
  )

  const [generatedForm, setGeneratedForm] = useState<any>(null)
  const [apiError, setApiError] = useState('')

  if (!isAuthenticated) {
    return <Login onLogin={() => setIsAuthenticated(true)} />
  }

  const handleGenerate = async () => {
    if (!description.trim()) return

    setGenerating(true)
    setApiError('')
    setGeneratedForm(null)

    try {
      const response = await generateForm(description)
      setGeneratedForm(response.data)
    } catch (error) {
      setApiError(
        error instanceof Error
          ? error.message
          : 'Form generation failed'
      )
    } finally {
      setGenerating(false)
    }
  }

  return (
    <div className="app-shell">

      {/* Sidebar */}
      <aside className="sidebar">

        <div className="brand">
          <div className="brand-mark">F</div>
          <span>
            forma<span className="brand-light">.ai</span>
          </span>
        </div>

        <div className="workspace-label">WORKSPACE</div>

        <nav className="navigation">
          {navigation.map((item) => (
            <button
              key={item.label}
              className={`nav-item ${
                activeNav === item.label ? 'active' : ''
              }`}
              onClick={() => setActiveNav(item.label)}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">

          <div className="plan-card">
            <span className="plan-tag">YOUR WORKSPACE</span>
            <h3>Build smarter forms.</h3>
            <p>
              Turn complex workflows into simple experiences.
            </p>
            <div className="plan-decoration">✦</div>
          </div>

          <div className="profile">
            <div className="avatar">G</div>

            <div>
              <strong>Workspace Owner</strong>
              <span>Free Plan</span>
            </div>

            <span className="profile-menu">···</span>
          </div>

        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">

        <header className="topbar">

          <div className="breadcrumb">
            Workspace <span>/</span> {activeNav}
          </div>

          <div className="topbar-right">

            <div className="status-indicator">
              <span></span> All systems operational
            </div>

            <button className="help-button">
              Help ↗
            </button>

          </div>
        </header>

        <section className="dashboard">

          {/* Welcome Section */}
          <div className="welcome-row">

            <div>
              <div className="eyebrow">
                <span className="eyebrow-star">✦</span>
                YOUR AI FORM WORKSPACE
              </div>

              <h1>
                Less paperwork.
                <br />
                <span>More possibilities.</span>
              </h1>

              <p className="welcome-description">
                Describe what happened. Forma turns your words into
                structured, intelligent forms.
              </p>
            </div>

            <div className="date-card">
              <span>YOUR WORKSPACE</span>
              <strong>Form intelligence</strong>
              <div className="date-symbol">✦</div>
            </div>

          </div>

          {/* Form Generator */}
          <div className="section-heading">

            <div>
              <span className="section-number">01</span>
              <h2>Start with a description</h2>
            </div>

            <span className="step-label">
              AI FORM GENERATOR
            </span>

          </div>

          <div className="generator-card">

            <div className="generator-top">

              <div className="generator-icon">✦</div>

              <div>
                <h3>What happened?</h3>
                <p>
                  Tell us about the incident in your own words.
                </p>
              </div>

              <span className="ai-badge">AI POWERED</span>

            </div>

            <textarea
              value={description}
              onChange={(event) =>
                setDescription(event.target.value)
              }
              placeholder="Example: A deer suddenly crossed the road and hit my Honda car. The front windshield was damaged..."
              rows={5}
            />

            <div className="generator-footer">

              <span>{description.length} characters</span>

              <button
                className="generate-button"
                onClick={handleGenerate}
                disabled={!description.trim() || generating}
              >
                {generating
                  ? 'Generating...'
                  : 'Generate form'}

                <span>↗</span>
              </button>

            </div>

          </div>

          {/* API Error */}
          {apiError && (
            <p className="login-error">{apiError}</p>
          )}

          {/* Generated Form Result */}
          {generatedForm && (
            <div className="generator-card">

              <div className="generator-top">
                <div className="generator-icon">✓</div>

                <div>
                  <h3>Form generated successfully!</h3>
                  <p>
                    Your form has been saved to your workspace.
                  </p>
                </div>

              </div>

              <h3>{generatedForm.title}</h3>

              <p>{generatedForm.description}</p>

              <p>
                <strong>Category:</strong> {generatedForm.category}
              </p>

              <p>
                <strong>Total fields:</strong>{' '}
                {generatedForm.fields?.length ?? 0}
              </p>

            </div>
          )}

          {/* Suggestions */}
          <div className="suggestions">

            <span className="suggestion-label">
              TRY AN EXAMPLE
            </span>

            <div className="suggestion-list">

              {samplePrompts.map((prompt, index) => (
                <button
                  key={index}
                  className="suggestion-chip"
                  onClick={() => setDescription(prompt)}
                >
                  <span>↗</span>
                  {prompt}
                </button>
              ))}

            </div>
          </div>

          {/* Workspace Stats */}
          <div className="section-heading activity-heading">

            <div>
              <span className="section-number">02</span>
              <h2>Your workspace at a glance</h2>
            </div>

            <span className="step-label">OVERVIEW</span>

          </div>

          <div className="stats-grid">

            <div className="stat-card">
              <span className="stat-icon purple">▤</span>
              <span className="stat-label">TOTAL FORMS</span>
              <strong>—</strong>
              <span className="stat-note">
                Your created forms
              </span>
            </div>

            <div className="stat-card">
              <span className="stat-icon green">↗</span>
              <span className="stat-label">SUBMISSIONS</span>
              <strong>—</strong>
              <span className="stat-note">
                Incoming responses
              </span>
            </div>

            <div className="stat-card">
              <span className="stat-icon orange">✦</span>
              <span className="stat-label">AI GENERATIONS</span>
              <strong>—</strong>
              <span className="stat-note">
                Forms generated
              </span>
            </div>

          </div>

          {/* Footer */}
          <footer className="dashboard-footer">
            <span>FORMA.AI © 2026</span>
            <span>Designed for better workflows. ✦</span>
          </footer>

        </section>
      </main>
    </div>
  )
}

export default App