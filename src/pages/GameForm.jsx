import { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import IMask from 'imask'
import api from '../services/api'

function GameForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEdit = !!id
  const precoInputRef = useRef(null)
  const maskRef = useRef(null)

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

  useEffect(() => {
    if (precoInputRef.current && !maskRef.current) {
      const valueMaskOptions = {
        mask: Number,
        scale: 2,
        thousandsSeparator: '.',
        padFractionalZeros: true,
        normalizeZeros: true,
        radix: ',',
        mapToRadix: ['.'],
        min: 0
      }

      maskRef.current = IMask(precoInputRef.current, valueMaskOptions)

      maskRef.current.on('accept', () => {
        setFormData(prev => ({
          ...prev,
          preco: maskRef.current.unmaskedValue
        }))
      })
    }

    return () => {
      if (maskRef.current) {
        maskRef.current.destroy()
        maskRef.current = null
      }
    }
  }, [])

  useEffect(() => {
    if (maskRef.current && formData.preco) {
      maskRef.current.unmaskedValue = formData.preco
    }
  }, [formData.preco])

  const loadGame = async () => {
    try {
      const data = await api.getProduto(id)
      setFormData(data)
    } catch (err) {
      setError(err.message)
    }
  }

  const handleChange = (e) => {
    if (e.target.name === 'preco') {
      return
    }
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
      const submitData = {
        ...formData,
        preco: maskRef.current ? maskRef.current.unmaskedValue : formData.preco
      }

      if (isEdit) {
        await api.updateProduto(id, submitData)
      } else {
        await api.createProduto(submitData)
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
        <div className="input-group">
          <span className="input-addon">R$</span>
          <input
            ref={precoInputRef}
            type="text"
            name="preco"
            placeholder="0,00"
            required
          />
        </div>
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
