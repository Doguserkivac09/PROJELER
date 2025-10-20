import { useState, useEffect } from "react";
import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";

// Slug oluşturma fonksiyonu (Türkçe karakterleri temizler ve küçük harf yapar)
const slugify = (text) => {
  if (!text) return "";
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

/**
 * useFetchListings(category?)
 * - Eğer category parametresi verilmişse yalnızca o kategori döner.
 * - Eğer category undefined/null boş ise tüm listingler döner.
 */
const useFetchListings = (category) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;

    const fetchData = async () => {
      setLoading(true);
      try {
        // Her zaman listings ana koleksiyonundan çek
        const querySnapshot = await getDocs(collection(db, "listings"));
        const listData = querySnapshot.docs
          .map((doc) => {
            const itemData = doc.data() || {};
            // nameTr çıkarımı (object veya string)
            let nameTr = typeof itemData.name === "object"
              ? itemData.name.tr || Object.values(itemData.name)[0]
              : itemData.name;
            const normalized = {
              ...itemData,
              id: doc.id,
              slug: itemData.slug || slugify(nameTr),
            };
            // Eğer category parametresi verilmişse filtrele, verilmemişse hepsini döndür
            if (category) {
              return itemData.category === category ? normalized : null;
            }
            return normalized;
          })
          .filter((item) => item); // null'ları çıkar

        if (!mounted) return;
        console.log(`Firebase'den gelen veri (${category ?? "all"}):`, listData);
        setData(listData);
        setError(null);
      } catch (err) {
        console.error("Firebase veri çekme hatası:", err);
        if (!mounted) return;
        setError("Veriler yüklenirken bir sorun oluştu.");
      } finally {
        if (!mounted) return;
        setLoading(false);
      }
    };

    fetchData();

    return () => {
      mounted = false;
    };
  }, [category]);

  return { data, loading, error };
};

export default useFetchListings;