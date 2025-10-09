// src/hooks/useFetchListings.js

import { useState, useEffect } from 'react';
import { db } from '../firebase'; 
import { collection, getDocs } from 'firebase/firestore';

// Slug oluşturma fonksiyonu (Türkçe karakterleri temizler ve küçük harf yapar)
const slugify = (text) => {
    return text
        .toString()
        .toLowerCase()
        .trim()
        .replace(/\s+/g, '-')          // Boşlukları tire ile değiştir
        .replace(/[^\w\-]+/g, '')      // Kelime olmayan karakterleri kaldır
        .replace(/\-\-+/g, '-')        // Ardışık tireleri tek tireye düşür
        .replace(/ı/g, 'i')            // Türkçe karakterleri düzelt
        .replace(/ğ/g, 'g')
        .replace(/ü/g, 'u')
        .replace(/ş/g, 's')
        .replace(/ö/g, 'o')
        .replace(/ç/g, 'c');
};

const useFetchListings = (collectionName) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const querySnapshot = await getDocs(collection(db, collectionName));
        
        const listData = querySnapshot.docs.map(doc => {
            const itemData = doc.data();
            
            // 🚨 KRİTİK DÜZELTME: Gerekli alanları ekle ve temizle
            const nameTr = itemData.name.tr || itemData.name; // Firebase yapınıza göre 'tr' anahtarını al
            
            return {
                ...itemData,
                id: doc.id,
                // Eksik olan 'category' alanını koleksiyon isminden al
                category: collectionName, 
                // Eksik olan 'slug' alanını Türkçe isme göre oluştur
                slug: slugify(nameTr)
            };
        });

        console.log(`Firebase'den gelen veri (${collectionName}):`, listData); // Kontrol için kalsın
        
        setData(listData);
        setError(null);

      } catch (err) {
        console.error("Firebase veri çekme hatası:", err);
        setError("Veriler yüklenirken bir sorun oluştu.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [collectionName]); 

  return { data, loading, error };
};

export default useFetchListings;