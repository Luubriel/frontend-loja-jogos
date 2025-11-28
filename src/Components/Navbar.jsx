import React from 'react';
import { Link } from 'react-router-dom'; // <--- Importe isso!
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      
      <div className="nav-left">
        <div className="logo-container">
            <span className="logo-tnx">TNX</span>
            <span className="logo-games">Games</span>
        </div>
        
        <div className="nav-links">
            {/* Usando Link para a Home também */}
            <Link to="/" className="nav-link">Home</Link>
        </div>
      </div>

      <div className="nav-right">
        {/* AQUI ESTÁ O SEGREDO: Link to="/login" */}
        <Link to="/login" className="login-link">Login / Registrar</Link>
      </div>

    </nav>
  );
};

export default Navbar;