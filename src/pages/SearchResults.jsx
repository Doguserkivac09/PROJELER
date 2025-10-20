import React, { useMemo, useState, useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
import useFetchListings from "../hooks/useFetchListings";
import ListingCard from "../components/ListingCard";
import SearchFilters from "../components/SearchFilters";
import { useLanguage } from "../contexts/LanguageContext";

/**
 * /search?q=anahtarsozcuk
 * Client-side filtre + arama: basit ve hızlı.
 *
 * Not: useFetchListings() hook'unun parametresiz tüm verileri döndüğünü varsayıyorum.
 * Eğer hook yalnızca kategori alıyorsa, hook'u global fetch'e uyarlamamız gerekir.
 */

function useQuery() {
  const { search } = useLocation();
  return useMemo(() => new URLSearchParams(search), [search]);
}

const DEFAULT_PAGE_SIZE = 12;

const SearchResults = () => {
  const { translate, lang } = useLanguage();
  const query = useQuery();
  const q = query.get("q") || "";
  const { data, loading, error } = useFetchListings(); // tüm listeyi getiriyor varsayımı
  const [filters, setFilters] = useState({
    category: "all",
    minRating: 0,
    priceMin: null,
    priceMax: null,
    tags: [],
    sortBy: "relevance", // relevance | rating | newest
  });
  const [page, setPage] = useState(1);
  const pageSize = DEFAULT_PAGE_SIZE;

  useEffect(() => {
    // Her yeni aramada sayfayı 1'e çek
    setPage(1);
  }, [q, filters]);

  // Normalizeer: string aramayı name/description içinde kontrol et
  const normalize = (s = "") => s.toString().toLowerCase();

  const filtered = useMemo(() => {
    if (loading || !data) return [];
    let items = Array.isArray(data) ? [...data] : [];

    // Full-text basic search: name OR description OR tags OR address OR category
    const qText = normalize(q).trim();
    if (qText) {
      items = items.filter((it) => {
        const name = normalize(it.name?.[lang] || it.name || "");
        const desc = normalize(it.description?.[lang] || it.description || "");
        const address = normalize(it.address || "");
        const category = normalize(it.category || "");
        const tags = (it.details?.tags || []).join(" ").toLowerCase();
        return (
          name.includes(qText) ||
          desc.includes(qText) ||
          address.includes(qText) ||
          category.includes(qText) ||
          tags.includes(qText)
        );
      });
    }

    // Category filter
    if (filters.category && filters.category !== "all") {
      items = items.filter((it) => it.category === filters.category);
    }

    // Rating filter
    if (filters.minRating && Number(filters.minRating) > 0) {
      items = items.filter((it) => Number(it.rating || 0) >= Number(filters.minRating));
    }

    // Tags filter (all selected tags must be present)
    if (filters.tags && filters.tags.length > 0) {
      items = items.filter((it) => {
        const itTags = (it.details?.tags || []).map((t) => t.toLowerCase());
        return filters.tags.every((ft) => itTags.includes(ft.toLowerCase()));
      });
    }

    // Price range filter (assumes item.details.priceRange or item.price or item.priceLevel)
    if ((filters.priceMin !== null && filters.priceMin !== "") || (filters.priceMax !== null && filters.priceMax !== "")) {
      items = items.filter((it) => {
        // normalize price: try details.priceLevel (1..4) or details.price (number)
        const priceLevel = Number(it.details?.priceLevel ?? NaN);
        const price = Number(it.details?.price ?? it.price ?? NaN);
        const min = filters.priceMin !== null && filters.priceMin !== "" ? Number(filters.priceMin) : -Infinity;
        const max = filters.priceMax !== null && filters.priceMax !== "" ? Number(filters.priceMax) : Infinity;
        if (!Number.isNaN(price)) return price >= min && price <= max;
        if (!Number.isNaN(priceLevel)) return priceLevel >= min && priceLevel <= max;
        return true; // cannot decide, let it pass
      });
    }

    // Sorting
    if (filters.sortBy === "rating") {
      items.sort((a, b) => Number(b.rating || 0) - Number(a.rating || 0));
    } else if (filters.sortBy === "newest") {
      items.sort((a, b) => new Date(b.createdAt || b.updatedAt || 0) - new Date(a.createdAt || a.updatedAt || 0));
    } else {
      // relevance fallback: keep as-is or by rating
      items.sort((a, b) => Number(b.rating || 0) - Number(a.rating || 0));
    }

    return items;
  }, [data, loading, q, filters, lang]);

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const paged = filtered.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div className="min-h-screen bg-sky-50/50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Başlık + açıklama */}
        <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-blue-900">
              {translate("search.resultsTitle") || "Arama Sonuçları"}
            </h1>
            <p className="text-gray-600 mt-1">
              {q ? (
                <>
                  {translate("search.showingFor") || "Arama için gösteriliyor:"} <span className="font-semibold">{q}</span>
                </>
              ) : (
                translate("search.showingAll") || "Tüm sonuçlar gösteriliyor"
              )}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-sm text-gray-600">{total} {translate("search.results") || "sonuç"}</div>
            {/* Quick clear filters */}
            <button
              onClick={() =>
                setFilters({ category: "all", minRating: 0, priceMin: null, priceMax: null, tags: [], sortBy: "relevance" })
              }
              className="text-sm text-cyan-700 bg-cyan-50 px-3 py-2 rounded-full hover:bg-cyan-100 transition"
            >
              {translate("search.clearFilters") || "Filtreleri Temizle"}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters (left / collapsible on mobile) */}
          <aside className="lg:col-span-1">
            <SearchFilters
              filters={filters}
              onChange={(newFilters) => setFilters((f) => ({ ...f, ...newFilters }))}
            />
          </aside>

          {/* Results */}
          <main className="lg:col-span-3">
            {loading && <div className="text-center py-12 text-cyan-600">{translate("loading") || "Yükleniyor..."}</div>}
            {error && <div className="text-center py-12 text-red-600">Hata: {String(error)}</div>}
            {!loading && !error && paged.length === 0 && (
              <div className="bg-white p-10 rounded-xl shadow-md text-center">
                <h3 className="text-xl font-bold">{translate("search.noResultsTitle") || "Sonuç bulunamadı"}</h3>
                <p className="text-gray-600 mt-2">
                  {translate("search.noResultsMessage") ||
                    "Aramanız için sonuç bulunamadı. Filtreleri kaldırmayı veya farklı anahtar kelimeler denemeyi deneyin."}
                </p>
                <div className="mt-4 flex justify-center gap-3">
                  <Link to="/" className="px-4 py-2 rounded-full bg-cyan-600 text-white font-semibold">
                    {translate("goHome") || "Ana Sayfa"}
                  </Link>
                  <button
                    onClick={() =>
                      setFilters({ category: "all", minRating: 0, priceMin: null, priceMax: null, tags: [], sortBy: "relevance" })
                    }
                    className="px-4 py-2 rounded-full bg-gray-100 text-gray-800 font-semibold"
                  >
                    {translate("search.clearFilters") || "Filtreleri Temizle"}
                  </button>
                </div>
              </div>
            )}

            {/* Grid of results */}
            {paged.length > 0 && (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
                  {paged.map((item) => (
                    <ListingCard key={item.id || item.slug} item={item} smallMode={false} />
                  ))}
                </div>

                {/* Pagination */}
                <div className="mt-8 flex items-center justify-center gap-3">
                  <button
                    disabled={page <= 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    className="px-3 py-2 rounded-md bg-white border hover:bg-gray-50"
                  >
                    &larr;
                  </button>
                  <span className="px-3 py-2 bg-white rounded-md border">
                    {page} / {totalPages}
                  </span>
                  <button
                    disabled={page >= totalPages}
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    className="px-3 py-2 rounded-md bg-white border hover:bg-gray-50"
                  >
                    &rarr;
                  </button>
                </div>
              </>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default SearchResults;