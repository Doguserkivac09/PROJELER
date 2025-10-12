import React, { useState, useCallback, useEffect, useRef } from "react";

// Swipe desteği için hook
function useSwipe(onSwipeLeft, onSwipeRight) {
  const ref = useRef();
  useEffect(() => {
    let x0 = null;
    const handleTouchStart = (e) => {
      x0 = e.touches[0].clientX;
    };
    const handleTouchEnd = (e) => {
      if (x0 === null) return;
      let x1 = e.changedTouches[0].clientX;
      let diff = x1 - x0;
      if (diff > 50) onSwipeRight();
      else if (diff < -50) onSwipeLeft();
      x0 = null;
    };
    const node = ref.current;
    if (node) {
      node.addEventListener("touchstart", handleTouchStart);
      node.addEventListener("touchend", handleTouchEnd);
    }
    return () => {
      if (node) {
        node.removeEventListener("touchstart", handleTouchStart);
        node.removeEventListener("touchend", handleTouchEnd);
      }
    };
  }, [onSwipeLeft, onSwipeRight]);
  return ref;
}

const ImageGallery = ({ images, captions = [], initialIndex = 0, onClose }) => {
  const [selected, setSelected] = useState(initialIndex);
  const lightboxRef = useRef();

  // Klavye ve swipe ile resim geçişleri
  const next = useCallback(
    () => setSelected((prev) => (prev < images.length - 1 ? prev + 1 : 0)),
    [images.length]
  );
  const prev = useCallback(
    () => setSelected((prev) => (prev > 0 ? prev - 1 : images.length - 1)),
    [images.length]
  );
  const handleKeyDown = useCallback(
    (e) => {
      if (selected === null) return;
      if (e.key === "Escape") {
        setSelected(null);
        if (onClose) onClose();
      }
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    },
    [selected, prev, next, onClose]
  );
  const swipeRef = useSwipe(next, prev);

  useEffect(() => {
    if (selected !== null) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
      if (onClose) onClose();
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selected, handleKeyDown, onClose]);

  if (!images || images.length === 0) {
    return <div className="text-gray-500 text-center">Galeriye ait fotoğraf bulunamadı.</div>;
  }

  // Thumbnail grid for gallery preview
  return (
    <div>
      {/* Lightbox */}
      {selected !== null && (
        <div
          ref={lightboxRef}
          className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50"
          onClick={() => { setSelected(null); if (onClose) onClose(); }}
        >
          <div
            ref={swipeRef}
            className="relative w-full max-w-3xl flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Kapat */}
            <button
              className="absolute top-4 right-4 text-white bg-black/40 hover:bg-black/60 rounded-full p-2 text-3xl transition"
              onClick={() => { setSelected(null); if (onClose) onClose(); }}
              aria-label="Kapat"
              style={{ zIndex: 3 }}
            >
              &times;
            </button>
            {/* Geri */}
            <button
              className="absolute left-2 md:left-[-60px] top-1/2 -translate-y-1/2 text-white bg-black/40 hover:bg-black/70 rounded-full p-2 text-3xl transition"
              onClick={(e) => { e.stopPropagation(); prev(); }}
              aria-label="Önceki"
              style={{ zIndex: 2 }}
            >
              &#8592;
            </button>
            {/* İleri */}
            <button
              className="absolute right-2 md:right-[-60px] top-1/2 -translate-y-1/2 text-white bg-black/40 hover:bg-black/70 rounded-full p-2 text-3xl transition"
              onClick={(e) => { e.stopPropagation(); next(); }}
              aria-label="Sonraki"
              style={{ zIndex: 2 }}
            >
              &#8594;
            </button>
            {/* Büyük resim */}
            <img
              src={images[selected]}
              alt={`Galeri ${selected + 1}`}
              className="max-h-[70vh] max-w-full object-contain rounded-xl shadow-2xl select-none"
              draggable={false}
            />
            {/* Alt yazı */}
            {captions[selected] && (
              <div className="mt-3 text-sm text-gray-200 bg-black/60 px-4 py-2 rounded-lg max-w-full text-center break-words">
                {captions[selected]}
              </div>
            )}
            {/* Fotoğraf sayacı */}
            <div className="absolute bottom-2 right-4 text-gray-300 text-xs bg-black/40 rounded px-2 py-1">
              {selected + 1} / {images.length}
            </div>
          </div>
        </div>
      )}
      {/* Küçük grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {images.map((img, i) => (
          <img
            key={i}
            src={img}
            alt={`Galeri ${i + 1}`}
            className="w-full h-40 sm:h-48 object-cover rounded-lg cursor-pointer hover:scale-105 transition"
            onClick={() => setSelected(i)}
            loading="lazy"
            draggable={false}
          />
        ))}
      </div>
    </div>
  );
};

export default ImageGallery;