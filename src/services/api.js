const API_BASE_URL = 'http://localhost:8000';

class ApiService {
  constructor() {
    this.token = localStorage.getItem('token');
    this.userRole = localStorage.getItem('userRole');
  }

  setAuth(token, role) {
    this.token = token;
    this.userRole = role;
    localStorage.setItem('token', token);
    localStorage.setItem('userRole', role);
  }

  clearAuth() {
    this.token = null;
    this.userRole = null;
    localStorage.removeItem('token');
    localStorage.removeItem('userRole');
  }

  getAuthHeaders() {
    return this.token ? { 'Authorization': `Bearer ${this.token}` } : {};
  }

  isAdmin() {
    return this.userRole === 'admin';
  }

  isAuthenticated() {
    return !!this.token;
  }

  async register(nome, email, senha) {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nome, email, senha })
    });

    if (!response.ok) {
      const err = await response.text();
      throw new Error(err || 'Erro ao registrar');
    }

    return response.json();
  }

  async login(email, senha) {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, senha })
    });

    if (!response.ok) {
      throw new Error('Email ou senha inválidos');
    }

    const data = await response.json();
    this.setAuth(data.token, data.tipo_role);
    return data;
  }

  async getProdutos() {
    const response = await fetch(`${API_BASE_URL}/produtos`);

    if (!response.ok) {
      throw new Error('Erro ao buscar produtos');
    }

    return response.json();
  }

  async getProduto(id) {
    const response = await fetch(`${API_BASE_URL}/produtos/${id}`);

    if (!response.ok) {
      throw new Error('Produto não encontrado');
    }

    return response.json();
  }

  async createProduto(produto) {
    const response = await fetch(`${API_BASE_URL}/admin/produtos`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...this.getAuthHeaders()
      },
      body: JSON.stringify(produto) // ⚠ NÃO ALTERA O PREÇO AQUI
    });

    if (!response.ok) {
      throw new Error('Erro ao criar produto');
    }

    return response.json();
  }

  async updateProduto(id, produto) {
    const response = await fetch(`${API_BASE_URL}/admin/produtos/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...this.getAuthHeaders()
      },
      body: JSON.stringify(produto) // ⚠ NÃO ALTERA O PREÇO AQUI
    });

    if (!response.ok) {
      throw new Error('Erro ao atualizar produto');
    }

    return response.json();
  }

  async deleteProduto(id) {
    const response = await fetch(`${API_BASE_URL}/admin/produtos/${id}`, {
      method: 'DELETE',
      headers: this.getAuthHeaders()
    });

    if (!response.ok) {
      throw new Error('Erro ao deletar produto');
    }
  }
}

export default new ApiService();
