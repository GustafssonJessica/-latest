import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './Components/css/Index.css'
import './Components/css/App.css'

import App from './Components/App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
