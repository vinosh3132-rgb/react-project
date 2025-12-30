import { useState } from 'react';
import './Card.css';
import images from '../assets/bikeimage.jpg';


function Card({cart,setCart,removeItem}) {

 const increaseQty = (index) => {
    const newCart = [...cart];
    newCart[index].qty += 1;
    setCart(newCart);
  };

  const decreaseQty = (index) => {
    const newCart = [...cart];
    if (newCart[index].qty > 1) {
      newCart[index].qty -= 1;
      setCart(newCart);
    }
  };
   





  return (
    <div className='cart-page'>
      <h1>Card items</h1>

      
      {/* <div className='box'>
      <input type='text' placeholder='Model Name'/>
      <input type='text' placeholder='Color Name'/>
      
      <button className='box1'>Add</button>
      </div> */}

      {cart.length === 0 && <p style={{fontSize: '20px',textAlign: 'center',padding:'30px 0 30px 0'}}>No Items Cart</p>}

       {cart.map((bike, index) => (
        <div className="cart-card" key={index}>

          <img src={images} alt={bike.model} />

          <div className="cart-details">
            <h3>{bike.model}</h3>
            <p>Color: {bike.color}</p>
            <p>Price: ₹{bike.price}</p>

            <div className="qty-box">
              <button onClick={() => decreaseQty(index)}>-</button>
              <span>{bike.qty}</span>
              <button onClick={() => increaseQty(index)}>+</button>
            </div>

            <h4>Total: ₹{bike.price * bike.qty}</h4>

            <button className="remove-btn" onClick={() => removeItem(index)}>
              Remove
            </button>
          </div>

        </div>
      ))}
    </div>
  );
}

export default Card;









