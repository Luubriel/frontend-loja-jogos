import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Auth.css';

const Auth = () => {
  const location = useLocation();
  // Se o usuário acessou "/register", começa na aba de registro (false)
  const [isLogin, setIsLogin] = useState(true);

  // Verifica a URL quando a página carrega para definir a aba correta
  useEffect(() => {
    if (location.pathname === '/register') {
      setIsLogin(false);
    } else {
      setIsLogin(true);
    }
  }, [location]);

  return (
    <div className="auth-container">
      <div className={`auth-card ${!isLogin ? 'expanded' : ''}`}>
        
        {/* Ícone de Sair */}
        <Link to="/" className="exit-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                <polyline points="16 17 21 12 16 7"></polyline>
                <line x1="21" y1="12" x2="9" y2="12"></line>
            </svg>
        </Link>

        {/* Logo */}
        <div className="auth-logo">
            <span className="tnx">TNX</span>
            <span className="games">Games</span>
        </div>

        {/* Abas de Navegação */}
        <div className="auth-tabs">
            <Link to="/login" className={`tab ${isLogin ? 'active' : ''}`} onClick={() => setIsLogin(true)}>
                ENTRAR
            </Link>
            <Link to="/register" className={`tab ${!isLogin ? 'active' : ''}`} onClick={() => setIsLogin(false)}>
                REGISTRAR
            </Link>
        </div>

        {/* Formulário */}
        <form className="auth-form">
            
            {/* Campos que só aparecem no Registro */}
            {!isLogin && (
                <>
                    <input type="text" placeholder="Nome" className="auth-input" />
                    <input type="text" placeholder="Sobrenome" className="auth-input" />
                </>
            )}

            {/* Campos Comuns */}
            <input type="email" placeholder="E-mail" className="auth-input" />
            
            {!isLogin && (
                 <input type="tel" placeholder="Celular" className="auth-input" />
            )}

            <div className="input-wrapper">
                <input type="password" placeholder="Senha" className="auth-input" />
                <span className="eye-icon">👁️</span>
            </div>

            {/* Campo Confirmar Senha (Só Registro) */}
            {!isLogin && (
                <div className="input-wrapper">
                    <input type="password" placeholder="Confirmar senha" className="auth-input" />
                    <span className="eye-icon">👁️</span>
                </div>
            )}
            
            {/* Links e Checkbox */}
            {isLogin ? (
                <a href="#" className="forgot-pass">Esqueci minha senha</a>
            ) : (
                <div className="terms-wrapper">
                    <input type="checkbox" id="terms" className="custom-checkbox" />
                    <label htmlFor="terms">Ao se registrar, você concorda com nossos Termos & Condições, Política de Cookies e Política de Privacidade</label>
                </div>
            )}

            <button type="submit" className="auth-btn">
                {isLogin ? 'Entrar' : 'Registrar'}
            </button>
        </form>

      </div>
    </div>
  );
};

export default Auth;