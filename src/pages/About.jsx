import "./About.css";

function About() {
  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      
      <h1>About Our Bike Store</h1>

      <p style={{ maxWidth: "700px", margin: "20px auto",color: "red", fontSize: "18px" }}>
        We are a trusted bike showroom offering the best bikes for daily travel,
        long rides, and racing. Our goal is to provide quality bikes at affordable prices.
      </p>

      <hr style={{ margin: "40px 0" }} />

      <h2 style={{color: "black"}}>Why Choose Us?</h2>

      <div style={{ display: "flex", justifyContent: "center", gap: "30px", flexWrap: "wrap" }}>
        
        <div id="boxstyle">
          <h3>Quality Bikes</h3>
          <p>Top brand bikes with excellent performance.</p>
        </div>

        <div id="boxstyle">
          <h3>Affordable Price</h3>
          <p>Best price with easy EMI options.</p>
        </div>

        <div id="boxstyle">
          <h3>Customer Support</h3>
          <p>24/7 support for all bike services.</p>
        </div>

      </div>

    </div>
  );
}



export default About;

