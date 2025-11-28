import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { FaSignOutAlt } from 'react-icons/fa';

import Home from './pages/Home';
import GameDetail from './pages/GameDetail';
import AdminList from './pages/AdminList';
import GameForm from './pages/GameForm';
import Auth from './pages/Auth';
import api from './services/api';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(api.isAuthenticated());
  const [isAdmin, setIsAdmin] = useState(api.isAdmin());

  useEffect(() => {
    setIsAuthenticated(api.isAuthenticated());
    setIsAdmin(api.isAdmin());
  }, []);

  const handleLogin = () => {
    setIsAuthenticated(true);
    setIsAdmin(api.isAdmin());
  };

  const handleLogout = () => {
    api.clearAuth();
    setIsAuthenticated(false);
    setIsAdmin(false);
  };

  return (
    <Router>
      <nav className="navbar">

        <div className="nav-left">
          <Link to="/" className="nav-logo">
            <span className="logo-main">TNX</span>
            <span className="logo-sub">Games</span>
          </Link>

          <ul className="nav-links">
            <li><Link to="/">Home</Link></li>
            {isAdmin && <li><Link to="/admin">Gerenciar Jogos</Link></li>}
          </ul>
        </div>

        <div className="auth-info">
          {isAuthenticated ? (
            <>
              <span className="user-role">{isAdmin ? 'Admin' : 'Usuário'}</span>
              <button onClick={handleLogout} className="btn-nav">
                <FaSignOutAlt size={16} />
                <span>Sair</span>
              </button>
            </>
          ) : (
            <Link to="/auth">Login / Registrar</Link>
          )}
        </div>

      </nav>

      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/game/:id" element={<GameDetail />} />

          <Route 
            path="/auth" 
            element={isAuthenticated ? <Navigate to="/" /> : <Auth onLogin={handleLogin} />}
          />

          <Route 
            path="/admin" 
            element={isAdmin ? <AdminList /> : <Navigate to="/" />}
          />

          <Route 
            path="/admin/new" 
            element={isAdmin ? <GameForm /> : <Navigate to="/" />}
          />

          <Route 
            path="/admin/edit/:id" 
            element={isAdmin ? <GameForm /> : <Navigate to="/" />}
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
