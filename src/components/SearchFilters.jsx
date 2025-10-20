import React, { useMemo, useState, useEffect } from "react";
import { useLanguage } from "../contexts/LanguageContext";

/**
 * Basit filtre bileşeni (yan panel / mobil collapsible)
 * Props:
 * - filters: current filter object
 * - onChange: (newFilters) => void
 *
 * Filtreler:
 * - Kategori (all, restaurants, places, shopping, health)
 * - Min puan
 * - Price min/max (serbest sayı veya priceLevel)
 * - Tags (free text comma-separated -> array)
 * - Sort by (relevance, rating, newest)
 */

const CATEGORY_OPTIONS = [
  { value: "all", labelKey: "filter.all" },
  { value: "restaurants", labelKey: "navbar.restaurants" },
  { value: "places", labelKey: "navbar.places" },
  { value: "shopping", labelKey: "navbar.shopping" },
  { value: "health", labelKey: "navbar.health" },
];

const SearchFilters = ({ filters, onChange }) => {
  const { translate } = useLanguage();
  const [local, setLocal] = useState({ ...filters });

  useEffect(() => {
    setLocal({ ...filters });
  }, [filters]);

  const apply = () => {
    // normalize tags: comma separated -> array
    const tagsArr =
      typeof local.tags === "string"
        ? local.tags
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean)
        : Array.isArray(local.tags)
        ? local.tags
        : [];
    onChange({ ...local, tags: tagsArr });
  };

  const reset = () => {
    const defaults = { category: "all", minRating: 0, priceMin: null, priceMax: null, tags: [], sortBy: "relevance" };
    setLocal(defaults);
    onChange(defaults);
  };

  return (
    <div className="bg-white p-4 rounded-xl shadow-md border border-gray-100">
      <h3 className="text-lg font-bold text-cyan-700 mb-4">{translate("filter.title") || "Filtreler"}</h3>

      <div className="space-y-4">
        {/* Kategori */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">{translate("filter.category") || "Kategori"}</label>
          <select
            value={local.category}
            onChange={(e) => setLocal((l) => ({ ...l, category: e.target.value }))}
            className="w-full rounded-md border px-3 py-2 text-sm"
          >
            {CATEGORY_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {translate(opt.labelKey) || opt.labelKey}
              </option>
            ))}
          </select>
        </div>

        {/* Min Rating */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">{translate("filter.minRating") || "Min Puan"}</label>
          <select
            value={local.minRating}
            onChange={(e) => setLocal((l) => ({ ...l, minRating: Number(e.target.value) }))}
            className="w-full rounded-md border px-3 py-2 text-sm"
          >
            <option value={0}>{translate("filter.any") || "Herhangi"}</option>
            <option value={3}>3+</option>
            <option value={3.5}>3.5+</option>
            <option value={4}>4+</option>
            <option value={4.5}>4.5+</option>
          </select>
        </div>

        {/* Price range */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">{translate("filter.price") || "Fiyat Aralığı"}</label>
          <div className="flex gap-2">
            <input
              type="number"
              placeholder={translate("filter.min") || "Min"}
              value={local.priceMin ?? ""}
              onChange={(e) => setLocal((l) => ({ ...l, priceMin: e.target.value === "" ? null : e.target.value }))}
              className="w-1/2 rounded-md border px-3 py-2 text-sm"
            />
            <input
              type="number"
              placeholder={translate("filter.max") || "Max"}
              value={local.priceMax ?? ""}
              onChange={(e) => setLocal((l) => ({ ...l, priceMax: e.target.value === "" ? null : e.target.value }))}
              className="w-1/2 rounded-md border px-3 py-2 text-sm"
            />
          </div>
          <p className="text-xs text-gray-400 mt-1">{translate("filter.priceNote") || "Fiyat alanı yoksa atla."}</p>
        </div>

        {/* Tags */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">{translate("filter.tags") || "Etiketler (virgül ile ayır)"}</label>
          <input
            type="text"
            placeholder={translate("filter.tagsPlaceholder") || "manzaralı, çocuk-dostu"}
            value={Array.isArray(local.tags) ? local.tags.join(", ") : local.tags || ""}
            onChange={(e) => setLocal((l) => ({ ...l, tags: e.target.value }))}
            className="w-full rounded-md border px-3 py-2 text-sm"
          />
        </div>

        {/* Sort By */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">{translate("filter.sortBy") || "Sırala"}</label>
          <select
            value={local.sortBy}
            onChange={(e) => setLocal((l) => ({ ...l, sortBy: e.target.value }))}
            className="w-full rounded-md border px-3 py-2 text-sm"
          >
            <option value="relevance">{translate("filter.relevance") || "İlgili"}</option>
            <option value="rating">{translate("filter.rating") || "Puan"}</option>
            <option value="newest">{translate("filter.newest") || "En Yeni"}</option>
          </select>
        </div>

        {/* Buttons */}
        <div className="flex gap-2 mt-3">
          <button onClick={apply} className="flex-1 bg-cyan-700 text-white py-2 rounded-md font-semibold hover:opacity-95">
            {translate("filter.apply") || "Uygula"}
          </button>
          <button onClick={reset} className="flex-1 bg-gray-100 text-gray-800 py-2 rounded-md font-semibold">
            {translate("filter.reset") || "Sıfırla"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SearchFilters;