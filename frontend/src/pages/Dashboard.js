import React, { useState, useEffect } from "react";
import axios from "axios";

function Dashboard() {
  const [medicines, setMedicines] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/medicines")
      .then((res) => setMedicines(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="page-fade">
      <h1>Medicine Inventory</h1>
      <table border="1" className="medicine-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Quantity</th>
            <th>Expiry Date</th>
          </tr>
        </thead>
        <tbody>
          {medicines.map((med, index) => (
            <tr key={index}>
              <td>{med.name}</td>
              <td>{med.quantity}</td>
              <td>{med.expiry_date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default Dashboard;