import { LayoutGrid, ShoppingBag, BarChart3, Users, Settings, Zap, Router } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate } from "react-router-dom";
const Sidebar = ({ active, setIsCartFullView, cartItems }) => {
  const [activeTab, setActiveTab] = useState(active);
  const navigate = useNavigate();
  const menuItems = [
    { id: 'home', icon: LayoutGrid },
    { id: 'cart', icon: ShoppingBag },
    { id: 'transactions', icon: BarChart3 },
    { id: 'profile', icon: Users },
  ];


  useEffect(()=>{
    if(activeTab){
      if(activeTab == "home"){
        navigate("/");
        return;
      }
      if(activeTab == "transactions"){
        navigate("/transactions");
        return;
      }
      if(activeTab == "profile"){
        navigate("/profile");
        return;
      }
    }
  }, [activeTab])

  return (
    <nav className="floating-dock">
      <div className="dock-logo"><Zap size={24} fill="currentColor"/></div>
      
      <div className="dock-links">
        {menuItems.map((item) => (
          <button 
            key={item.id}
            onClick={() => {
              if (item.id !== "cart") {
                setActiveTab(item.id);
              }else{
                setIsCartFullView(true);
              }
            }}
            className={`dock-item ${activeTab === item.id ? 'active' : ''} ${item.id == 'cart' && cartItems > 0 ? '' : ''}`}
          >
            {item.id == "cart" && cartItems > 0 && (
              <div className='cartItemsNumberWrapper'>
                <div className='cartItemsNumber'>
                  {item.id == 'cart' && cartItems > 0 ? cartItems : ''}
                </div>
              </div>
            )}
          
            <item.icon size={22}/>
          </button>
        ))}
      </div>

      <button 
        onClick={() => setActiveTab('settings')} 
        className={`dock-item settings ${activeTab === 'settings' ? 'active' : ''}`}
      >
        <Settings size={22}/>
      </button>
    </nav>
  );
};

export default Sidebar;