import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Index from './pages/Index';
import About from './pages/About';
import Services from './pages/Services';
import Gellary from './pages/Gellary';
import Batchelor from './category/Batchelor';
import Couple from './category/Couple';
import Family from './category/Family';
import Login from './pages/Login';
import Prices from './pages/Prices';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/*" element={
          <div className="min-h-screen flex flex-col bg-stone-50 text-stone-800 font-sans antialiased selection:bg-amber-500 selection:text-white">
            <Header />
            <div className="flex-1">
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/about" element={<About />} />
                <Route path="/services" element={<Services />} />
                <Route path="/gellary" element={<Gellary />} />
                <Route path="/category/batchelor" element={<Batchelor />} />
                <Route path="/category/couple" element={<Couple />} />
                <Route path="/category/family" element={<Family />} />
                <Route path="/prices" element={<Prices />} />
                <Route path="/login" element={<Login />} />

              </Routes>
            </div>
            <Footer />
          </div>
        } />
      </Routes>
    </Router>
  );
}

export default App;