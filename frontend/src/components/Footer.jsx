import React from 'react';
import { Hotel, Heart, Phone, Mail, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-stone-900 text-stone-300 pt-16 pb-8 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-white shadow-md">
                <Hotel className="w-5 h-5" />
              </div>
              <span className="font-serif text-2xl font-bold tracking-wider text-white">
                RK<span className="text-amber-500">-HOTEL</span>
              </span>
            </div>
            <p className="text-stone-400 text-sm leading-relaxed">
              Experience the pinnacle of hospitality, fine dining, and relaxation at RK-Hotel.
            </p>
          </div>
          <div>
            <h4 className="text-white font-serif font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-stone-400">
              <li><Link to="/" className="hover:text-amber-400 transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-amber-400 transition-colors">About Us</Link></li>
              <li><Link to="/prices" className="hover:text-amber-400 transition-colors">Pricing</Link></li>
              <li><Link to="/services" className="hover:text-amber-400 transition-colors">Services</Link></li>
              <li><Link to="/gellary" className="hover:text-amber-400 transition-colors">Gallery</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-serif font-semibold text-lg mb-4">Room Categories</h4>
            <ul className="space-y-2 text-sm text-stone-400">
              <li><Link to="/category/batchelor" className="hover:text-amber-400 transition-colors">Bachelor Rooms</Link></li>
              <li><Link to="/category/couple" className="hover:text-amber-400 transition-colors">Couple Suites</Link></li>
              <li><Link to="/category/family" className="hover:text-amber-400 transition-colors">Family Suites</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-serif font-semibold text-lg mb-4">Contact Info</h4>
            <ul className="space-y-3 text-sm text-stone-400">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-500" />
                <span>+91 9153832633</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-500" />
                <span>rupasingh10456@gmail.com</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-500" />
                <span>Maharashtra Pune Undri India</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-stone-800 text-center text-xs text-stone-500 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} RK-Hotel. All rights reserved.</p>
          <p className="flex items-center gap-1 justify-center">
            Crafted with <Heart className="w-3.5 h-3.5 text-amber-500 fill-amber-500" /> for luxury experiences
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
