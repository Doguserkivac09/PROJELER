import React, { useState, useEffect } from "react";
import logo from "../assets/tripora-logo.png";
import { Link, useLocation } from "react-router-dom";
import { useLanguage } from "../contexts/LanguageContext";
import { Menu, X } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHouse,
  faUtensils,
  faLocationDot,
  faBasketShopping,
  faHeartPulse,
} from "@fortawesome/free-solid-svg-icons";

const Navbar = () => {
  const { lang, changeLanguage, translate } = useLanguage();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const iconMap = {
    home: faHouse,
    restaurants: faUtensils,
    places: faLocationDot,
    shopping: faBasketShopping,
    health: faHeartPulse,
  };

  const navLinks = [
    { key: "home", path: "/" },
    { key: "restaurants", path: "/restaurants" },
    { key: "places", path: "/places" },
    { key: "shopping", path: "/shopping" },
    { key: "health", path: "/health" },
  ];

  const languages = [
    { code: "tr", name: "TR" },
    { code: "en", name: "EN" },
  ];

  const renderLink = (link, isMobile = false) => {
    const isActive = location.pathname === link.path;
    const base = `relative flex items-center gap-2 px-3 py-2 font-medium transition-all duration-300`;
    const normal = "text-white/90 hover:text-emerald-200 hover:scale-[1.05]";
    const active =
      "text-emerald-300 after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-full after:bg-gradient-to-r after:from-cyan-300 after:to-teal-400 after:rounded-full after:animate-pulse";

    return (
      <Link
        key={link.key}
        to={link.path}
        onClick={() => isMobile && setIsMenuOpen(false)}
        className={`${base} ${isActive ? active : normal}`}
      >
        <FontAwesomeIcon icon={iconMap[link.key]} className="w-4 h-4 text-cyan-300" />
        <span className="tracking-wide">{translate(`navbar.${link.key}`) || link.key}</span>
      </Link>
    );
  };

  return (
    <nav
      className={`backdrop-blur-xl transition-all duration-700 border-b border-white/10 sticky top-0 z-50 shadow-[0_0_25px_rgba(0,160,255,0.3)] ${
        scrolled
          ? "bg-cyan-900/70 py-2 scale-[0.99]"
          : "bg-gradient-to-r from-sky-800 via-cyan-700 to-emerald-700 py-3"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 hover:scale-[1.03] transition-transform">
            <img
              src={logo}
              alt="Tripora Logo"
              className="h-10 w-auto drop-shadow-[0_0_10px_rgba(0,255,255,0.3)]"
            />
            <span className="text-2xl font-extrabold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-cyan-200 via-sky-300 to-emerald-200">
              Tripora
            </span>
          </Link>
          {/* Masaüstü Linkler */}
          <div className="hidden md:flex space-x-6 items-center">
            {navLinks.map((link) => renderLink(link))}
          </div>
          {/* Sağ taraf: Dil + Menü */}
          <div className="flex items-center gap-3">
            <select
              value={lang}
              onChange={(e) => changeLanguage(e.target.value)}
              className="bg-white/10 text-white text-sm px-2 py-1 rounded-md cursor-pointer hover:bg-white/20 transition backdrop-blur-md"
            >
              {languages.map((l) => (
                <option key={l.code} value={l.code} className="text-gray-800">
                  {l.name}
                </option>
              ))}
            </select>
            {/* Mobil Menü Butonu */}
            <button
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-white hover:text-cyan-300 transition"
            >
              {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </div>
      {/* Mobil Menü */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-700 ease-in-out backdrop-blur-xl ${
          isMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col items-center py-4 space-y-3 bg-cyan-900/80 border-t border-white/10">
          {navLinks.map((link) => renderLink(link, true))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;