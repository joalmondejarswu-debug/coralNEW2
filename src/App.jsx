import React from 'react';
import { Routes, Route } from 'react-router-dom'; // Notice we removed BrowserRouter here
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './components/Home';
import AboutPage from './components/AboutPage';
import ContactPage from './components/ContactPage'; 
import AccommodationPage from './components/AccommodationPage';
import Gallery from './components/Gallery';
import RoomResultPage from './components/RoomResultPage';
import './App.css';

function App() {
  return (
    <div className="App">
      <Navbar />
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} /> 
        <Route path="/accommodation" element={<AccommodationPage />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/rooms" element={<RoomResultPage />} />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;