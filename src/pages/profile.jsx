import React, { useState } from 'react';
import { 
  ArrowLeft, User, MapPin, CreditCard, Camera, 
  Mail, Phone, ShieldCheck, Plus, MoreVertical 
} from 'lucide-react';
import '../ProfilePage.css';
import { useNavigate } from "react-router-dom";

export default function ProfilePage({ onBack }) {
  const [activeTab, setActiveTab] = useState('personal');
  const navigate = useNavigate();

  return (
    <div className="profile-page-root">
      <nav className="top-bar">
        <div className="top-bar-inner">
          <button className="back-trigger" onClick={()=>{
            navigate("/");
          }}>
            <ArrowLeft size={20} />
          </button>
          <div className="top-bar-title">
            <h1>Account Settings</h1>
            <p>Manage your profile and security</p>
          </div>
          <div className="top-bar-actions">
            <button className="icon-btn-ghost"><MoreVertical size={20}/></button>
          </div>
        </div>
      </nav>

      <div className="profile-container">
        <section className="profile-hero-section">
          <div className="avatar-container">
            <img src="https://i.pravatar.cc/150?u=12" alt="Profile" />
            <button className="upload-badge"><Camera size={14}/></button>
          </div>
          <div className="hero-text">
            <h2>Alex Mambo</h2>
            <span className="badge-verified"><ShieldCheck size={12}/> Verified Profile</span>
          </div>
        </section>

        {/* 3. SEGMENTED TABS (Always Visible) */}
        <div className="segmented-tabs-wrapper">
          <div className="tabs-list">
            <button className={activeTab === 'personal' ? 'active' : ''} onClick={() => setActiveTab('personal')}>
              <User size={18}/> <span>Personal</span>
            </button>
            <button className={activeTab === 'address' ? 'active' : ''} onClick={() => setActiveTab('address')}>
              <MapPin size={18}/> <span>Address</span>
            </button>
            <button className={activeTab === 'payment' ? 'active' : ''} onClick={() => setActiveTab('payment')}>
              <CreditCard size={18}/> <span>Payment</span>
            </button>
            <div className={`tab-pill-bg ${activeTab}`}></div>
          </div>
        </div>

        {/* 4. MAIN CONTENT PANEL */}
        <main className="content-panel">
          {activeTab === 'personal' && (
            <div className="form-layout animate-fade">
              <div className="input-row">
                <div className="input-item">
                  <label>Full Name</label>
                  <input type="text" defaultValue="Alex Mambo" />
                </div>
                <div className="input-item">
                  <label>Display Name</label>
                  <input type="text" defaultValue="alexmambo_26" />
                </div>
              </div>
              <div className="input-item">
                <label>Email Address</label>
                <div className="icon-input">
                  <Mail size={16} />
                  <input type="email" defaultValue="alex@hub.com" />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'address' && (
            <div className="form-layout animate-fade">
              <div className="input-item">
                <label>Street Address</label>
                <input type="text" placeholder="Plot 10, Great East Road" />
              </div>
              <div className="input-row">
                <div className="input-item">
                  <label>City</label>
                  <input type="text" defaultValue="Lusaka" />
                </div>
                <div className="input-item">
                  <label>Postal Code</label>
                  <input type="text" defaultValue="10101" />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'payment' && (
            <div className="payment-layout animate-fade">
              {/* Premium Card UI */}
              <div className="visa-card">
                <div className="card-inner">
                  <div className="card-top">
                    <div className="chip"></div>
                    <span className="card-type">VISA</span>
                  </div>
                  <div className="card-number">
                    <span>4412</span> <span>8800</span> <span>2214</span> <span>8821</span>
                  </div>
                  <div className="card-bottom">
                    <div className="c-holder">
                      <p>Card Holder</p>
                      <h5>ALEX MAMBO</h5>
                    </div>
                    <div className="c-expiry">
                      <p>Expires</p>
                      <h5>12/28</h5>
                    </div>
                  </div>
                </div>
              </div>

              <div className="payment-list">
                <button className="add-method-btn">
                  <div className="p-icon"><Plus size={20}/></div>
                  <div className="p-text">
                    <strong>Add Payment Method</strong>
                    <span>Securely add a new card or wallet</span>
                  </div>
                </button>
              </div>
            </div>
          )}
        </main>

        <footer className="form-footer">
          <button className="btn-save">Save All Changes</button>
        </footer>
      </div>
    </div>
  );
}