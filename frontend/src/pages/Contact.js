import React, { useState } from "react";

function Contact() {
  const [state, setState] = useState({ fname: "", email: "", message: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setState({ ...state, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message Received! \n" + JSON.stringify(state));
  };

  return (
    <div className="contact-section">
      <div className="contact-card">
        <h1>Contact MediStock</h1>
        <p>Have questions about inventory? Send us a message.</p>
        
        <form onSubmit={handleSubmit} className="contact-form">
          <div className="input-group">
            <label>Full Name</label>
            <input 
              name="fname" 
              placeholder="Enter your name" 
              type="text" 
              onChange={handleChange} 
              required 
            />
          </div>

          <div className="input-group">
            <label>Email Address</label>
            <input 
              name="email" 
              placeholder="Enter your email" 
              type="email" 
              onChange={handleChange} 
              required 
            />
          </div>

          <div className="input-group">
            <label>Message</label>
            <textarea
              rows="5"
              name="message"
              placeholder="How can we help you?"
              onChange={handleChange}
              required
            ></textarea>
          </div>

          <button type="submit" className="purple-btn">Send Message</button>
        </form>
      </div>
    </div>
  );
}

export default Contact;