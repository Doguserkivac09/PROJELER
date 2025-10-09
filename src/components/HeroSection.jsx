import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Link } from 'react-router-dom';

const HeroSection = () => {
    const { translate } = useLanguage();
    
    // Varsayım: Çeviri dosyanıza bu metinleri eklediniz
    const titleKey = "Hoşgeldiniz"; 
    const subtitleKey = "Burası Benim sayfam"; 

    return (
        <div 
            className="relative h-[60vh] flex items-center justify-center text-center bg-cover bg-center"
            // Arkaplan resmi Kuşadası'nın güzel bir manzarasını göstermeli (public/images/kusadasi_hero.jpg)
            style={{ backgroundImage: "https://kusadasi.bel.tr/storage/6847e544688fe.jpg" }}
        >
            {/* Arkaplan Overlay (Karartma/Renklendirme) */}
            <div className="absolute inset-0 bg-indigo-900 opacity-60"></div>
            
            {/* İçerik */}
            <div className="relative z-10 text-white p-6 md:p-10">
                <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 animate-fadeInDown">
                    {translate(titleKey) || "KUŞADASI REHBERİ"}
                </h1>
                <p className="text-xl md:text-2xl font-light max-w-3xl mx-auto animate-fadeInUp">
                    {translate(subtitleKey) || "Ege'nin incisi Kuşadası'nda konaklama, lezzet ve keşif noktaları..."}
                </p>
                <Link to="/restaurants" className="mt-8 inline-block bg-yellow-500 text-indigo-900 font-bold py-3 px-8 rounded-full shadow-lg hover:bg-yellow-400 transition duration-300 transform hover:scale-105">
                    {translate('navbar.restaurants')} ile Başla &rarr;
                </Link>
            </div>
        </div>
    );
};

export default HeroSection;