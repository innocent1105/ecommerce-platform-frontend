import React, { useState } from 'react';
import { 
  ArrowLeft, Trash2, Plus, Minus, Ticket, 
  CreditCard, ChevronRight, ShoppingCart 
} from 'lucide-react';
import { useNavigate } from "react-router-dom";

const FullCart = ({ cart, updateQty, removeFromCart, setIsCartFullView, currency }) => {
  const [promoCode, setPromoCode] = useState("");
  const navigate = useNavigate();
  const subtotal = cart.reduce((acc, i) => acc + (i.price * i.qty), 0);
  const tax = 1; 
  const total = subtotal + tax;

  if (cart.length === 0) {
    return (
      <div className="full-cart-view empty">
        <div className="empty-state">
          <div className="empty-icon"><ShoppingCart size={48} /></div>
          <h2>Your basket is empty</h2>
          <p>Add some fresh drops to get started.</p>
          <div className="back-btn" onClick={() => setIsCartFullView(false)}>
            Back to Shop
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="full-cart-view">
      <header className="cart-nav">
        <button onClick={() => setIsCartFullView(false)} className="back-circle">
          <ArrowLeft size={20} />
        </button>
        <h1>Checkout Details</h1>
        <div className="item-count-badge">{cart.length} Types of Items</div>
      </header>

      <div className="cart-content-layout">
        <div className="cart-items-section">
          {cart.map(item => (
            <div className="cart-row" key={item.id}>
              <div className="row-img" onClick={()=>{
                navigate(`/product/${item.id}`);
              }}>
                <img src={item.img} alt={item.name} />
              </div>
              <div className="row-info" onClick={()=>{
                navigate(`/product/${item.id}`);
              }}>
                <h3>{item.name}</h3>
                <span className="row-cat">{item.cat}</span>
              </div>
              <div className="row-controls">
                <div className="qty-pill">
                  <button onClick={() => updateQty(item.id, -1)}><Minus size={16}/></button>
                  <span>{item.qty}</span>
                  <button onClick={() => updateQty(item.id, 1)}><Plus size={16}/></button>
                </div>
              </div>
              <div className="row-price">
                {currency}{(item.price * item.qty).toLocaleString()}
              </div>
              <button className="row-remove" onClick={() => removeFromCart(item.id)}>
                <Trash2 size={18} />
              </button>
            </div>
          ))}
        </div>

        <aside className="order-summary-card">
          <div className="summary-header">
            <h3>Order Summary</h3>
          </div>
          
          <div className="summary-details">
            <div className="summary-line">
              <span>Subtotal</span>
              <span>{currency}{subtotal.toLocaleString()}</span>
            </div>
            <div className="summary-line">
              <span>Est. Tax (5%)</span>
              <span>{currency}{tax.toLocaleString()}</span>
            </div>
            
            <div className="promo-box">
              <Ticket size={18} className="promo-icon" />
              <input 
                type="text" 
                placeholder="Promo Code" 
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
              />
              <button>Apply</button>
            </div>

            <hr className="summary-divider" />
            
            <div className="summary-line total">
              <span>Grand Total</span>
              <span className="total-amount">{currency}{total.toLocaleString()}</span>
            </div>
          </div>

          <div className="payment-methods">
            <p>Payment Method</p>
            <div className="method-pill active">
              <CreditCard size={18} />
              <span>Credit Card</span>
              <ChevronRight size={16} className="ml-auto" />
            </div>
          </div>

          <button className="confirm-order-btn">
            Confirm and Pay {currency}{total.toLocaleString()}
          </button>
        </aside>
      </div>
    </div>
  );
};

export default FullCart;