import { useState, useEffect } from "react";
import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";

// Slug oluşturma fonksiyonu (Türkçe karakterleri temizler ve küçük harf yapar)
const slugify = (text) => {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-") // Boşlukları tire ile değiştir
    .replace(/[^\w\-]+/g, "") // Kelime olmayan karakterleri kaldır
    .replace(/\-\-+/g, "-") // Ardışık tireleri tek tireye düşür
    .replace(/ı/g, "i") // Türkçe karakterleri düzelt
    .replace(/ğ/g, "g")
    .replace(/ü/g, "u")
    .replace(/ş/g, "s")
    .replace(/ö/g, "o")
    .replace(/ç/g, "c");
};

const useFetchListings = (category) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        // DÜZELTME: Her zaman listings ana koleksiyonundan çek!
        const querySnapshot = await getDocs(collection(db, "listings"));
        const listData = querySnapshot.docs
          .map((doc) => {
            const itemData = doc.data();
            // Sadece ilgili kategoriyi seç!
            if (itemData.category === category) {
              let nameTr = typeof itemData.name === "object"
                ? itemData.name.tr || Object.values(itemData.name)[0]
                : itemData.name;
              return {
                ...itemData,
                id: doc.id,
                slug: itemData.slug || slugify(nameTr)
              };
            }
            return null;
          })
          .filter((item) => item); // null'ları çıkar
        console.log(`Firebase'den gelen veri (${category}):`, listData);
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
  }, [category]);

  return { data, loading, error };
};

export default useFetchListings;