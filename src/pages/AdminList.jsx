import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'
import { formatPrice } from '../utils/formatPrice'

function AdminList() {
  const [games, setGames] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(null)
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

  const handleDelete = async (id) => {
    if (!confirm('Tem certeza que deseja excluir este jogo?')) return

    try {
      await api.deleteProduto(id)
      setSuccess('Jogo excluído com sucesso!')
      loadGames()
      setTimeout(() => setSuccess(null), 3000)
    } catch (err) {
      setError(err.message)
    }
  }

  if (loading) return <div>Carregando...</div>

  return (
    <div className="admin-table">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>Gerenciar Jogos</h1>
        <button onClick={() => navigate('/admin/new')}>+ Adicionar Jogo</button>
      </div>

      {error && <div className="error">{error}</div>}
      {success && <div className="success">{success}</div>}

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nome</th>
            <th>Descrição</th>
            <th>Preço</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {games.map(game => (
            <tr key={game.id}>
              <td>{game.id}</td>
              <td>{game.nome}</td>
              <td>{game.descricao}</td>
              <td>R$ {formatPrice(game.preco)}</td>
              <td>
                <div className="table-actions">
                  <button onClick={() => navigate(`/admin/edit/${game.id}`)}>
                    Editar
                  </button>
                  <button 
                    className="danger" 
                    onClick={() => handleDelete(game.id)}
                  >
                    Excluir
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default AdminList
