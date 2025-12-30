import "./Contact.css";

function Contact() {

const message = () => {
  alert ("Your message send")
  

}

  return (
    <div className="contact">
      <h1>Contact Us</h1>

      <div className="contact-box">
        <input type="text" placeholder="Your Name" />
        <input type="email" placeholder="Email" />
        <textarea placeholder="Message"></textarea>
        <button onClick={()=>message()}>Send</button>
      </div>
    </div>
  );
}

export default Contact;
