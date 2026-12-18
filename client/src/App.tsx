import { useState, type FormEvent } from 'react'
import './App.css'
import Login from './components/Login'
import { generateForm } from './services/ai'

type FormFieldType =
  | 'text'
  | 'textarea'
  | 'number'
  | 'email'
  | 'date'
  | 'select'
  | 'radio'
  | 'checkbox'
  | 'file'

interface FormField {
  name: string
  label: string
  type: FormFieldType
  required: boolean
  placeholder?: string
  options?: string[]
  defaultValue?: string | number | boolean
}

interface GeneratedForm {
  title: string
  description?: string
  category: string
  fields: FormField[]
}

type FormValue = string | number | boolean | string[] | File | null

const navigation = [
  { icon: 'âŒ‚', label: 'Overview' },
  { icon: 'â–¤', label: 'My Forms' },
  { icon: 'â—·', label: 'Submissions' },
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

  const [generatedForm, setGeneratedForm] =
    useState<GeneratedForm | null>(null)

  const [formValues, setFormValues] =
    useState<Record<string, FormValue>>({})

  const [apiError, setApiError] = useState('')

  if (!isAuthenticated) {
    return <Login onLogin={() => setIsAuthenticated(true)} />
  }

  // Generate Form
  const handleGenerate = async () => {
    if (!description.trim()) return

    setGenerating(true)
    setApiError('')
    setGeneratedForm(null)
    setFormValues({})

    try {
      const response = await generateForm(description)

      const form = response.data as GeneratedForm

      setGeneratedForm(form)

      const initialValues: Record<string, FormValue> = {}

      form.fields.forEach((field) => {
        if (field.defaultValue !== undefined) {
          initialValues[field.name] = field.defaultValue
        }
      })

      setFormValues(initialValues)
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

  // Update Field Values
  const updateFieldValue = (
    name: string,
    value: FormValue
  ) => {
    setFormValues((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  // Validate Form Preview
  const handlePreviewSubmit = (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault()

    alert('Form preview completed successfully!')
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
            <div className="plan-decoration">âœ¦</div>
          </div>

          <div className="profile">
            <div className="avatar">G</div>

            <div>
              <strong>Workspace Owner</strong>
              <span>Free Plan</span>
            </div>

            <span className="profile-menu">Â·Â·Â·</span>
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
              Help â†—
            </button>

          </div>
        </header>

        <section className="dashboard">

          {/* Welcome Section */}
          <div className="welcome-row">

            <div>
              <div className="eyebrow">
                <span className="eyebrow-star">âœ¦</span>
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
              <div className="date-symbol">âœ¦</div>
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

              <div className="generator-icon">âœ¦</div>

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

                <span>â†—</span>
              </button>

            </div>

          </div>

          {/* API Error */}
          {apiError && (
            <p className="login-error">{apiError}</p>
          )}

          {/* Generated Form */}
          {generatedForm && (
            <div className="generator-card">

              <div className="generator-top">

                <div className="generator-icon">âœ“</div>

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
                <strong>Category:</strong>{' '}
                {generatedForm.category}
              </p>

              <p>
                <strong>Total fields:</strong>{' '}
                {generatedForm.fields.length}
              </p>

              {/* Dynamic Form Preview */}
              <form
                className="dynamic-form"
                onSubmit={handlePreviewSubmit}
              >

                <div className="dynamic-fields">

                  {generatedForm.fields.map((field) => (
                    <div
                      className="dynamic-field"
                      key={field.name}
                    >

                      <label htmlFor={field.name}>
                        {field.label}
                        {field.required && <span> *</span>}
                      </label>

                      {/* Textarea */}
                      {field.type === 'textarea' && (
                        <textarea
                          id={field.name}
                          placeholder={field.placeholder}
                          required={field.required}
                          value={String(
                            formValues[field.name] ?? ''
                          )}
                          onChange={(event) =>
                            updateFieldValue(
                              field.name,
                              event.target.value
                            )
                          }
                        />
                      )}

                      {/* Text, Number, Email, Date */}
                      {(field.type === 'text' ||
                        field.type === 'number' ||
                        field.type === 'email' ||
                        field.type === 'date') && (
                        <input
                          id={field.name}
                          type={field.type}
                          placeholder={field.placeholder}
                          required={field.required}
                          value={String(
                            formValues[field.name] ?? ''
                          )}
                          onChange={(event) =>
                            updateFieldValue(
                              field.name,
                              event.target.value
                            )
                          }
                        />
                      )}

                      {/* Select */}
                      {field.type === 'select' && (
                        <select
                          id={field.name}
                          required={field.required}
                          value={String(
                            formValues[field.name] ?? ''
                          )}
                          onChange={(event) =>
                            updateFieldValue(
                              field.name,
                              event.target.value
                            )
                          }
                        >
                          <option value="">
                            Select an option
                          </option>

                          {field.options?.map((option) => (
                            <option
                              key={option}
                              value={option}
                            >
                              {option}
                            </option>
                          ))}
                        </select>
                      )}

                      {/* Radio */}
                      {field.type === 'radio' &&
                        field.options?.map((option) => (
                          <label
                            className="choice-option"
                            key={option}
                          >
                            <input
                              type="radio"
                              name={field.name}
                              value={option}
                              required={field.required}
                              checked={
                                formValues[field.name] === option
                              }
                              onChange={() =>
                                updateFieldValue(
                                  field.name,
                                  option
                                )
                              }
                            />
                            {option}
                          </label>
                        ))}

                      {/* Checkbox */}
                      {field.type === 'checkbox' && (
                        field.options?.length ? (
                          field.options.map((option) => {
                            const currentValue =
                              formValues[field.name]

                            const selectedOptions =
                              Array.isArray(currentValue)
                                ? currentValue
                                : []

                            return (
                              <label
                                className="choice-option"
                                key={option}
                              >
                                <input
                                  type="checkbox"
                                  checked={selectedOptions.includes(
                                    option
                                  )}
                                  onChange={(event) =>
                                    updateFieldValue(
                                      field.name,
                                      event.target.checked
                                        ? [
                                            ...selectedOptions,
                                            option,
                                          ]
                                        : selectedOptions.filter(
                                            (item) => item !== option
                                          )
                                    )
                                  }
                                />
                                {option}
                              </label>
                            )
                          })
                        ) : (
                          <label className="choice-option">
                            <input
                              type="checkbox"
                              required={field.required}
                              checked={
                                formValues[field.name] === true
                              }
                              onChange={(event) =>
                                updateFieldValue(
                                  field.name,
                                  event.target.checked
                                )
                              }
                            />
                            {field.placeholder || field.label}
                          </label>
                        )
                      )}

                      {/* File */}
                      {field.type === 'file' && (
                        <input
                          id={field.name}
                          type="file"
                          required={field.required}
                          onChange={(event) =>
                            updateFieldValue(
                              field.name,
                              event.target.files?.[0] ?? null
                            )
                          }
                        />
                      )}

                    </div>
                  ))}

                </div>

                <button
                  type="submit"
                  className="generate-button"
                >
                  Validate form
                </button>

              </form>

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
                  <span>â†—</span>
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
              <span className="stat-icon purple">â–¤</span>
              <span className="stat-label">TOTAL FORMS</span>
              <strong>â€”</strong>
              <span className="stat-note">
                Your created forms
              </span>
            </div>

            <div className="stat-card">
              <span className="stat-icon green">â†—</span>
              <span className="stat-label">SUBMISSIONS</span>
              <strong>â€”</strong>
              <span className="stat-note">
                Incoming responses
              </span>
            </div>

            <div className="stat-card">
              <span className="stat-icon orange">âœ¦</span>
              <span className="stat-label">AI GENERATIONS</span>
              <strong>â€”</strong>
              <span className="stat-note">
                Forms generated
              </span>
            </div>

          </div>

          {/* Footer */}
          <footer className="dashboard-footer">
            <span>FORMA.AI Â© 2026</span>
            <span>Designed for better workflows. âœ¦</span>
          </footer>

        </section>
      </main>
    </div>
  )
}

export default App