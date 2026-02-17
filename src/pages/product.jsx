import React, { useState } from 'react';
import { 
  ArrowLeft, ShoppingBag, Heart, Share2, 
  Star, ShieldCheck, Truck, ChevronRight, Minus, Plus 
} from 'lucide-react';
import '../ProductScreen.css';
import { useNavigate } from "react-router-dom";

const PRODUCT = {
  name: "Aero Wireless Headphones",
  price: 2999,
  images: [
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000",
    "https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=1000",
    "https://images.unsplash.com/photo-1524678606370-a47ad25cb82a?auto=format&fit=crop&w=1000",
    "https://images.unsplash.com/photo-1524678606370-a47ad25cb82a?auto=format&fit=crop&w=1000",
    "https://images.unsplash.com/photo-1524678606370-a47ad25cb82a?auto=format&fit=crop&w=1000",
    "https://images.unsplash.com/photo-1524678606370-a47ad25cb82a?auto=format&fit=crop&w=1000",
    "https://images.unsplash.com/photo-1524678606370-a47ad25cb82a?auto=format&fit=crop&w=1000",
  ]
};

export default function ProductScreen({ onBack }) {
  const navigate = useNavigate();
  const [activeImg, setActiveImg] = useState(PRODUCT.images[0]);
  const [qty, setQty] = useState(1);
  const currency = "K";

  return (
    <div className="product-page">
      <nav className="p-header">
        <button onClick={()=>{
            if (window.history.length > 1) {
                navigate(-1);
            } else {
                navigate("/", { replace: true });
            }        
        }} className="p-icon-btn"><ArrowLeft size={22}/></button>
        <div className="p-header-actions">
          <button className="p-icon-btn"><Share2 size={20}/></button>
          <button className="p-icon-btn"><Heart size={20}/></button>
        </div>
      </nav>

      <div className="p-layout">
       <section className="p-gallery">
            <div className="p-main-view">
                <img src={activeImg} alt="Hero" className="fade-in" key={activeImg} />
            </div>
            
            <div className="p-thumbs">
                <div className='images-flow'>
                {PRODUCT.images.map((img, i) => (
                    <div 
                    key={i} 
                    className={`p-thumb ${activeImg === img ? 'active' : ''}`}
                    onClick={() => setActiveImg(img)}
                    >
                    <img src={img} alt="thumb" />
                    </div>
                ))}
                </div>
            </div>
        </section>

        <aside className="p-info">
          <div className="p-sticky-content">
            <div className="p-meta">
              <span className="p-tag">New Arrival</span>
              <div className="p-rating"><Star size={14} fill="currentColor"/> 4.9</div>
            </div>

            <h1 className="p-title">{PRODUCT.name}</h1>
            <p className="p-price">{currency}{PRODUCT.price.toLocaleString()}</p>

            <div className="p-description">
              <p>Experience studio-grade sound with the Aero Wireless. Designed for professionals, crafted for everyone. 40-hour battery life and adaptive ANC.</p>
            </div>

            <div className="p-actions-grid">
              <div className="p-qty-selector">
                <button onClick={() => setQty(Math.max(1, qty - 1))}><Minus size={16}/></button>
                <span>{qty}</span>
                <button onClick={() => setQty(qty + 1)}><Plus size={16}/></button>
              </div>
              <button className="p-buy-btn">
                Add to Bag <ChevronRight size={18}/>
              </button>
            </div>

            <div className="p-trust-badges">
              <div className="p-badge"><Truck size={18}/> <span>Free Delivery</span></div>
              <div className="p-badge"><ShieldCheck size={18}/> <span>Authentic</span></div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}