import PostComposer from './components/PostComposer'

export default function App() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="app-brand">
          <span className="app-brand-mark">D</span>
          <div>
            <h1>Dispatch</h1>
            <p>One draft, every platform's rules checked as you write.</p>
          </div>
        </div>
      </header>

      <main className="app-main">
        <PostComposer />
      </main>

      <footer className="app-footer">
        Experiment 1.1.1 — Dynamic multi-platform post composer with real-time constraint validation.
      </footer>
    </div>
  )
}
