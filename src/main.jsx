import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import App from './app/App.jsx'

// Several parts read this setting once, so the page starts over when somebody changes it
matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', () => location.reload())

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
