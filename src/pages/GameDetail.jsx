import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import api from '../services/api'
import { formatPrice } from '../utils/formatPrice'

function GameDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [game, setGame] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    loadGame()
  }, [id])

  const loadGame = async () => {
    try {
      setLoading(true)
      const data = await api.getProduto(id)
      setGame(data)
      setError(null)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <div>Carregando...</div>
  if (error) return <div className="error">{error}</div>
  if (!game) return <div>Jogo não encontrado</div>

  return (
    <div className="game-detail">
      <button onClick={() => navigate('/')}>← Voltar</button>
      <h1>{game.nome}</h1>
      <img src={game.url_imagem_capa} alt={game.nome} />
      <p>{game.descricao}</p>
      <div className="price">R$ {formatPrice(game.preco)}</div>
    </div>
  )
}

export default GameDetail
