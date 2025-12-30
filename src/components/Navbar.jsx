import { Link } from "react-router-dom";
import "./Navbar.css";
import logo from "../assets/sell.png";
import { useState } from "react";

function Navbar({cart}) {

  // const[count,setCount]=useState("");

  // function plus(){
  //   setCount(count => count + 1);
  // }

  return (
    <nav className="navbar">
    
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/products">Products</Link>
        <Link to="/contact">Contact</Link>
      </div>

      
      <div className="nav-cart">
        <Link to="/card" className="cart-btn">
          Cart
          <img src={logo} alt="cart" /><span className="cart-count">{cart.length}</span>
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;

