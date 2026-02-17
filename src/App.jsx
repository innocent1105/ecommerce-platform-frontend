import { Routes, Route } from "react-router-dom"
import './App.css';
import ProductScreen from "./pages/home"
import TransactionsScreen from "./pages/transactions";
import CartPage from "./pages/cartPage";
import ProfilePage from "./pages/profile";
import Product from "./pages/product";
function App() {
  return (
    <Routes>
      <Route path="/" element={<ProductScreen />} />
      <Route path="/transactions" element={<TransactionsScreen />} />
      <Route path="/cart" element={<CartPage />} />
      <Route path="/profile" element={<ProfilePage />} />
      <Route path="/product/:id" element={<Product />} />
    </Routes>
  )
}

export default App
