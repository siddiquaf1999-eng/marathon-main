import { useState, useEffect } from 'react';
import { PageHeader, ContactBand } from '../components/SectionPrimitives';
import { GALLERY_CATEGORIES, GALLERY_IMAGES } from '../data/galleryData';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedIndex, setSelectedIndex] = useState(null);

  const visibleImages =
    activeCategory === 'All'
      ? GALLERY_IMAGES
      : GALLERY_IMAGES.filter((item) => item.category === activeCategory);

  const activePhoto = selectedIndex !== null ? visibleImages[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev + 1) % visibleImages.length);
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) => (prev - 1 + visibleImages.length) % visibleImages.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, visibleImages.length]);

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setSelectedIndex(null);
  };

  return (
    <div>
      <PageHeader
        eyebrow="Race & Community Gallery"
        title="Women Marathon Gallery"
        subtitle="Captured moments of women distance runners, training groups, and finish-line celebrations celebrating endurance and active living."
      />

      {/* ── Filter Bar & Photo Grid ──────────────────────────────── */}
      <section id="gallery-page-grid" className="bg-white border-b border-zinc-200">
        <div className="site-container py-14 sm:py-18">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-8 border-b border-zinc-200">
            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter gallery photos">
              {GALLERY_CATEGORIES.map((category) => {
                const active = activeCategory === category;
                return (
                  <button
                    key={category}
                    id={`gallery-filter-${category.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleCategoryChange(category)}
                    className={`px-4 py-2 rounded-md border text-xs font-bold uppercase tracking-wider transition-colors duration-150 cursor-pointer ${
                      active
                        ? 'bg-zinc-950 text-yellow-400 border-zinc-950'
                        : 'bg-white text-zinc-700 border-zinc-300 hover:border-zinc-950 hover:text-zinc-950'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Showing {visibleImages.length} {visibleImages.length === 1 ? 'Photo' : 'Photos'}
            </span>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleImages.map((item, idx) => (
              <button
                key={item.id}
                id={`gallery-card-${item.id}`}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className="group w-full text-left border border-zinc-200 rounded-md bg-white overflow-hidden transition-colors duration-150 hover:border-zinc-950 focus:outline-none focus:ring-2 focus:ring-yellow-400 cursor-pointer"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-100">
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    className={`w-full h-full object-cover ${item.objectPos} transition-transform duration-500 group-hover:scale-[1.03]`}
                  />
                  <span
                    aria-hidden="true"
                    className="absolute top-3 right-3 w-8 h-8 rounded-md bg-zinc-950/75 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                  </span>
                </div>

                <div className="px-4 py-3.5 border-t border-zinc-200 flex items-center justify-between gap-3 bg-white">
                  <span className="text-sm font-semibold text-zinc-950 truncate">
                    {item.title}
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-500 shrink-0">
                    {item.category}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── Lightbox Modal ───────────────────────────────────────── */}
      {activePhoto && (
        <div
          id="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl bg-zinc-950 border border-zinc-800 rounded-md overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-zinc-800">
              <div className="min-w-0">
                <span className="text-[11px] font-bold uppercase tracking-widest text-yellow-400 block">
                  {activePhoto.category} &middot; {selectedIndex + 1} / {visibleImages.length}
                </span>
                <h2 className="text-sm sm:text-base font-semibold text-white truncate">
                  {activePhoto.title}
                </h2>
              </div>

              <button
                id="lightbox-close-btn"
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close photo preview"
                className="p-2 rounded-md text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-black flex items-center justify-center min-h-[280px] sm:min-h-[420px]">
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="max-h-[72vh] w-auto max-w-full object-contain"
              />

              {visibleImages.length > 1 && (
                <>
                  <button
                    id="lightbox-prev-btn"
                    type="button"
                    onClick={() =>
                      setSelectedIndex(
                        (prev) => (prev - 1 + visibleImages.length) % visibleImages.length
                      )
                    }
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-md bg-zinc-950/80 hover:bg-yellow-400 text-white hover:text-zinc-950 border border-zinc-700 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    id="lightbox-next-btn"
                    type="button"
                    onClick={() =>
                      setSelectedIndex((prev) => (prev + 1) % visibleImages.length)
                    }
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-md bg-zinc-950/80 hover:bg-yellow-400 text-white hover:text-zinc-950 border border-zinc-700 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="px-5 py-3 border-t border-zinc-800 text-xs text-zinc-400">
              {activePhoto.alt}
            </div>
          </div>
        </div>
      )}

      <ContactBand
        id="gallery-callout"
        eyebrow="Join the Next Edition"
        heading="Want to be part of Fitness Marathon 2026 in Hyderabad?"
        actionLabel="Connect With Organisers"
        actionTo="/about-client#contact"
      />
    </div>
  );
}
