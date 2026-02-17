import React, { useState, useMemo } from 'react';
import { 
  ArrowLeft, Search, Filter, Download, ChevronRight, 
  Wallet, ArrowUpRight, ArrowDownLeft, MoreHorizontal, X
} from 'lucide-react';
import '../Transaction.css';
import { useNavigate } from "react-router-dom";

const TRX_DATA = [
  { id: "TX9902", shop: "Apple Store", date: "Feb 15, 2026", amount: -1299.00, status: "Success", cat: "Tech" },
  { id: "TX9901", shop: "Zambia Airways", date: "Feb 12, 2026", amount: -450.00, status: "Success", cat: "Travel" },
  { id: "TX9900", shop: "Refund: Keychron", date: "Feb 10, 2026", amount: 159.00, status: "Refunded", cat: "Gadgets" },
  { id: "TX9899", shop: "Amazon.com", date: "Feb 08, 2026", amount: -89.50, status: "Success", cat: "Office" },
  { id: "TX9898", shop: "Starbucks", date: "Feb 08, 2026", amount: -12.00, status: "Success", cat: "Food" },
  { id: "TX9897", shop: "Freelance Pay", date: "Feb 05, 2026", amount: 2500.00, status: "Success", cat: "Income" },
];

export default function UserTransactions({ onBack, onSelectTransaction }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCat, setActiveCat] = useState("All");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const navigate = useNavigate();
  
  const currency = "K";
  const categories = ["All", "Tech", "Travel", "Gadgets", "Office", "Food", "Income"];

  const filteredData = useMemo(() => {
    return TRX_DATA.filter(t => {
      const matchesSearch = t.shop.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            t.id.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCat = activeCat === "All" || t.cat === activeCat;
      return matchesSearch && matchesCat;
    });
  }, [searchTerm, activeCat]);

  const spending = filteredData.filter(t => t.amount < 0).reduce((acc, t) => acc + t.amount, 0);
  const income = filteredData.filter(t => t.amount > 0).reduce((acc, t) => acc + t.amount, 0);

  return (
    <div className="trx-page-wrapper">
      <nav className="trx-nav">
        <div className="nav-left">
          <div className="back-trigger" onClick={()=>{
            navigate("/");
          }}><ArrowLeft size={20}/></div>
          <div>Transactions</div>
        </div>
        <div className="nav-right">
          <div className="search-pill">
            <Search size={16} className="s-icon"/>
            <input 
              type="text" 
              placeholder="Search by product name..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && <X size={14} className="clear-icon" onClick={() => setSearchTerm("")} />}
          </div>
          {/* <button className="export-btn"><Download size={18}/> <span>Export</span></button> */}
        </div>
      </nav>

      <div className="trx-content-layout">
        <aside className="trx-insights">
          <div className="balance-card">
            <div className="card-glass"></div>
            <p>Available Balance</p>
            <h2>{currency}24,500.00</h2>
            <div className="card-footer">
              <span>**** 8821</span>
              <Wallet size={20}/>
            </div>
          </div>

          <div className="mini-stats">
            <div className="m-stat">
              <div className="m-icon up"><ArrowUpRight size={16}/></div>
              <div><p>Income</p><strong>{currency}{income.toLocaleString()}</strong></div>
            </div>
            <div className="m-stat">
              <div className="m-icon down"><ArrowDownLeft size={16}/></div>
              <div><p>Spending</p><strong>{currency}{Math.abs(spending).toLocaleString()}</strong></div>
            </div>
          </div>

          <div className="cat-filter-box">
            <h4>Categories</h4>
            <div className="cat-list">
              {categories.map(c => (
                <button 
                  key={c} 
                  className={`cat-item ${activeCat === c ? 'active' : ''}`}
                  onClick={() => setActiveCat(c)}
                >
                  {c}
                  {activeCat === c && <div className="dot" />}
                </button>
              ))}
            </div>
          </div>
        </aside>

        <main className="trx-main-feed">
          <div className="feed-header">
            <h3>{activeCat} Transactions ({filteredData.length})</h3>
            <button className="filter-trigger" onClick={() => setIsFilterOpen(!isFilterOpen)}>
              <Filter size={16}/> Filter
            </button>
          </div>

          <div className="trx-list">
            {filteredData.length > 0 ? (
              filteredData.map((t) => (
                <div key={t.id} className="trx-row" onClick={() => onSelectTransaction(t)}>
                  <div className="trx-brand">
                    <div className="brand-logo">{t.shop.charAt(0)}</div>
                    <div className="brand-details">
                      <h4>{t.shop}</h4>
                      <p>{t.cat} • {t.date}</p>
                    </div>
                  </div>
                  
                  <div className="trx-status-cell">
                     <span className={`status-dot ${t.status.toLowerCase()}`}></span>
                     {t.status}
                  </div>

                  <div className="trx-amount-cell">
                    <h4 className={t.amount > 0 ? 'positive' : ''}>
                      {t.amount > 0 ? '+' : ''}{currency}{Math.abs(t.amount).toLocaleString()}
                    </h4>
                    <ChevronRight size={18} className="row-chevron"/>
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-search">
                <p>No transactions found matching "{searchTerm}"</p>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}