import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import api from '../services/api'

function GameForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEdit = !!id

  const [formData, setFormData] = useState({
    nome: '',
    descricao: '',
    preco: '',
    url_imagem_capa: ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (isEdit) {
      loadGame()
    }
  }, [id])

  const loadGame = async () => {
    try {
      const data = await api.getProduto(id)
      setFormData(data)
    } catch (err) {
      setError(err.message)
    }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    setLoading(true)

    try {
      if (isEdit) {
        await api.updateProduto(id, formData)
      } else {
        await api.createProduto(formData)
      }
      navigate('/admin')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>{isEdit ? 'Editar Jogo' : 'Adicionar Jogo'}</h2>
      
      {error && <div className="error">{error}</div>}
      
      <div className="form-group">
        <label>Nome:</label>
        <input
          type="text"
          name="nome"
          value={formData.nome}
          onChange={handleChange}
          required
        />
      </div>
      
      <div className="form-group">
        <label>Descrição:</label>
        <textarea
          name="descricao"
          value={formData.descricao}
          onChange={handleChange}
          required
        />
      </div>
      
      <div className="form-group">
        <label>Preço:</label>
        <input
          type="text"
          name="preco"
          value={formData.preco}
          onChange={handleChange}
          placeholder="99.90"
          required
        />
      </div>
      
      <div className="form-group">
        <label>URL da Imagem:</label>
        <input
          type="url"
          name="url_imagem_capa"
          value={formData.url_imagem_capa}
          onChange={handleChange}
          required
        />
      </div>
      
      <div className="form-actions">
        <button type="submit" disabled={loading}>
          {loading ? 'Salvando...' : 'Salvar'}
        </button>
        <button 
          type="button" 
          className="secondary"
          onClick={() => navigate('/admin')}
        >
          Cancelar
        </button>
      </div>
    </form>
  )
}

export default GameForm
