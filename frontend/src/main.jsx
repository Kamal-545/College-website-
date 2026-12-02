import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter, MemoryRouter } from 'react-router-dom'

// VITE_DEMO=1 builds a single-file demo that doesn't need server routing
const Router = import.meta.env.VITE_DEMO ? MemoryRouter : BrowserRouter
// eslint-disable-next-line react-refresh/only-export-components
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router>
      <App />
    </Router>
  </StrictMode>,
)
