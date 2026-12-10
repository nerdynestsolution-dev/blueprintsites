import React, { useEffect, useState } from 'react';
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Instagram,
  Maximize2,
  X,
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { useSiteData } from '../context/SiteDataContext';
import { GalleryCategory, GalleryImage } from '../types/database';

const GALLERY_CATEGORIES: ('All' | GalleryCategory)[] = [
  'All',
  'Food',
  'Drinks',
  'Bar Interior',
  'Outdoor Patio',
  'Pool & Games',
  'Events',
];

export const GalleryPage: React.FC = () => {
  const { galleryImages, settings } = useSiteData();
  const [selectedCategory, setSelectedCategory] = useState<'All' | GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const publishedImages = galleryImages
    .filter((img) => img.is_published)
    .sort((a, b) => a.display_order - b.display_order);

  const filteredImages =
    selectedCategory === 'All'
      ? publishedImages
      : publishedImages.filter((img) => img.category === selectedCategory);

  const currentLightboxImage: GalleryImage | null =
    lightboxIndex !== null && filteredImages[lightboxIndex]
      ? filteredImages[lightboxIndex]
      : null;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev !== null ? (prev + 1) % filteredImages.length : null
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev !== null
            ? (prev - 1 + filteredImages.length) % filteredImages.length
            : null
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredImages.length]);

  return (
    <>
      <SEOHead
        title="Photo Gallery | Your Company Name — Classic Tavern & Event Room"
        description="Browse photos of our classic tavern interior, 40+ TVs, heated covered outdoor patio, pool tables, shuffleboard, darts, food, and cold drinks at 123 Main Street, St. Louis, MO 63101."
        canonicalPath="/gallery"
      />

      {/* PAGE HEADER */}
      <section className="bg-charcoal-950 border-b-2 border-barRed/80 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div className="scoreboard-badge">
                <Camera className="w-3.5 h-3.5 text-amberGold-light" />
                <span>INSIDE YOUR COMPANY NAME • 123 MAIN STREET</span>
              </div>

              <h1 className="font-display uppercase font-bold text-4xl sm:text-6xl text-warmWhite tracking-tight">
                PHOTO <span className="text-amberGold-light">GALLERY</span>
              </h1>

              <p className="text-warmGray text-base sm:text-lg leading-relaxed">
                Take a look around our neighborhood sports bar, heated outdoor patio, game tables,
                full kitchen creations, and rotating draft pours.
              </p>
            </div>

            <a
              href={settings.instagram_url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary-amber shrink-0"
            >
              <Instagram className="w-4 h-4 text-barRed-light" />
              <span>MORE PHOTOS ON INSTAGRAM</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* CATEGORY FILTER TABS */}
          <div
            role="tablist"
            aria-label="Gallery Category Filters"
            className="mt-8 flex flex-wrap gap-2"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setSelectedCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`px-4 py-2 font-display uppercase tracking-wider text-xs sm:text-sm font-semibold border transition-colors ${
                    isSelected
                      ? 'bg-barRed text-warmWhite border-red-400/40'
                      : 'bg-charcoal-900 text-warmGray hover:text-warmWhite border-charcoal-700'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* GALLERY GRID */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-8">
        {/* Transparency Notice for Placeholder Assets */}
        {filteredImages.some((img) => img.is_placeholder) && (
          <div className="bg-charcoal-900 border border-amberGold/40 px-4 py-3 text-xs text-warmGray flex flex-wrap items-center justify-between gap-2">
            <span>
              <strong className="text-amberGold-light uppercase font-mono mr-1.5">
                Photo Asset Notice:
              </strong>
              Images marked with a <span className="text-warmWhite font-mono">PLACEHOLDER</span>{' '}
              badge are representative visuals and can be replaced with authentic{' '}
              photographs via the Admin Dashboard or <code>/public/images/tavern/</code>.
            </span>
          </div>
        )}

        {filteredImages.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredImages.map((img, index) => (
              <figure
                key={img.id}
                className="bar-panel overflow-hidden group flex flex-col justify-between"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  aria-label={`Open full-size image: ${img.caption}`}
                  className="relative aspect-[4/3] w-full bg-charcoal-950 overflow-hidden border-b border-charcoal-700 text-left block"
                >
                  <img
                    src={img.image_url}
                    alt={img.caption || `${img.category} at ${settings.business_name}`}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />

                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    <span className="bg-charcoal-950/90 border border-charcoal-600 text-amberGold-light font-mono text-[11px] uppercase px-2.5 py-0.5">
                      {img.category}
                    </span>
                    {img.is_placeholder && (
                      <span className="bg-barRed/90 text-warmWhite font-mono text-[10px] uppercase px-2 py-0.5">
                        Placeholder
                      </span>
                    )}
                  </div>

                  <div className="absolute bottom-3 right-3 w-9 h-9 bg-charcoal-950/85 border border-charcoal-600 text-warmWhite flex items-center justify-center group-hover:bg-barRed transition-colors">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </button>

                <figcaption className="p-4 text-xs sm:text-sm text-warmGray leading-relaxed">
                  {img.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <div className="bar-panel p-10 text-center space-y-3">
            <p className="font-display uppercase text-2xl text-warmWhite">
              No Photos in &ldquo;{selectedCategory}&rdquo; Yet
            </p>
            <p className="text-sm text-warmGray">
              Select another category above or upload new photos in the Admin Dashboard.
            </p>
          </div>
        )}
      </div>

      {/* FULL-SCREEN LIGHTBOX MODAL */}
      {currentLightboxImage && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Full-Size Photo Lightbox"
          className="fixed inset-0 z-50 bg-charcoal-950/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-w-5xl w-full bg-charcoal-900 border-2 border-charcoal-600 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between px-4 py-3 bg-charcoal-950 border-b border-charcoal-700">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs uppercase text-amberGold-light">
                  {currentLightboxImage.category}
                </span>
                <span className="text-xs text-warmGray font-mono">
                  ({lightboxIndex + 1} / {filteredImages.length})
                </span>
              </div>

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="inline-flex items-center gap-1.5 bg-charcoal-800 hover:bg-barRed text-warmWhite px-3 py-1.5 text-xs font-mono uppercase transition-colors"
              >
                <span>Close</span>
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Image Container */}
            <div className="relative bg-charcoal-950 flex items-center justify-center max-h-[72vh] overflow-hidden">
              <img
                src={currentLightboxImage.image_url}
                alt={currentLightboxImage.caption}
                className="max-h-[72vh] w-auto object-contain"
              />

              {filteredImages.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredImages.length) % filteredImages.length
                      )
                    }
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 bg-charcoal-950/90 hover:bg-barRed text-warmWhite border border-charcoal-600 flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % filteredImages.length)
                    }
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 bg-charcoal-950/90 hover:bg-barRed text-warmWhite border border-charcoal-600 flex items-center justify-center transition-colors"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </>
              )}
            </div>

            {/* Caption Footer */}
            <div className="p-4 bg-charcoal-950 border-t border-charcoal-700 text-sm text-warmWhite">
              {currentLightboxImage.caption}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
