import { useState } from 'react'

const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions'

const CUISINE_OPTIONS = [
  'Indian', 'Continental', 'Chinese', 'Mediterranean',
  'Mexican', 'Italian', 'Pan-Asian', 'Multi-Cuisine'
]

const EVENT_TYPES = [
  'Corporate Conference', 'Wedding Reception', 'Birthday Party',
  'Product Launch', 'Award Ceremony', 'Team Outing',
  'Workshop / Seminar', 'Festive Celebration', 'Private Dinner'
]

const MEAL_TYPES = [
  'Breakfast', 'Lunch', 'Dinner', 'Hi-Tea',
  'Cocktail Reception', 'Full Day (All Meals)', 'Brunch'
]

export default function App() {
  const [apiKey, setApiKey] = useState('')
  const [form, setForm] = useState({
    eventType: '',
    guestCount: '',
    date: '',
    cuisine: '',
    mealType: '',
    budget: '',
    dietary: '',
    specialRequests: '',
    venue: '',
    contactName: '',
  })
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const buildPrompt = () => {
    return `You are an expert AI Catering Order Manager for a premium catering company. Based on the event details below, generate a comprehensive, professional catering order plan.

EVENT DETAILS:
- Event Type: ${form.eventType}
- Guest Count: ${form.guestCount} guests
- Event Date: ${form.date}
- Cuisine Preference: ${form.cuisine}
- Meal Type: ${form.mealType}
- Budget per Head: ₹${form.budget}
- Dietary Requirements: ${form.dietary || 'None specified'}
- Special Requests: ${form.specialRequests || 'None'}
- Venue: ${form.venue || 'To be confirmed'}
- Contact Person: ${form.contactName || 'Not specified'}

Please generate a detailed catering order plan that includes:

## 📋 ORDER SUMMARY
Provide a quick summary of the order.

## 🍽️ RECOMMENDED MENU
List a complete menu with starters, mains, accompaniments, desserts, and beverages suitable for the cuisine type and event. Organize clearly.

## 🧑‍🍳 STAFFING REQUIREMENTS
Estimate the number of chefs, servers, and support staff needed.

## 🛒 KEY INGREDIENTS & PROCUREMENT
List major ingredients to procure and estimated quantities.

## ⏱️ PREPARATION TIMELINE
Provide a preparation schedule (D-3, D-2, D-1, Day of Event).

## 💰 COST BREAKDOWN
Provide a cost breakdown per category with totals based on the budget.

## ✅ SPECIAL NOTES & RECOMMENDATIONS
Any specific notes regarding dietary needs, logistics, or setup.

## 📦 EQUIPMENT CHECKLIST
List key equipment/rentals needed.

Be specific, professional, and format the output clearly. Use ₹ for currency. Tailor everything to Indian catering standards.`
  }

  const handleSubmit = async () => {
    if (!apiKey) return setError('Please enter your Groq API key.')
    if (!form.eventType || !form.guestCount || !form.cuisine || !form.mealType || !form.budget) {
      return setError('Please fill in all required fields.')
    }
    setError('')
    setLoading(true)
    setResult(null)

    try {
      const response = await fetch(GROQ_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: 'llama3-70b-8192',
          messages: [
            {
              role: 'system',
              content: 'You are an expert AI catering operations manager. You create detailed, professional catering order plans for events. Always be specific, practical, and format your responses with clear sections.'
            },
            {
              role: 'user',
              content: buildPrompt()
            }
          ],
          temperature: 0.7,
          max_tokens: 2048,
        })
      })

      if (!response.ok) {
        const err = await response.json()
        throw new Error(err.error?.message || 'Groq API error')
      }

      const data = await response.json()
      setResult(data.choices[0].message.content)
    } catch (err) {
      setError(`Error: ${err.message}`)
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    setResult(null)
    setError('')
    setForm({
      eventType: '', guestCount: '', date: '', cuisine: '',
      mealType: '', budget: '', dietary: '', specialRequests: '',
      venue: '', contactName: '',
    })
  }

  return (
    <div className="app">
      {/* Header */}
      <div className="header">
        <div className="badge">iNextLabs × Code Without Barriers</div>
        <h1>Catering <span>Order</span> Agent</h1>
        <p>AI-powered smart order planning for seamless catering operations</p>
        <div className="divider">
          <div className="divider-line" />
          <div className="divider-dot" />
          <div className="divider-line" />
        </div>
      </div>

      {!result ? (
        <>
          {/* API Key */}
          <div className="card">
            <div className="card-title"><span className="icon">🔑</span> API Configuration</div>
            <div className="api-section">
              <p>This agent uses <strong>Groq AI</strong> (free tier). Get your free API key at{' '}
                <a href="https://console.groq.com" target="_blank" rel="noreferrer">console.groq.com</a>
              </p>
            </div>
            <div className="form-group">
              <label>Groq API Key *</label>
              <input
                type="password"
                placeholder="gsk_xxxxxxxxxxxxxxxxxxxx"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
              />
            </div>
          </div>

          {/* Order Form */}
          <div className="card">
            <div className="card-title"><span className="icon">🍽️</span> Event & Order Details</div>
            <div className="form-grid">
              <div className="form-group">
                <label>Event Type *</label>
                <select name="eventType" value={form.eventType} onChange={handleChange}>
                  <option value="">Select event type</option>
                  {EVENT_TYPES.map(e => <option key={e} value={e}>{e}</option>)}
                </select>
              </div>

              <div className="form-group">
                <label>Number of Guests *</label>
                <input
                  type="number"
                  name="guestCount"
                  placeholder="e.g. 150"
                  value={form.guestCount}
                  onChange={handleChange}
                  min="1"
                />
              </div>

              <div className="form-group">
                <label>Event Date</label>
                <input
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Venue / Location</label>
                <input
                  type="text"
                  name="venue"
                  placeholder="e.g. Taj Banquets, Delhi"
                  value={form.venue}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Cuisine Preference *</label>
                <select name="cuisine" value={form.cuisine} onChange={handleChange}>
                  <option value="">Select cuisine</option>
                  {CUISINE_OPTIONS.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              <div className="form-group">
                <label>Meal Type *</label>
                <select name="mealType" value={form.mealType} onChange={handleChange}>
                  <option value="">Select meal type</option>
                  {MEAL_TYPES.map(m => <option key={m} value={m}>{m}</option>)}
                </select>
              </div>

              <div className="form-group">
                <label>Budget per Head (₹) *</label>
                <input
                  type="number"
                  name="budget"
                  placeholder="e.g. 1200"
                  value={form.budget}
                  onChange={handleChange}
                  min="1"
                />
              </div>

              <div className="form-group">
                <label>Contact Person</label>
                <input
                  type="text"
                  name="contactName"
                  placeholder="e.g. Rahul Sharma"
                  value={form.contactName}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group full">
                <label>Dietary Requirements</label>
                <input
                  type="text"
                  name="dietary"
                  placeholder="e.g. Jain food for 30, No pork, Gluten-free for 10"
                  value={form.dietary}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group full">
                <label>Special Requests</label>
                <textarea
                  name="specialRequests"
                  placeholder="e.g. Live chaat counter, themed dessert table, specific decorations..."
                  value={form.specialRequests}
                  onChange={handleChange}
                />
              </div>
            </div>

            {error && <div className="error">⚠️ {error}</div>}

            <button
              className="btn-primary"
              onClick={handleSubmit}
              disabled={loading}
            >
              {loading ? 'Generating Order Plan...' : '✦ Generate Catering Order Plan'}
            </button>
          </div>

          {loading && (
            <div className="loading">
              <div className="loading-dots">
                <span /><span /><span />
              </div>
              <p>AI is crafting your catering plan...</p>
            </div>
          )}
        </>
      ) : (
        <div className="result-card">
          <div className="result-header">
            <div className="result-title">📋 Catering Order Plan</div>
            <div className="status-badge">✓ Generated</div>
          </div>
          <div className="result-content">
            {result.split('\n').map((line, i) => {
              if (line.startsWith('## ')) {
                return <h2 key={i}>{line.replace('## ', '')}</h2>
              } else if (line.startsWith('### ')) {
                return <h3 key={i}>{line.replace('### ', '')}</h3>
              }
              return <p key={i}>{line}</p>
            })}
          </div>
          <button className="btn-reset" onClick={handleReset}>← New Order</button>
        </div>
      )}

      <div className="footer">
        <p>Built for <span>Code Without Barriers Hackathon</span> · Powered by <span>Groq AI (Llama 3 70B)</span></p>
      </div>
    </div>
  )
}
