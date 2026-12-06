import { Component } from 'react'

// Last line of defence: if any part of the page crashes, show a message instead of a blank screen.
export default class ErrorBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error, info) {
    console.error('NEGAS page crashed:', error, info.componentStack)
  }

  render() {
    if (!this.state.failed) return this.props.children
    return (
      <div className="grid min-h-screen place-items-center px-6 text-center">
        <div>
          <img src="/brand/negas-mark.png" alt="NEGAS" className="mx-auto h-16" />
          <h1 className="mt-6 font-display text-2xl font-bold">Something went wrong</h1>
          <p className="mt-2 text-muted">Please reload the page. If it keeps happening, message us on Facebook.</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-6 rounded-xl bg-flame px-6 py-3 font-semibold text-ink transition hover:bg-flame-dark"
          >
            Reload
          </button>
        </div>
      </div>
    )
  }
}
