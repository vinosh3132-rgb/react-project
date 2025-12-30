import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Products from "./pages/Products";
import Contact from "./pages/Contact";
import Card from './pages/Card';
import { useState } from "react";
import './App.css';
function App() {
  // const [products,setProducts]=useState([ { id:1, model:"pulsar"},
  //   {id:2,model:"Royal enfield"},
  //   {id:3,model:"MT-15"},
  //   {id:4,model:"Yamaha"}]);

    const [cart,setCart]= useState([]);
    
    const removeItem = (index) => {
  setCart([
    ...cart.slice(0, index),
    ...cart.slice(index + 1)
  ]);
};

  return (
    <>
      <Navbar cart ={cart}/>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/About" element={<About />} />
        <Route path="/products" element={<Products
         cart={cart}
         setCart={setCart}
        />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/card" element={<Card   
        cart={cart}
         setCart={setCart}
         removeItem = {removeItem}
         />}/>
      </Routes>
    </>
  );
}

export default App;


