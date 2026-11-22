import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useBlinkAuth } from '@blinkdotnew/react'
import { LoginPage } from './components/auth/LoginPage'
import { Sidebar } from './components/layout/Sidebar'
import { Header } from './components/layout/Header'
import { DashboardPage } from './pages/DashboardPage'

function App() {
  const { isAuthenticated, isLoading } = useBlinkAuth()

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center bg-background">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (!isAuthenticated) {
    return <LoginPage />
  }

  return (
    <Router>
      <div className="flex h-screen bg-background overflow-hidden font-sans">
        <div className="hidden lg:block">
          <Sidebar />
        </div>
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          <Header />
          <main className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8 animate-fade-in">
            <Routes>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/tasks" element={<div>Tasks Page</div>} />
              <Route path="/weather" element={<div>Weather Page</div>} />
              <Route path="/market" element={<div>Market Page</div>} />
              <Route path="/notes" element={<div>Notes Page</div>} />
              <Route path="/settings" element={<div>Settings Page</div>} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  )
}

export default App
