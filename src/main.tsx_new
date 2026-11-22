import React from 'react'
import ReactDOM from 'react-dom/client'
import { Toaster } from 'react-hot-toast'
import { BlinkProvider, BlinkAuthProvider } from '@blinkdotnew/react'
import { ThemeProvider } from 'next-themes'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BlinkProvider
      projectId={import.meta.env.VITE_BLINK_PROJECT_ID}
      publishableKey={import.meta.env.VITE_BLINK_PUBLISHABLE_KEY}
    >
      <BlinkAuthProvider>
        <ThemeProvider attribute="class" defaultTheme="dark">
          <Toaster position="top-right" />
          <App />
        </ThemeProvider>
      </BlinkAuthProvider>
    </BlinkProvider>
  </React.StrictMode>,
)
