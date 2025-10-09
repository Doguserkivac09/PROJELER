// src/pages/ShoppingPage.jsx

import React, { useState, useEffect } from 'react';
// 🚨 MOCK VERİ SİLİNDİ
// import { MOCK_LISTINGS } from '../data/mockData';
// 🟢 FIREBASE HOOK EKLENDİ
import useFetchListings from '../hooks/useFetchListings'; 

import ListingCard from '../components/ListingCard';
import MapComponent from '../components/MapComponent';
import FilterBar from '../components/FilterBar'; 
import { useLanguage } from '../contexts/LanguageContext';
import { Map, X } from 'lucide-react'; 

const ShoppingPage = () => {
    const { translate } = useLanguage();
    const [isMapVisible, setIsMapVisible] = useState(false); 
    
    // 🚨 DÜZELTME 1: Firebase hook'unu çağırıyoruz
    const { 
        data: allShopping, 
        loading, 
        error: fetchError // Firebase'den gelen hata
    } = useFetchListings('shopping'); 

    const [filteredData, setFilteredData] = useState([]); // Başlangıçta boş
    const [filterError, setFilterError] = useState(null); // Filtreleme sonucu oluşan hata

    // Veri geldiğinde ilk sıralamayı yapma
    useEffect(() => {
        if (allShopping && allShopping.length > 0) {
            // Veriyi puana ve premium durumuna göre sırala
            const initialSortedData = [...allShopping].sort((a, b) => {
                if (a.premium && !b.premium) return -1;
                if (!a.premium && b.premium) return 1;
                return b.rating - a.rating;
            });
            setFilteredData(initialSortedData);
            setFilterError(null);
        } else if (!loading && !fetchError) {
            // Veri gelmediyse (Firebase'de yoksa)
            setFilteredData([]);
            setFilterError(translate('shopping.noData') || "Henüz alışveriş noktası verisi bulunmamaktadır.");
        }
    }, [allShopping, loading, fetchError, translate]); 

    // Filtreleme fonksiyonu
    const handleFilterChange = (filters) => {
        // 🚨 DÜZELTME 2: allShopping state'i yerine hook'tan gelen allShopping kullanılır.
        let temp = [...allShopping]; 
    
        // 1. Arama Çubuğu Filtresi (term)
        if (filters.term) {
            const lowerTerm = filters.term.toLowerCase();
            temp = temp.filter(item => 
                (item.name?.tr && item.name.tr.toLowerCase().includes(lowerTerm)) || 
                (item.name?.en && item.name.en.toLowerCase().includes(lowerTerm)) ||
                (item.address && item.address.toLowerCase().includes(lowerTerm))
            );
        }

        // 2. Kategori/Tip Filtresi
        if (filters.category) { 
            temp = temp.filter(item => 
                item.type === filters.category
            );
        }
        
        // 3. Puanlama Filtresi (rating)
        if (filters.rating) {
            temp = temp.filter(item => item.rating >= parseFloat(filters.rating));
        }

        const sortedTemp = temp.sort((a, b) => {
            if (a.premium && !b.premium) return -1;
            if (!a.premium && b.premium) return 1;
            return b.rating - a.rating;
        });

        setFilteredData(sortedTemp);
        setFilterError(sortedTemp.length === 0 ? (translate('shopping.noResults') || "Aradığınız kriterlere uygun sonuç bulunamadı.") : null);
    };

    // 🚨 DÜZELTME 3: Yüklenme ve Firebase hata kontrolü
    if (loading) {
      return <div className="text-center py-20 text-xl text-cyan-600 font-semibold">{translate('loading') || "Yükleniyor..."}</div>;
    }
    
    if (fetchError) {
        return <div className="text-center py-20 text-xl text-red-600 font-semibold">{fetchError}</div>;
    }
    
    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 min-h-screen bg-gray-50">
            
            <header className="text-center mb-12">
                <h1 className="text-4xl sm:text-5xl font-extrabold text-blue-950 tracking-tight mb-3">
                    {translate("pageTitles.shopping") || "Kuşadası Alışveriş Rehberi"}
                </h1>
                <p className="text-lg sm:text-xl text-gray-600 font-medium max-w-2xl mx-auto">
                    Kuşadası'nda yöresel ürünlerden markalara kadar aradığınız her şeyi bulun.
                </p>
                <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-teal-500 mx-auto mt-4 rounded-full"></div>
            </header>

            <div className="mb-10 flex justify-center">
                <button
                    onClick={() => setIsMapVisible(!isMapVisible)}
                    className={`
                        flex items-center text-lg font-bold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105
                        text-white shadow-xl
                        ${
                            isMapVisible 
                                ? 'bg-gradient-to-r from-red-500 to-pink-500 shadow-red-300/50 hover:shadow-red-400/70' 
                                : 'bg-gradient-to-r from-cyan-500 to-teal-500 shadow-cyan-300/50 hover:shadow-cyan-400/70'
                        }
                    `}
                >
                    {isMapVisible ? <X className="w-5 h-5 mr-2" /> : <Map className="w-5 h-5 mr-2" />}
                    {isMapVisible ? 'Listeyi Görüntüle' : 'Haritada Görüntüle'}
                </button>
            </div>

            {isMapVisible && (
                <div className="mb-10 p-2 bg-white/70 backdrop-blur-sm rounded-3xl shadow-2xl border border-cyan-100">
                    <div className="h-[400px] rounded-2xl overflow-hidden">
                        <MapComponent listings={filteredData} />
                    </div>
                </div>
            )}
            
            <FilterBar onFilterChange={handleFilterChange} type="shopping" />


            <main>
                {/* Hata mesajı artık tek bir noktadan kontrol edilir */}
                {(filterError || filteredData.length === 0) && (
                    <div className="text-center py-10 text-xl text-gray-600">
                        {filterError || (translate('shopping.noData') || "Henüz alışveriş noktası verisi bulunmamaktadır.")}
                    </div>
                )}
                
                {filteredData.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredData.map((item, index) => (
                            <ListingCard 
                                key={item.id || index} // Key düzeltildi (slug yerine id daha güvenli)
                                item={item} 
                                smallMode={true} 
                            />
                        ))}
                    </div>
                )}
            </main>
            
        </div>
    );
};

export default ShoppingPage;