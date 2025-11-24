import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'
import { formatPrice } from '../utils/formatPrice'

function Home() {
  const [games, setGames] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    loadGames()
  }, [])

  const loadGames = async () => {
    try {
      setLoading(true)
      const data = await api.getProdutos()
      setGames(data)
      setError(null)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <div>Carregando...</div>
  if (error) return <div className="error">{error}</div>

  return (
    <div>
      <h1>Loja de Jogos</h1>
      <div className="games-grid">
        {games.map(game => (
          <div 
            key={game.id} 
            className="game-card"
            onClick={() => navigate(`/game/${game.id}`)}
          >
            <img src={game.url_imagem_capa} alt={game.nome} />
            <div className="game-card-content">
              <h3>{game.nome}</h3>
              <p>{game.descricao}</p>
              <div className="price">R$ {formatPrice(game.preco)}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Home
