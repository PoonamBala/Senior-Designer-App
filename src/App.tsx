import { useState } from 'react'
import './App.css'

function App() {
  const [image, setImage] = useState<File | null>(null)
  const [analysis, setAnalysis] = useState<any>(null)
  const [darkMode, setDarkMode] = useState(false)
  const [zoom, setZoom] = useState(1)
  const [analyzing, setAnalyzing] = useState(false)
  const [history, setHistory] = useState<any[]>([])

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setImage(e.target.files[0])
    }
  }

  const analyze = () => {
    setAnalyzing(true)
    // Simulate analysis delay
    setTimeout(() => {
      const mockAnalysis = {
        score: 7.5,
        issues: ["Button too small", "Low contrast", "Inconsistent spacing"],
        accessibility_problems: ["Missing alt text", "Low color contrast ratio", "No keyboard navigation"],
        conversion_problems: ["CTA not prominent", "Form too long", "No social proof"],
        suggestions: ["Increase button size to 44px min", "Improve contrast to 4.5:1", "Add whitespace"],
        improved_copy: {
          cta: "Start Your Free Trial Today",
          error: "Please check your input and try again.",
          tooltip: "Click here for more info"
        },
        layout_changes: ["Center the CTA", "Use grid layout", "Add progress indicators"],
        dark_patterns: ["Hidden costs in fine print", "Urgency timers"],
        figma_specs: "Redesign with larger buttons, improved color palette",
        accessibility_score: 6.2,
        heatmap_prediction: "Users focus on top-left, ignore bottom",
        ab_test_hypotheses: ["Larger CTA increases conversions by 20%", "Add testimonials boosts trust"],
        trust_issues: ["No security badges", "Missing contact info"],
        onboarding_suggestions: ["Add step-by-step wizard", "Include tooltips"],
        form_complexity: "High - reduce fields by 30%",
        persona_feedback: "For tech-savvy users: simplify; For beginners: add guides",
        visual_hierarchy: "Poor - headings not distinct",
        typography_suggestions: "Use sans-serif, increase line height",
        cta_optimization: "Place at top, use action verbs",
        navigation_confusion: "Menu items unclear",
        ux_checklist: ["Add loading states", "Test on mobile", "Validate forms"],
        scroll_effectiveness: "Users scroll 70% of page",
        clutter_balance: "Too cluttered - add more whitespace",
        conversion_layout: "F-pattern layout recommended",
        ui_emotion: "Neutral, could be more engaging",
        tagged_elements: ["Button: 5", "Card: 3", "Modal: 1"]
      }
      setAnalysis(mockAnalysis)
      setHistory(prev => [...prev, { image: image?.name, analysis: mockAnalysis, date: new Date() }])
      setAnalyzing(false)
    }, 2000)
  }

  const exportJSON = () => {
    if (analysis) {
      const dataStr = JSON.stringify(analysis, null, 2)
      const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr)
      const exportFileDefaultName = 'ux-analysis.json'
      const linkElement = document.createElement('a')
      linkElement.setAttribute('href', dataUri)
      linkElement.setAttribute('download', exportFileDefaultName)
      linkElement.click()
    }
  }

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
    document.body.classList.toggle('dark-mode', !darkMode)
  }

  const zoomIn = () => setZoom(prev => Math.min(prev + 0.2, 2))
  const zoomOut = () => setZoom(prev => Math.max(prev - 0.2, 0.5))

  const shareAnalysis = () => {
    alert("Share link generated: https://ux-app.com/analysis/" + Date.now())
  }

  const clearHistory = () => setHistory([])

  return (
    <div className={`app ${darkMode ? 'dark' : ''}`}>
      <header className="header">
        <h1>Senior Designer UX Analysis App</h1>
        <p>Advanced UX insights from screenshots</p>
        <button onClick={toggleDarkMode} className="dark-mode-btn">
          {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
        </button>
      </header>
      <main className="main">
        <div className="upload-section">
          <input type="file" accept="image/*" onChange={handleFileChange} id="file-input" />
          <label htmlFor="file-input" className="upload-btn">📁 Choose Screenshot</label>
          {image && (
            <div>
              <img src={URL.createObjectURL(image)} alt="Uploaded screenshot" className="preview" style={{transform: `scale(${zoom})`}} />
              <div className="zoom-controls">
                <button onClick={zoomOut} className="zoom-btn">🔍-</button>
                <span>Zoom: {Math.round(zoom * 100)}%</span>
                <button onClick={zoomIn} className="zoom-btn">🔍+</button>
              </div>
            </div>
          )}
          <button onClick={analyze} disabled={!image || analyzing} className="analyze-btn">
            {analyzing ? '🔄 Analyzing...' : '🔍 Analyze Screenshot'}
          </button>
          {analyzing && <div className="progress-bar"><div className="progress"></div></div>}
        </div>
        {analysis && (
          <div className="results">
            <h2>Analysis Results</h2>
            <div className="score">Overall UX Score: {analysis.score}/10 ⭐</div>
            <div className="cards">
              <div className="card">
                <h3>🚨 Issues</h3>
                <ul>{analysis.issues.map((issue: string, i: number) => <li key={i}>{issue}</li>)}</ul>
              </div>
              <div className="card">
                <h3>♿ Accessibility Problems</h3>
                <ul>{analysis.accessibility_problems.map((prob: string, i: number) => <li key={i}>{prob}</li>)}</ul>
                <p>WCAG Score: {analysis.accessibility_score}/10</p>
              </div>
              <div className="card">
                <h3>💰 Conversion Problems</h3>
                <ul>{analysis.conversion_problems.map((prob: string, i: number) => <li key={i}>{prob}</li>)}</ul>
              </div>
              <div className="card">
                <h3>💡 Suggestions</h3>
                <ul>{analysis.suggestions.map((sug: string, i: number) => <li key={i}>{sug}</li>)}</ul>
              </div>
              <div className="card">
                <h3>✍️ Improved Copy</h3>
                <ul>
                  {Object.entries(analysis.improved_copy).map(([key, value]: [string, any]) => <li key={key}><strong>{key}:</strong> {value}</li>)}
                </ul>
              </div>
              <div className="card">
                <h3>📐 Layout Changes</h3>
                <ul>{analysis.layout_changes.map((change: string, i: number) => <li key={i}>{change}</li>)}</ul>
              </div>
              <div className="card">
                <h3>🕵️ Dark Patterns Detected</h3>
                <ul>{analysis.dark_patterns.map((pattern: string, i: number) => <li key={i}>{pattern}</li>)}</ul>
              </div>
              <div className="card">
                <h3>🎨 Figma Specs</h3>
                <p>{analysis.figma_specs}</p>
              </div>
              <div className="card">
                <h3>🔥 Heatmap Prediction</h3>
                <p>{analysis.heatmap_prediction}</p>
              </div>
              <div className="card">
                <h3>🧪 A/B Test Hypotheses</h3>
                <ul>{analysis.ab_test_hypotheses.map((hyp: string, i: number) => <li key={i}>{hyp}</li>)}</ul>
              </div>
              <div className="card">
                <h3>🔒 Trust Issues</h3>
                <ul>{analysis.trust_issues.map((issue: string, i: number) => <li key={i}>{issue}</li>)}</ul>
              </div>
              <div className="card">
                <h3>🚀 Onboarding Suggestions</h3>
                <ul>{analysis.onboarding_suggestions.map((sug: string, i: number) => <li key={i}>{sug}</li>)}</ul>
              </div>
              <div className="card">
                <h3>📝 Form Complexity</h3>
                <p>{analysis.form_complexity}</p>
              </div>
              <div className="card">
                <h3>👥 Persona Feedback</h3>
                <p>{analysis.persona_feedback}</p>
              </div>
              <div className="card">
                <h3>👁️ Visual Hierarchy</h3>
                <p>{analysis.visual_hierarchy}</p>
              </div>
              <div className="card">
                <h3>🔤 Typography Suggestions</h3>
                <p>{analysis.typography_suggestions}</p>
              </div>
              <div className="card">
                <h3>🎯 CTA Optimization</h3>
                <p>{analysis.cta_optimization}</p>
              </div>
              <div className="card">
                <h3>🧭 Navigation Confusion</h3>
                <p>{analysis.navigation_confusion}</p>
              </div>
              <div className="card">
                <h3>✅ UX Checklist</h3>
                <ul>{analysis.ux_checklist.map((item: string, i: number) => <li key={i}>{item}</li>)}</ul>
              </div>
              <div className="card">
                <h3>📜 Scroll Effectiveness</h3>
                <p>{analysis.scroll_effectiveness}</p>
              </div>
              <div className="card">
                <h3>🧹 Clutter Balance</h3>
                <p>{analysis.clutter_balance}</p>
              </div>
              <div className="card">
                <h3>📈 Conversion Layout</h3>
                <p>{analysis.conversion_layout}</p>
              </div>
              <div className="card">
                <h3>😊 UI Emotion/Tone</h3>
                <p>{analysis.ui_emotion}</p>
              </div>
              <div className="card">
                <h3>🏷️ Tagged Elements</h3>
                <ul>{analysis.tagged_elements.map((tag: string, i: number) => <li key={i}>{tag}</li>)}</ul>
              </div>
            </div>
            <div className="actions">
              <button onClick={exportJSON} className="action-btn">📄 Export JSON</button>
              <button onClick={shareAnalysis} className="action-btn">🔗 Share Analysis</button>
              <button onClick={() => alert('Compare feature - upload another image')} className="action-btn">⚖️ Compare UI</button>
            </div>
          </div>
        )}
        <div className="additional-features">
          <h3>🚀 Additional Features</h3>
          <div className="feature-grid">
            <div className="feature-item">
              <h4>Analysis History</h4>
              <p>{history.length} analyses saved</p>
              <button onClick={() => alert('View history: ' + history.map(h => h.image).join(', '))}>📚 View History</button>
              <button onClick={clearHistory}>🗑️ Clear History</button>
            </div>
            <div className="feature-item">
              <h4>Settings</h4>
              <p>Customize analysis preferences</p>
              <button onClick={() => alert('Settings: Enable advanced AI, notification preferences')}>⚙️ Open Settings</button>
            </div>
            <div className="feature-item">
              <h4>Real-time Feedback</h4>
              <p>Simulate browser extension feedback</p>
              <button onClick={() => alert('Real-time: Highlight usability issues on hover')}>🔴 Start Feedback</button>
            </div>
            <div className="feature-item">
              <h4>Multi-screen Flow</h4>
              <p>Analyze user flow across screens</p>
              <button onClick={() => alert('Upload multiple screenshots for flow analysis')}>📱 Add Screens</button>
            </div>
            <div className="feature-item">
              <h4>Mobile Responsiveness</h4>
              <p>Check mobile layout issues</p>
              <button onClick={() => alert('Mobile check: Adjust viewport, test breakpoints')}>📱 Test Mobile</button>
            </div>
            <div className="feature-item">
              <h4>Color Palette Optimization</h4>
              <p>AI-suggested color improvements</p>
              <button onClick={() => alert('Optimized palette: #4A90E2, #F5A623, #7ED321')}>🎨 Optimize Colors</button>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default App