import { useState, useEffect } from "react";
import { db } from "../firebase";
import { collection, query, where, getDocs } from "firebase/firestore";

export default function useFetchListingDetail(category, slug) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!category || !slug) return;

    setLoading(true);
    setError("");

    async function fetchData() {
      try {
        const q = query(
          collection(db, "listings"),
          where("category", "==", category),
          where("slug", "==", slug)
        );
        const snap = await getDocs(q);
        if (snap.empty) {
          setError("İçerik bulunamadı");
          setData(null);
        } else {
          setData(snap.docs[0].data());
        }
      } catch (err) {
        setError(err.message);
        setData(null);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [category, slug]);

  return { data, loading, error };
}