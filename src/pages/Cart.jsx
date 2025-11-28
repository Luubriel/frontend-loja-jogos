import React from 'react';
import './Cart.css';

// Importando as imagens da pasta assets
// Nota: O ".." significa "voltar uma pasta" (sair de pages e ir para assets)
import dispatchImg from '../assets/dispatch.png';
import sekiroImg from '../assets/sekiro.png';

const Cart = () => {
  return (
    <div className="cart-container">
      <div className="cart-content">
        
        {/* Header */}
        <header className="cart-header">
          <h1>Carrinho <span className="badge">2</span></h1>
        </header>

        {/* Lista de Itens */}
        <div className="cart-items">
          
          {/* Item 1: Dispatch */}
          <div className="cart-item">
            <img src={dispatchImg} alt="Dispatch" className="item-img" />
            <div className="item-details">
              <div className="item-info">
                <h2>Dispatch</h2>
                <p>Digital</p>
                <p>PS5</p>
              </div>
              <div className="item-actions">
                <button className="qty-btn">-</button>
                <span className="qty-value">01</span>
                <button className="qty-btn">+</button>
              </div>
            </div>
            <div className="item-price-col">
              <span className="price">R$ 88,99</span>
              <button className="trash-btn">🗑️</button>
            </div>
          </div>

          {/* Item 2: Sekiro */}
          <div className="cart-item">
            <img src={sekiroImg} alt="Sekiro" className="item-img" />
            <div className="item-details">
              <div className="item-info">
                <h2>Sekiro</h2>
                <p>Físico</p>
                <p>PS5</p>
              </div>
              <div className="item-actions">
                <button className="qty-btn">-</button>
                <span className="qty-value">01</span>
                <button className="qty-btn">+</button>
              </div>
            </div>
            <div className="item-price-col">
              <span className="price">R$ 137,98</span>
              <button className="trash-btn">🗑️</button>
            </div>
          </div>

        </div>

        {/* Footer */}
        <footer className="cart-footer">
          <div className="summary-row">
            <span>Frete</span>
            <span>R$ 29,99</span>
          </div>
          <div className="summary-row total">
            <span>Total:</span>
            <span>R$ 256,96</span>
          </div>
          <button className="checkout-btn">Finalizar compra</button>
        </footer>

      </div>
    </div>
  );
};

export default Cart;