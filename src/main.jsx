import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import faviconPng from './assets/favicon-32x32.png'
import './index.css'
import App from './App.jsx'

let faviconLink = document.querySelector("link[rel='icon']")
if (!faviconLink) {
  faviconLink = document.createElement('link')
  document.head.appendChild(faviconLink)
}
faviconLink.rel = 'icon'
faviconLink.type = 'image/png'
faviconLink.href = faviconPng

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
