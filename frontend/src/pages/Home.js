import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="home-content">
      <h1>Welcome to MediStock</h1>
      <p>Your professional solution for medicine inventory management.</p>
      <Link to="/dashboard">
        <button className="purple-btn">View Inventory</button>
      </Link>
    </div>
  );
}
export default Home;