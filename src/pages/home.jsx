import React, { useEffect, useState } from 'react';
import { 
  LayoutGrid, ShoppingBag, BarChart3, Users, Settings, 
  Search, Bell, Plus, Minus, X, ArrowRight, Zap, Trash2
} from 'lucide-react';
import Sidebar from '../components/Sidebar';
import FullCart from './cart';
import { useNavigate } from "react-router-dom";

const PRODUCTS = [
  { id: 1, name: "Aero Wireless", price: 299, cat: "Audio", img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500" },
  { id: 2, name: "Solis Watch", price: 199, cat: "Wear", img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500" },
  { id: 3, name: "Keychron K2", price: 159, cat: "Accessory", img: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=500" },
  { id: 4, name: "Leather Case", price: 89, cat: "Office", img: "https://images.unsplash.com/photo-1524289286702-f07229da36f5?w=500" },
  { id: 5, name: "Pro Mouse", price: 129, cat: "Accessory", img: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500" },
  { id: 6, name: "Desk Mat", price: 49, cat: "Office", img: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500" },
  { id: 7, name: "Aero Wireless", price: 299, cat: "Audio", img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500" },
  { id: 8, name: "Solis Watch", price: 199, cat: "Wear", img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500" },
  { id: 9, name: "Keychron K2", price: 159, cat: "Accessory", img: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=500" },
  { id: 10, name: "Leather Case", price: 89, cat: "Office", img: "https://images.unsplash.com/photo-1524289286702-f07229da36f5?w=500" },
  { id: 11, name: "Pro Mouse", price: 129, cat: "Accessory", img: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500" },
  { id: 12, name: "Desk Mat", price: 49, cat: "Office", img: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500" },
];

export default function ModernPOS() {
  const navigate = useNavigate();
  const localStorageKey = "ecom-dashboard";
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [isCartFullView, setIsCartFullView] = useState(false);
  const currency = "K";
  const filteredProducts = PRODUCTS.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.cat.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    const getLocalCart = () => {
      const localCart = JSON.parse(localStorage.getItem(localStorageKey));
      if(localCart){
        setCart(localCart);
      }
      return;
    }

    getLocalCart();
  }, []);
  useEffect(() => {
    localStorage.setItem(localStorageKey, JSON.stringify(cart));
  }, [cart]);

  const addToCart = (p) => {
    setCart(prev => {
      const exists = prev.find(i => i.id === p.id);
      if (exists) return prev.map(i => i.id === p.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...p, qty: 1 }];
    });

  };

  const updateQty = (id, delta) => {
    setCart(prev => prev.map(i => 
      i.id === id ? { ...i, qty: Math.max(0, i.qty + delta) } : i
    ).filter(i => i.qty > 0));
  };

  const removeFromCart = (id) => setCart(prev => prev.filter(i => i.id !== id));
  
  const total = cart.reduce((acc, i) => acc + (i.price * i.qty), 0);
  const cartCount = cart.reduce((acc, i) => acc + i.qty, 0);

  return (
    <div className="pos-wrapper">
      <Sidebar active={"home"} setIsCartFullView={setIsCartFullView} cartItems={cart.length}/>

      <main className="main-hub">
        <header className="hub-header">
          <div className="search-container">
            <Search size={18} className="s-icon"/>
            <input 
              type="text" 
              placeholder="Search..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="header-meta">
            <button className="notif-btn"><Bell size={20} /><span></span></button>
            <div className="avatar-wrapper">
              <img src="https://i.pravatar.cc/150?u=a" alt="profile" className="avatar"/>
            </div>
          </div>
        </header>

        <section className="hero-section">
          <h1>New Drops <span className="text-accent">/ 2026</span></h1>
          <p>The future of workspace essentials.</p>
        </section>

        <div className="items-grid">
          {filteredProducts.map(p => (
            <div className="item-card" key={p.id} onClick={() => addToCart(p)}>
              <div className="item-img">
                <img src={p.img} alt={p.name} />
                <div className="item-overlay"><Plus size={28}/></div>
              </div>
              <div className="item-details">
                <div className='product-det-flex'>
                  <div>
                    <span className="item-cat">{p.cat}</span>
                    <h3>{p.name}</h3>
                  </div>
                  <div>
                    <div className='preview-btn'>Preview</div>
                  </div>
                </div>
                <span className="item-price">{currency}{p.price}</span>
              </div>
            </div>
          ))}
        </div>
      </main>

      <button className={`cart-fab ${cartCount > 0 ? 'active' : ''}`} onClick={() => {
        setIsCartFullView(true);
      }}>
        <ShoppingBag size={24}/>
        <span>{cartCount}</span>
      </button>

      <aside className={`cart-drawer ${isCartOpen ? 'open' : ''}`}>
        <div className="drawer-inner">
          <div className="drawer-header">
            <h2>Basket</h2>
            <button className="close-drawer" onClick={() => setIsCartOpen(false)}><X size={18}/></button>
          </div>
          
          <div className="drawer-items">
            {cart.map(i => (
              <div className="mini-item" key={i.id}>
                <img src={i.img} alt="" />
                <div className="mini-info">
                  <h4>{i.name}</h4>
                  <div className="qty-controls">
                    <button onClick={(e) => { e.stopPropagation(); updateQty(i.id, -1); }}><Minus size={14}/></button>
                    <span>{i.qty}</span>
                    <button onClick={(e) => { e.stopPropagation(); updateQty(i.id, 1); }}><Plus size={14}/></button>
                  </div>
                </div>
                <div className="mini-price-box">
                  <p>{currency}{(i.price * i.qty).toLocaleString()}</p>
                  <button className="remove-btn" onClick={() => removeFromCart(i.id)}><Trash2 size={14}/></button>
                </div>
              </div>
            ))}
          </div>

          <div className="drawer-footer">
            <div className="total-box">
              <span className="label">Total</span>
              <h3 className="amount">{currency}{total.toLocaleString()}</h3>
            </div>
            <button className="pay-now-btn" onClick={() => setIsCartFullView(true)}>
              Pay Now <ArrowRight size={18}/>
            </button>

            {isCartFullView && (
              <FullCart 
                cart={cart} 
                updateQty={updateQty} 
                removeFromCart={removeFromCart} 
                setIsCartFullView={setIsCartFullView}
                currency={currency}
              />
            )}

          </div>
        </div>
      </aside>
    </div>
  );
}