import React, { useState } from "react";
import axios from "axios";

function AddMedicine() {
  const [formData, setFormData] = useState({ name: "", quantity: "", expiry_date: "" });

  const handleChange = (e) => {
   
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
   
    axios.post("http://localhost:5000/add-medicine", formData)
      .then(() => {
        alert("Stock Updated Successfully!");
        
        setFormData({ name: "", quantity: "", expiry_date: "" });
      })
      .catch((err) => {
        console.error(err);
        alert("Error adding data. Check if backend is running!");
      });
  };

  return (
    <div className="form-container">
      <h2>Add New Medicine</h2>
      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <label>Medicine Name</label>
          <input name="name" value={formData.name} placeholder="e.g. Panadol" onChange={handleChange} required />
        </div>
        <div className="input-group">
          <label>Quantity</label>
          <input name="quantity" value={formData.quantity} type="number" placeholder="0" onChange={handleChange} required />
        </div>
        <div className="input-group">
          <label>Expiry Date</label>
          <input name="expiry_date" value={formData.expiry_date} type="date" onChange={handleChange} required />
        </div>
        <button type="submit" className="purple-btn">Save Item</button>
      </form>
    </div>
  );
}
export default AddMedicine;