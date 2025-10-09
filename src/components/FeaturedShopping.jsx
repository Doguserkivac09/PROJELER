// src/components/FeaturedShopping.jsx

import React from 'react';
import useFetchListings from '../hooks/useFetchListings';
import ListingCard from './ListingCard';
import { useLanguage } from '../contexts/LanguageContext';
import { ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

const FeaturedShopping = () => {
    const { translate } = useLanguage();
    // 'shopping' koleksiyonundan veri çekme
    const { data: shoppingList, loading, error } = useFetchListings('shopping');

    if (loading) return <div className="text-center py-4 text-cyan-600">{translate('loading') || "Yükleniyor..."}</div>;
    if (error) return <div className="text-center py-4 text-red-600">Hata: Veriler çekilemedi.</div>;
    
    // Yüksek puanlı 3 tanesini al
    const featuredShopping = [...shoppingList]
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 3); 

    if (featuredShopping.length === 0) return null; 
    
    return (
        <section className="py-20 bg-sky-50/70 border-t border-b border-sky-100/80">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* BAŞLIK */}
                <header className="text-center mb-12">
                    <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4 text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-blue-500 flex items-center justify-center">
                        <ShoppingBag className="w-8 h-8 mr-3 text-sky-600" />
                        {/* DÜZELTİLDİ */}
                        {translate("home.featuredShoppingTitle") || "Öne Çıkan Alışveriş Noktaları"} 
                    </h2>
                    <p className="text-lg text-gray-600 font-medium max-w-2xl mx-auto mt-2">
                        {/* DÜZELTİLDİ */}
                        {translate("home.featuredShoppingSubtitle") || "En popüler çarşı ve AVM'ler, hediyelik eşyalar ve daha fazlası."}
                    </p>
                    <div className="w-24 h-1 bg-gradient-to-r from-sky-500 to-blue-600 mx-auto mt-4 rounded-full"></div>
                </header>

                {/* LİSTELEME */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {featuredShopping.map((item, index) => (
                        <ListingCard 
                            key={item.id || index}
                            item={{ ...item, category: item.category || 'Alışveriş' }}
                            smallMode={false} 
                        />
                    ))}
                </div>
                
                {/* TÜMÜNÜ GÖR BUTONU */}
                <div className="text-center mt-12">
                    <Link 
                        to="/shopping" 
                        className="inline-flex items-center text-lg font-semibold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105
                                   bg-gradient-to-r from-sky-600 to-blue-700 text-white shadow-xl shadow-sky-300/50 hover:shadow-blue-400/70"
                    >
                        {/* DÜZELTİLDİ */}
                        {translate("home.allShoppingButton") || "Tüm Alışveriş Rehberi"}
                    </Link>
                </div>

            </div>
        </section>
    );
};

export default FeaturedShopping;