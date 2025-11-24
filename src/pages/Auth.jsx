import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'

function Auth({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true)
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    setLoading(true)

    try {
      if (isLogin) {
        await api.login(email, senha)
        onLogin()
        navigate('/')
      } else {
        await api.register(nome, email, senha)
        await api.login(email, senha)
        onLogin()
        navigate('/')
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      <h2>{isLogin ? 'Login' : 'Registrar'}</h2>
      
      {error && <div className="error">{error}</div>}
      
      {!isLogin && (
        <div className="form-group">
          <label>Nome:</label>
          <input
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            required
          />
        </div>
      )}
      
      <div className="form-group">
        <label>Email:</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>
      
      <div className="form-group">
        <label>Senha:</label>
        <input
          type="password"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          required
        />
      </div>
      
      <button type="submit" disabled={loading}>
        {loading ? 'Aguarde...' : (isLogin ? 'Entrar' : 'Registrar')}
      </button>
      
      <div className="auth-toggle">
        <button type="button" onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? 'Criar nova conta' : 'Já tenho conta'}
        </button>
      </div>
    </form>
  )
}

export default Auth
