import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Home from './pages/Home'
import GameDetail from './pages/GameDetail'
import AdminList from './pages/AdminList'
import GameForm from './pages/GameForm'
import Auth from './pages/Auth'
import api from './services/api'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(api.isAuthenticated())
  const [isAdmin, setIsAdmin] = useState(api.isAdmin())

  useEffect(() => {
    setIsAuthenticated(api.isAuthenticated())
    setIsAdmin(api.isAdmin())
  }, [])

  const handleLogin = () => {
    setIsAuthenticated(true)
    setIsAdmin(api.isAdmin())
  }

  const handleLogout = () => {
    api.clearAuth()
    setIsAuthenticated(false)
    setIsAdmin(false)
  }

  return (
    <Router>
      <nav>
        <ul>
          <li><Link to="/">Home</Link></li>
          {isAdmin && <li><Link to="/admin">Gerenciar Jogos</Link></li>}
          <div className="auth-info">
            {isAuthenticated ? (
              <>
                <span>{isAdmin ? 'Admin' : 'Usuário'}</span>
                <button onClick={handleLogout}>Sair</button>
              </>
            ) : (
              <Link to="/auth">Login / Registrar</Link>
            )}
          </div>
        </ul>
      </nav>

      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/game/:id" element={<GameDetail />} />
          <Route 
            path="/auth" 
            element={
              isAuthenticated ? <Navigate to="/" /> : <Auth onLogin={handleLogin} />
            } 
          />
          <Route 
            path="/admin" 
            element={
              isAdmin ? <AdminList /> : <Navigate to="/" />
            } 
          />
          <Route 
            path="/admin/new" 
            element={
              isAdmin ? <GameForm /> : <Navigate to="/" />
            } 
          />
          <Route 
            path="/admin/edit/:id" 
            element={
              isAdmin ? <GameForm /> : <Navigate to="/" />
            } 
          />
        </Routes>
      </div>
    </Router>
  )
}

export default App
