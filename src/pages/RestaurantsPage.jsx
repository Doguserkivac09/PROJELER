// src/pages/RestaurantsPage.jsx

import React, { useState, useEffect } from 'react';
// 🚨 DÜZELTME 1: Mock veriyi siliyoruz.
// import { MOCK_LISTINGS } from '../data/mockData'; 

// 🚨 DÜZELTME 2: Firebase veri çekme hook'unu import ediyoruz.
import useFetchListings from '../hooks/useFetchListings'; 

import ListingCard from "../components/ListingCard"; 
import MapComponent from "../components/MapComponent";
import FilterBar from '../components/FilterBar'; 
import { useLanguage } from '../contexts/LanguageContext'; 
// Diğer importlar...

const IconMap = () => <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>;
const IconClose = () => <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>;


const RestaurantsPage = () => {
    const { translate } = useLanguage();
    
    // 🚨 DÜZELTME 3: Firebase hook'unu çağırıyoruz.
    const { data: allRestaurants, loading, error: fetchError } = useFetchListings('restaurants');

    const [isMapVisible, setIsMapVisible] = useState(false); 
    const [filteredData, setFilteredData] = useState([]); // Başlangıçta boş
    const [filterError, setFilterError] = useState(null); // Filtreleme sonucu oluşan hata

    // Veri geldiğinde ilk sıralamayı yapma ve filteredData'yı güncelleme
    useEffect(() => {
        if (allRestaurants && allRestaurants.length > 0) {
            // Veriyi puana ve premium durumuna göre sırala
            const initialSortedData = [...allRestaurants].sort((a, b) => {
                if (a.premium && !b.premium) return -1;
                if (!a.premium && b.premium) return 1;
                return b.rating - a.rating;
            });
            // allRestaurants hook'tan geldiği için setAllRestaurants'a gerek yok.
            setFilteredData(initialSortedData);
            setFilterError(null);
        } else if (!loading && !fetchError) {
            // Veri gelmediyse (Firebase'de yoksa)
            setFilteredData([]);
            setFilterError(translate('restaurants.noData') || "Henüz restoran verisi bulunmamaktadır.");
        }
    }, [allRestaurants, loading, fetchError, translate]); 

    // ** FİLTRELEME İŞLEYİCİ FONKSİYONU **
    const handleFilterChange = (filters) => {
        // Filtreleme her zaman Firebase'den gelen ana veri (allRestaurants) üzerinden yapılır.
        let temp = [...allRestaurants];
        
        // 1. Arama Çubuğu Filtresi (term)
        if (filters.term) {
            const lowerTerm = filters.term.toLowerCase();
            temp = temp.filter(item => 
                (item.name?.tr && item.name.tr.toLowerCase().includes(lowerTerm)) || 
                (item.name?.en && item.name.en.toLowerCase().includes(lowerTerm)) ||
                (item.address && item.address.toLowerCase().includes(lowerTerm))
            );
        }

        // 2. Puanlama Filtresi (rating)
        if (filters.rating) {
            temp = temp.filter(item => item.rating >= parseFloat(filters.rating));
        }

        // 3. Mutfak Filtresi (cuisine)
        if (filters.cuisine) {
            temp = temp.filter(item => item.cuisine === filters.cuisine);
        }

        // 4. Fiyat Filtresi (price)
          if (filters.price) {
            temp = temp.filter(item => item.price === parseInt(filters.price));
        }
        
        // Filtrelenmiş veriyi tekrar sırala (Premium ve Rating)
        const sortedTemp = temp.sort((a, b) => {
            if (a.premium && !b.premium) return -1;
            if (!a.premium && b.premium) return 1;
            return b.rating - a.rating;
        });

        setFilteredData(sortedTemp);

        if (sortedTemp.length === 0 && allRestaurants.length > 0) {
            setFilterError(translate('restaurants.noResults') || "Filtreleme sonucu eşleşen restoran bulunamadı.");
        } else {
            setFilterError(null);
        }
    };

    // Yükleniyor durumu kontrolü (Firebase'den veri çekilirken)
    if (loading) {
      return <div className="text-center py-20 text-xl text-cyan-600">{translate('loading') || "Yükleniyor..."}</div>;
    }
    
    // Firebase bağlantı hatası kontrolü
    if (fetchError) {
        return <div className="text-center py-20 text-xl text-red-600">{fetchError}</div>;
    }


    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 min-h-screen bg-gray-50">
            
            {/* BAŞLIK ALANI */}
            <header className="text-center mb-12">
                <h1 className="text-4xl sm:text-5xl font-extrabold text-blue-950 tracking-tight mb-3">
                    {translate("pageTitles.restaurants") || "Kuşadası Restoranları"}
                </h1>
                <p className="text-lg sm:text-xl text-gray-600 font-medium max-w-2xl mx-auto">
                    {translate('home.featuredRestaurantsSubtitle') || "Ege bölgesinin en popüler lezzetlerini tat."}
                </p>
                <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-teal-500 mx-auto mt-4 rounded-full"></div>
            </header>

            {/* HARİTA BUTONU VE KONTROL ALANI */}
            <div className="mb-10 flex justify-center">
                <button
                    onClick={() => setIsMapVisible(!isMapVisible)}
                    className={`
                        flex items-center text-lg font-bold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105
                        text-white shadow-xl
                        ${
                        isMapVisible 
                            ? 'bg-gradient-to-r from-red-500 to-pink-500 shadow-red-300/50 hover:shadow-red-400/70' // Kapat butonu (Kırmızı gradient)
                            : 'bg-gradient-to-r from-cyan-500 to-teal-500 shadow-cyan-300/50 hover:shadow-cyan-400/70' // Aç butonu (Ocean Breeze gradient)
                        }
                    `}
                >
                    {isMapVisible ? <IconClose /> : <IconMap />}
                    {translate(isMapVisible ? 'clearFilters' : 'restaurants.mapButton') || (isMapVisible ? 'Haritayı Kapat' : 'Haritada Görüntüle')}
                </button>
            </div>

            {/* HARİTA ALANI (Açılıp Kapanır) */}
            {isMapVisible && (
                <div className="mb-10 p-2 bg-white/70 backdrop-blur-sm rounded-3xl shadow-2xl border border-cyan-100">
                    <div className="h-[400px] rounded-2xl overflow-hidden">
                        <MapComponent listings={filteredData} /> 
                    </div>
                </div>
            )}
            
            {/* FİLTRE ÇUBUĞU */}
            <FilterBar onFilterChange={handleFilterChange} type="restaurants" />

            {/* RESTORAN LİSTESİ */}
            <main>
                {(filterError || filteredData.length === 0) && (
                    <div className="text-center py-10 text-xl text-gray-600">
                        {filterError || (translate('restaurants.noData') || "Henüz restoran verisi bulunmamaktadır.")}
                    </div>
                )}
                
                {filteredData.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredData.map((item, index) => (
                            <ListingCard 
                                key={item.id || index}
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

export default RestaurantsPage;