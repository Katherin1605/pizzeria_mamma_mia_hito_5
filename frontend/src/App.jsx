import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Home from './pages/Home'
import Navbar from './componentes/Navbar'
import Footer from './componentes/Footer'
import Cart from './pages/Cart'
import { pizzaCart } from './assets/js/pizzas'
import Pizza from './pages/Pizza'
import Register from './pages/Register'
import Login from './pages/Login'
import Profile from './pages/Profile'
import NotFound from './pages/NotFound'
import './App.css'

const App = () => {
  const [cart, setCart] = useState(pizzaCart);

  // Función para agregar pizza al carrito
  const addToCart = (pizza) => {
    const existingItem = cart.find(item => item.id === pizza.id);
    
    if (existingItem) {
      // Si la pizza ya existe, aumentar la cantidad
      setCart(cart.map(item => 
        item.id === pizza.id 
          ? { ...item, count: item.count + 1 }
          : item
      ));
    } else {
      // Si es una pizza nueva, agregarla al carrito
      const newItem = {
        id: pizza.id,
        name: pizza.name,
        price: pizza.price,
        img: pizza.img,
        count: 1
      };
      setCart([...cart, newItem]);
    }
  };

  // Función para aumentar cantidad
  const increaseQuantity = (id) => {
    setCart(cart.map(item =>
      item.id === id ? { ...item, count: item.count + 1 } : item
    ));
  };

  // Función para disminuir cantidad
  const decreaseQuantity = (id) => {
    setCart(cart.map(item => {
      if (item.id === id) {
        if (item.count > 1) {
          return { ...item, count: item.count - 1 };
        } else {
          return null;
        }
      }
      return item;
    }).filter(item => item !== null));
  };

  return (
    <Router>
      <div className="App">
        <Navbar/>
        <Routes>
          <Route path="/" element={<Home addToCart={addToCart} />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/cart" element={
            <Cart 
              cart={cart}
              increaseQuantity={increaseQuantity}
              decreaseQuantity={decreaseQuantity}
            />
          } />
          <Route path="/pizza/p001" element={<Pizza />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/404" element={<NotFound />} />
          <Route path="*" element={<Navigate to="/404" replace />} />
        </Routes>
        <Footer/>
      </div>
    </Router>
  )
}

export default App
