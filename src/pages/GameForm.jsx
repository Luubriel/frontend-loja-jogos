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

  // 🔥 Função para formatar preço com R$
  const formatarPreco = (valor) => {
    if (!valor) return 'R$ 0,00';

    // Remove tudo que não for número
    let apenasNumeros = valor.replace(/\D/g, '');

    // Converte centavos
    let numero = parseFloat(apenasNumeros) / 100;

    if (isNaN(numero)) return 'R$ 0,00';

    return (
      'R$ ' +
      numero.toLocaleString('pt-BR', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      })
    );
  };

  // 🔥 Carrega os dados ao editar e aplica máscara
  useEffect(() => {
    if (id) {
      api.getProduto(id)
        .then((data) => {
          let precoFormatado = formatarPreco(String(data.preco).replace('.', ''));
          setFormData({
            nome: data.nome,
            descricao: data.descricao,
            url_imagem_capa: data.url_imagem_capa,
            preco: precoFormatado
          });
        })
        .catch(() => alert("Erro ao carregar jogo."));
    }
  }, [id]);

  // 🔥 Atualiza os campos
  const handleChange = (e) => {
    const { name, value } = e.target;

    // Formatar preço com R$
    if (name === "preco") {
      setFormData({
        ...formData,
        preco: formatarPreco(value)
      });
      return;
    }

    setFormData({
      ...formData,
      [name]: value
    });
  };

  // 🔥 Envia para o backend no formato correto
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Remove máscara para enviar número limpo
    const precoNumero = parseFloat(
      formData.preco
        .replace('R$', '')
        .replace(/\s/g, '')
        .replace('.', '')
        .replace(',', '.')
    );

    const dadosCorrigidos = {
      ...formData,
      preco: precoNumero.toString()
    };

    try {
      if (id) {
        await api.updateProduto(id, dadosCorrigidos);
      } else {
        await api.createProduto(dadosCorrigidos);
      }

      navigate('/admin');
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
            type="text"
            name="preco"
            value={formData.preco}
            onChange={handleChange}
            className="form-input"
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
