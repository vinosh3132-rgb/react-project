import images from '../assets/bikeimage.jpg';
import './Products.css'

function Products({cart,setCart}) {
 const list=[
    { id:1,
      model:"pulsar",
    color:"White",
  price:50000,
  qty:1
 },
      {
        id:2,
        model:"Honda",
      color:"Black",
     price:80000,
    qty:1},
      {
        id:3,
        model:"MT-15",
        color:'Red', price:60000,qty:1
      },
      {
        id:4,
        model:"Yamaha",
        color: 'Blue', price:90000,qty:1
      }
 ]


 const addTocart = (bike) => {
  setCart([...cart, { ...bike, qty: 1 }]);
};


//  const deleteproduct = (id) => {
//   setProducts(products.filter(p=> p.id !== id));
//  }







  return (
     <div>
      <h1 style={{textAlign:"center",paddingBottom:"10px"}}>Bike Models</h1>

      <div className="card-container">
        {list.map((bike) => (
          <div className="card" key={bike.id}>
            <h3>{bike.id}</h3>
            <img src={images} alt="pulsar" width={"200px"} />
            <h3>{bike.model}</h3>
            <h3>{bike.color}</h3>
            <h3>price: ₹{bike.price}</h3>
            {/* <h3>{bike.qty}</h3> */}
            
            <p>Bikes are commonly used for daily transportation because they are fuel-efficient and easy to handle.</p>
            <button className='btn' onClick={()=> addTocart(bike)}>Add To Card</button>
            </div>
            
        ))}
      </div>
    </div>



    
  );
}

export default Products;