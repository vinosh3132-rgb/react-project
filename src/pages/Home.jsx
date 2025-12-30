import image1 from "../assets/bike2image.jpg";
import "./Home.css";

function Home() {
  return (
    <div className="home">
      <img src={image1} alt="bike" className="home-img" />

      <div className="home-content">
        <h1>Welcome to Bike Store</h1>
        <p>Find your dream bike with best price and quality.</p>
        <button>Explore Bikes</button>
      </div>
    </div>
  );
}

export default Home;
