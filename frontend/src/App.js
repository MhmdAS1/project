import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import AddMedicine from './pages/AddMedicine';
import About from './pages/About';
import Contact from './pages/Contact';
import './App.css';


export const MessageContext = React.createContext();

function App() {
  const sharedMessage = "MediStock System v1.0 - Managing Health Essentials.";

  return (
    <div className="App">
      <Router>
        <MessageContext.Provider value={sharedMessage}>
          <NavBar />
          <div className="container">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/add" element={<AddMedicine />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </div>
          <Footer />
        </MessageContext.Provider>
      </Router>
    </div>
  );
}
export default App;