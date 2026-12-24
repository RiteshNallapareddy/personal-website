import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Links from './Links.jsx'

const isLinks = window.location.pathname.replace(/\/$/, '') === '/links'
if (isLinks) document.title = 'Ritesh Nallapareddy | Links'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {isLinks ? <Links /> : <App />}
  </StrictMode>,
)
