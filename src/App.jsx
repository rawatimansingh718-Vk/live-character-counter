import { useState } from 'react'
import './App.css'

function App() {
  const [bio, setBio] = useState('')
  const MAX = 200
  const remaining = MAX - bio.length

  return (
    <main className="page">
      <nav className="navbar">
        <div className="brand"><span>W</span> WebPro</div>
        <span className="nav-label">WEEK 13 · REACT FORMS</span>
      </nav>

      <section className="hero">
        <span className="eyebrow">WRITE YOUR STORY</span>
        <h1>Every word<br /><span>counts.</span></h1>
        <p>Create a short introduction about yourself. Keep it clear, personal, and under 200 characters.</p>
      </section>

      <section className="editor">
        <div className="editor-heading">
          <div>
            <span className="step">01 / YOUR INTRODUCTION</span>
            <h2>About you</h2>
          </div>
          <span className="limit">MAX 200</span>
        </div>

        <label htmlFor="bio">Your bio</label>
        <textarea
          id="bio"
          value={bio}
          onChange={(e) => setBio(e.target.value.slice(0, MAX))}
          placeholder="I'm a student who loves technology, creativity, and building things that make a difference..."
          rows="6"
          disabled={bio.length >= MAX}
        />

        <div className="counter-area">
          <div className="progress-track">
            <div
              className={`progress-fill ${remaining === 0 ? 'complete' : ''}`}
              style={{ width: `${(bio.length / MAX) * 100}%` }}
            />
          </div>
          <div className="counter-text">
            <span className={remaining === 0 ? 'reached' : ''}>
              {bio.length} <span className="muted">/ {MAX} characters</span>
            </span>
            <span>{remaining} remaining</span>
          </div>
        </div>

        {remaining === 0 && (
          <p className="notice">You've reached the 200-character limit.</p>
        )}

        <div className="actions">
          <span className="helper">Your introduction, your words.</span>
          <button onClick={() => setBio('')} disabled={!bio}>
            Clear text <span>↗</span>
          </button>
        </div>
      </section>

      <footer>WEB PROGRAMMING · REACT CONTROLLED COMPONENTS</footer>
    </main>
  )
}

export default App
