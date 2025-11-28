import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import api from '../services/api';
import { FaArrowLeft } from 'react-icons/fa';

function GameForm() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [formData, setFormData] = useState({
    nome: '',
    preco: '',
    descricao: '',
    url_imagem_capa: ''
  });

  // Carregar dados do produto ao editar
  useEffect(() => {
    if (id) {
      api.getProduto(id)
        .then((data) => {
          setFormData({
            nome: data.nome,
            preco: data.preco,
            descricao: data.descricao,
            url_imagem_capa: data.url_imagem_capa
          });
        })
        .catch(() => alert("Erro ao carregar jogo."));
    }
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (id) {
        await api.updateProduto(id, formData);
      } else {
        await api.createProduto(formData);
      }

      navigate('/admin'); // ← VOLTA PARA A LISTA CORRETA
    } catch (error) {
      console.error(error);
      alert("Erro ao salvar o jogo.");
    }
  };

  return (
    <div className="admin-container">

      <div className="form-header">
        <Link to="/admin" className="back-button">
          <FaArrowLeft />
        </Link>
        <h2>{id ? "Editar Jogo" : "Adicionar Novo Jogo"}</h2>
      </div>

      <form onSubmit={handleSubmit}>

        <div className="form-group">
          <label>Nome do jogo</label>
          <input
            type="text"
            name="nome"
            value={formData.nome}
            onChange={handleChange}
            className="form-input"
            required
          />
        </div>

        <div className="form-group">
          <label>Preço</label>
          <input
            type="number"
            name="preco"
            value={formData.preco}
            onChange={handleChange}
            className="form-input"
            step="0.01"
            required
          />
        </div>

        <div className="form-group">
          <label>Descrição</label>
          <textarea
            name="descricao"
            value={formData.descricao}
            onChange={handleChange}
            className="form-textarea"
          />
        </div>

        <div className="form-group">
          <label>URL da imagem (capa)</label>
          <input
            type="text"
            name="url_imagem_capa"
            value={formData.url_imagem_capa}
            onChange={handleChange}
            className="form-input"
            placeholder="https://..."
          />
        </div>

        <button type="submit" className="btn-add">
          Salvar
        </button>

      </form>
    </div>
  );
}

export default GameForm;
