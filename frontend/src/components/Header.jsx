import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Hotel,
  ChevronDown,
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  Sparkles,
  Heart,
  Users,
  User,
  CalendarCheck,
  ArrowRight,
  Clock,
} from "lucide-react";

const Header = () => {
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileCategoryOpen, setIsMobileCategoryOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const categoryRef = useRef(null);
  const location = useLocation?.() || { pathname: "/" };

  // Scroll detection for sticky navbar shadow/elevation
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Click outside to close category dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (categoryRef.current && !categoryRef.current.contains(event.target)) {
        setIsCategoryOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close menus on route change or Escape key
  useEffect(() => {
    setIsCategoryOpen(false);
    setIsMobileMenuOpen(false);
    setIsMobileCategoryOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsCategoryOpen(false);
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const categories = [
    {
      title: "Bachelor Rooms",
      desc: "Modern, vibrant spaces crafted for solo travelers & friends getaway",
      path: "/category/batchelor",
      icon: User,
      badge: "Best Value",
      gradient: "from-blue-500/20 to-indigo-500/20",
      iconColor: "text-blue-600",
      badgeColor: "bg-blue-100 text-blue-800 border-blue-200",
    },
    {
      title: "Couple Deluxe Suites",
      desc: "Romantic ambiance with scenic views, jacuzzi & candlelight setup",
      path: "/category/couple",
      icon: Heart,
      badge: "Most Popular",
      gradient: "from-rose-500/20 to-pink-500/20",
      iconColor: "text-rose-600",
      badgeColor: "bg-rose-100 text-rose-800 border-rose-200",
    },
    {
      title: "Family Luxury Suites",
      desc: "Spacious interconnected suites with living lounge & kids amenities",
      path: "/category/family",
      icon: Users,
      badge: "Spacious",
      gradient: "from-amber-500/20 to-orange-500/20",
      iconColor: "text-amber-600",
      badgeColor: "bg-amber-100 text-amber-800 border-amber-200",
    },
  ];

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Pricing", path: "/prices" },
    { name: "Services", path: "/services" },
    { name: "Gallery", path: "/gellary" },
    { name: "Login", path: "/login" },
  ];

  const isCurrentActive = (path) => location.pathname === path;
  const isCategoryActive = location.pathname.startsWith("/category");

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300">
      {/* 1. TOP ANNOUNCEMENT & CONTACT BAR */}
      <div className="bg-gradient-to-r from-stone-900 via-stone-800 to-stone-900 text-stone-300 text-xs py-2 px-4 border-b border-stone-700/50">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          {/* Left: Contact Info */}
          <div className="flex items-center space-x-6 flex-wrap">
            <a
              href="tel:+919153832633"
              className="flex items-center gap-1.5 hover:text-amber-400 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-amber-500" />
              <span className="font-medium">+91 9153832633</span>
            </a>
            <a
              href="mailto:rupasingh10456@gmail.com"
              className="hidden sm:flex items-center gap-1.5 hover:text-amber-400 transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-amber-500" />
              <span>rupasingh10456@gmail.com</span>
            </a>
            <div className="hidden md:flex items-center gap-1.5 text-stone-400">
              <MapPin className="w-3.5 h-3.5 text-amber-500" />
              <span>Maharashtra Pune Undri India</span>
            </div>
          </div>

          {/* Right: Badge & Timings */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center gap-1 text-stone-400">
              <Clock className="w-3.5 h-3.5 text-amber-500" />
              <span>24/7 Concierge Support</span>
            </div>
            <span className="hidden sm:inline-block px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/30 font-medium text-[11px]">
              ⭐ 5-Star Luxury Experience
            </span>
          </div>
        </div>
      </div>

      {/* 2. MAIN NAVBAR */}
      <div
        className={`w-full transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-md py-3 border-b border-stone-200/80"
            : "bg-white py-4 border-b border-stone-100 shadow-sm"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 rounded-lg p-1"
          >
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-500 via-amber-600 to-amber-700 flex items-center justify-center text-white shadow-lg shadow-amber-500/25 group-hover:scale-105 transition-transform duration-300">
              <Hotel className="w-6 h-6" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-2xl font-bold tracking-wider text-stone-900 group-hover:text-amber-700 transition-colors">
                RK<span className="text-amber-600">-HOTEL</span>
              </span>
              <span className="text-[10px] uppercase font-semibold tracking-[0.25em] text-amber-700/80 -mt-1">
                Luxury Stays & Suites
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1">
            {/* Home */}
            <Link
              to="/"
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                isCurrentActive("/")
                  ? "text-amber-700 bg-amber-50/80 font-bold"
                  : "text-stone-700 hover:text-amber-700 hover:bg-stone-50"
              }`}
            >
              Home
            </Link>

            {/* About */}
            <Link
              to="/about"
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                isCurrentActive("/about")
                  ? "text-amber-700 bg-amber-50/80 font-bold"
                  : "text-stone-700 hover:text-amber-700 hover:bg-stone-50"
              }`}
            >
              About Us
            </Link>

            {/* Category Dropdown (Click to Open) */}
            <div className="relative" ref={categoryRef}>
              <button
                type="button"
                id="category-menu-button"
                onClick={() => setIsCategoryOpen((prev) => !prev)}
                aria-expanded={isCategoryOpen}
                aria-haspopup="true"
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-amber-500/40 ${
                  isCategoryOpen || isCategoryActive
                    ? "text-amber-700 bg-amber-50 shadow-sm border border-amber-200/60"
                    : "text-stone-700 hover:text-amber-700 hover:bg-stone-50"
                }`}
              >
                <span>Categories</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-300 text-amber-600 ${
                    isCategoryOpen ? "rotate-180 text-amber-700" : ""
                  }`}
                />
              </button>

              {/* Dropdown Menu Card */}
              {isCategoryOpen && (
                <div
                  className="absolute left-1/2 -translate-x-1/2 mt-3 w-96 rounded-2xl bg-white/95 backdrop-blur-xl border border-stone-200 shadow-2xl shadow-stone-900/15 p-3 z-50 animate-in fade-in zoom-in-95 duration-200"
                  role="menu"
                  aria-orientation="vertical"
                  aria-labelledby="category-menu-button"
                >
                  <div className="px-3 py-2 border-b border-stone-100 flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-stone-500">
                      Explore Room Categories
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">
                      <Sparkles className="w-3 h-3" /> 3 Suites
                    </span>
                  </div>

                  <div className="mt-2 space-y-1.5">
                    {categories.map((cat) => {
                      const Icon = cat.icon;
                      const isActive = location.pathname === cat.path;

                      return (
                        <Link
                          key={cat.title}
                          to={cat.path}
                          onClick={() => setIsCategoryOpen(false)}
                          className={`group flex items-start gap-3.5 p-3 rounded-xl transition-all duration-200 ${
                            isActive
                              ? "bg-amber-50 border border-amber-200/80 shadow-xs"
                              : "hover:bg-stone-50/90 border border-transparent hover:border-stone-200/60"
                          }`}
                        >
                          <div
                            className={`w-10 h-10 rounded-lg bg-gradient-to-br ${cat.gradient} flex items-center justify-center shrink-0 mt-0.5 group-hover:scale-110 transition-transform duration-200`}
                          >
                            <Icon className={`w-5 h-5 ${cat.iconColor}`} />
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2">
                              <h4 className="text-sm font-bold text-stone-900 group-hover:text-amber-700 transition-colors">
                                {cat.title}
                              </h4>
                              <span
                                className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${cat.badgeColor}`}
                              >
                                {cat.badge}
                              </span>
                            </div>
                            <p className="text-xs text-stone-500 mt-1 line-clamp-2 leading-relaxed">
                              {cat.desc}
                            </p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>

                  {/* Dropdown Footer CTA */}
                  <div className="mt-2 pt-2 border-t border-stone-100 px-2">
                    <Link
                      to="/services"
                      onClick={() => setIsCategoryOpen(false)}
                      className="flex items-center justify-between text-xs font-semibold text-amber-700 hover:text-amber-800 p-2 rounded-lg hover:bg-amber-50 transition-colors"
                    >
                      <span>Explore all hotel facilities & services</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Other Nav Items */}
            {navLinks.slice(2).map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                  isCurrentActive(item.path)
                    ? "text-amber-700 bg-amber-50/80 font-bold"
                    : "text-stone-700 hover:text-amber-700 hover:bg-stone-50"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Right CTA Button & Mobile Toggle */}
          <div className="flex items-center space-x-3">
            <Link
              to="/prices"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-600 via-amber-700 to-amber-800 text-white text-sm font-semibold shadow-lg shadow-amber-600/25 hover:shadow-amber-600/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>Book A Stay</span>
            </Link>

            {/* Mobile Menu Button */}
            <button
              type="button"
              id="mobile-menu-toggle"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle Navigation Menu"
              className="lg:hidden p-2 rounded-xl text-stone-700 hover:text-amber-700 hover:bg-stone-100 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-colors"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* 3. MOBILE RESPONSIVE DRAWER */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-stone-200 px-4 pt-3 pb-6 space-y-3 animate-in slide-in-from-top-2 duration-200 shadow-xl">
            <div className="space-y-1">
              <Link
                to="/"
                className={`block px-4 py-2.5 rounded-xl text-base font-semibold ${
                  isCurrentActive("/")
                    ? "bg-amber-50 text-amber-700 font-bold"
                    : "text-stone-700 hover:bg-stone-50"
                }`}
              >
                Home
              </Link>

              <Link
                to="/about"
                className={`block px-4 py-2.5 rounded-xl text-base font-semibold ${
                  isCurrentActive("/about")
                    ? "bg-amber-50 text-amber-700 font-bold"
                    : "text-stone-700 hover:bg-stone-50"
                }`}
              >
                About Us
              </Link>

              {/* Mobile Category Accordion Toggle */}
              <div>
                <button
                  type="button"
                  onClick={() => setIsMobileCategoryOpen((prev) => !prev)}
                  className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-base font-semibold text-stone-700 hover:bg-stone-50"
                >
                  <span>Categories</span>
                  <ChevronDown
                    className={`w-4 h-4 text-amber-600 transition-transform duration-200 ${
                      isMobileCategoryOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isMobileCategoryOpen && (
                  <div className="pl-3 pr-2 py-2 mt-1 space-y-2 bg-stone-50/80 rounded-xl border border-stone-100">
                    {categories.map((cat) => {
                      const Icon = cat.icon;
                      return (
                        <Link
                          key={cat.title}
                          to={cat.path}
                          className="flex items-center gap-3 p-2.5 rounded-lg bg-white border border-stone-200/70 hover:border-amber-300 transition-all"
                        >
                          <div
                            className={`w-8 h-8 rounded-md bg-gradient-to-br ${cat.gradient} flex items-center justify-center shrink-0`}
                          >
                            <Icon className={`w-4 h-4 ${cat.iconColor}`} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-bold text-stone-800">
                                {cat.title}
                              </span>
                              <span
                                className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${cat.badgeColor}`}
                              >
                                {cat.badge}
                              </span>
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>

              <Link
                to="/prices"
                className={`block px-4 py-2.5 rounded-xl text-base font-semibold ${
                  isCurrentActive("/prices")
                    ? "bg-amber-50 text-amber-700 font-bold"
                    : "text-stone-700 hover:bg-stone-50"
                }`}
              >
                Pricing
              </Link>

              <Link
                to="/services"
                className={`block px-4 py-2.5 rounded-xl text-base font-semibold ${
                  isCurrentActive("/services")
                    ? "bg-amber-50 text-amber-700 font-bold"
                    : "text-stone-700 hover:bg-stone-50"
                }`}
              >
                Services
              </Link>

              <Link
                to="/gellary"
                className={`block px-4 py-2.5 rounded-xl text-base font-semibold ${
                  isCurrentActive("/gellary")
                    ? "bg-amber-50 text-amber-700 font-bold"
                    : "text-stone-700 hover:bg-stone-50"
                }`}
              >
                Gallery
              </Link>

              <Link
                to="/login"
                className={`block px-4 py-2.5 rounded-xl text-base font-semibold ${
                  isCurrentActive("/login")
                    ? "bg-amber-50 text-amber-700 font-bold"
                    : "text-stone-700 hover:bg-stone-50"
                }`}
              >
                Login
              </Link>
            </div>

            {/* Mobile Book Button & Contact */}
            <div className="pt-3 border-t border-stone-200 space-y-3">
              <Link
                to="/prices"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-amber-600 to-amber-700 text-white font-bold text-sm shadow-md"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>Book A Stay</span>
              </Link>

              <div className="text-center text-xs text-stone-500 space-y-1">
                <p>📞 Call: +91 9153832633</p>
                <p>📍 Marine Drive Luxury Bay</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
