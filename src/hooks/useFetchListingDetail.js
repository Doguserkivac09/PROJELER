// src/hooks/useFetchListingDetail.js

import { useState, useEffect } from 'react';
import { db } from '../firebase'; // Yolu doğru kabul ediyoruz
// İHTİYACIMIZ OLAN YENİ METOTLARI İÇE AKTARIYORUZ
import { collection, query, where, getDocs } from 'firebase/firestore';

/**
 * ... (yorum kısmı aynı kalır)
 */
const useFetchListingDetail = (category, slug) => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!category || !slug) {
            setError("Category veya slug parametresi eksik.");
            setLoading(false);
            return;
        }

        const fetchDetail = async () => {
            setLoading(true);
            setError(null);
            
            try {
                // 🟢 DÜZELTME: Doküman ID'si yerine slug alanını sorguluyoruz
                const collectionRef = collection(db, category);
                
                // 1. Slug alanının URL'den gelen değere eşit olduğu sorguyu oluştur
                const q = query(collectionRef, where("slug","==", slug));
                
                // 2. Sorguyu çalıştır
                const querySnapshot = await getDocs(q);

                if (!querySnapshot.empty) {
                    // İlk eşleşen dokümanı alıyoruz (slug benzersiz olmalıdır)
                    const docSnap = querySnapshot.docs[0];
                    
                    // Veriyi ve ID'yi birleştir
                    setData({ id: docSnap.id, ...docSnap.data() });
                } else {
                    // Veri bulunamazsa
                    setData(null);
                    setError(`'${category}/${slug}' için slug eşleşmesi bulunamadı.`);
                }

            } catch (err) {
                console.error("Detay veri çekme hatası:", err);
                setError(`Veri çekilirken bir hata oluştu: ${err.message}`);
                setData(null);
            } finally {
                setLoading(false);
            }
        };

        fetchDetail();

    }, [category, slug]);

    return { data, loading, error };
};

export default useFetchListingDetail;