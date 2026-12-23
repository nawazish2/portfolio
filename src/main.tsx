import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/besley'
import '@fontsource-variable/besley/wght-italic.css'
import '@fontsource/ibm-plex-mono/latin-400.css'
import '@fontsource/ibm-plex-mono/latin-600.css'
import '@fontsource/noto-serif-devanagari/devanagari-400.css'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {location.pathname === '/' || location.pathname === '/index.html' ? <App /> : (
      <main className="missing">
        <img src="/lost-plane.svg" width="170" alt="" />
        <h1>404 · Missed your stop?</h1>
        <a href="/">← Back to New Delhi</a>
      </main>
    )}
  </StrictMode>,
)
