import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import { ThemeProvider } from './context/ThemeContext.jsx'
import { AssessmentProvider } from './context/AssessmentContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <AssessmentProvider>
          <App />
        </AssessmentProvider>
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>,
)
