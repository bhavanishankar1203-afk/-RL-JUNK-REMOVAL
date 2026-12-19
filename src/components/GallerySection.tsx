import {useEffect, useMemo, useRef, useState} from 'react';
import {ChevronLeft, ChevronRight, Expand, X} from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategory,
} from '../data/siteData';
import {filterGalleryItems} from '../utils/quoteForm';
import {Reveal} from './Reveal';
import {SafeImage} from './SafeImage';

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  const visibleItems = useMemo(
    () => filterGalleryItems(GALLERY_ITEMS, activeCategory),
    [activeCategory],
  );

  const activeItem = lightboxIndex !== null ? visibleItems[lightboxIndex] ?? null : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }
    if (activeItem) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activeItem]);

  useEffect(() => {
    if (lightboxIndex === null) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length,
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length,
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, visibleItems.length]);

  const handleFilterChange = (category: GalleryCategory) => {
    setActiveCategory(category);
    setLightboxIndex(null);
  };

  return (
    <section id="work" className="scroll-mt-20 bg-[#09120e] py-20 text-white sm:py-28">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#b5f23a]">Visual Showcase</p>
              <h2 className="mt-3 font-display text-[clamp(2.25rem,4.5vw,3.9rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-white">
                See the Difference.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/75">
                Every property has potential. Browse the service categories and transformations we
                support across Maryville.
              </p>
            </div>

            <p className="max-w-xs text-xs leading-relaxed text-white/55 lg:text-right">
              Illustrative photography shown to demonstrate service categories until original RL
              Junk Removal project photos are supplied.
            </p>
          </div>
        </Reveal>

        {/* Minimalist underline filter tabs */}
        <div
          role="tablist"
          aria-label="Filter gallery by service"
          className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 border-b border-white/14"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const selected = category === activeCategory;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => handleFilterChange(category)}
                className={`relative pb-4 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  selected ? 'text-white' : 'text-white/55 hover:text-white/90'
                }`}
              >
                {category}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-[2px] bg-[#b5f23a] transition-transform duration-200 origin-left ${
                    selected ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Flush asymmetric obsidian cinema grid */}
        <div
          data-testid="gallery-grid"
          className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12 lg:gap-6"
        >
          {visibleItems.map((item, idx) => {
            const colClass =
              activeCategory === 'All'
                ? item.span === 'wide'
                  ? 'lg:col-span-7'
                  : 'lg:col-span-5'
                : visibleItems.length === 1
                  ? 'sm:col-span-2 lg:col-span-9'
                  : 'lg:col-span-6';

            return (
              <div key={item.id} className={colClass}>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Inspect ${item.title} image`}
                  className="group relative block w-full overflow-hidden rounded-2xl bg-[#111915] text-left cursor-pointer"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden lg:h-[380px] lg:aspect-auto">
                    <SafeImage
                      src={item.image}
                      alt={item.imageAlt}
                      fallbackTitle={item.title}
                      className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05] ${item.objectPosition}`}
                    />
                  </div>
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#09120e]/88 via-[#09120e]/15 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                    <div>
                      <p className="text-xs font-medium tracking-[0.04em] text-[#d4f58f]">
                        {item.category} <span aria-hidden="true" className="mx-1.5 text-white/35">·</span> Illustrative Example
                      </p>
                      <h3 className="mt-1.5 font-display text-xl font-bold tracking-tight text-white">
                        {item.title}
                      </h3>
                    </div>
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/25 bg-[#09120e]/40 text-white backdrop-blur-sm transition-all duration-200 group-hover:border-[#b5f23a] group-hover:bg-[#b5f23a] group-hover:text-[#09120e]">
                      <Expand className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Full-screen cinema lightbox with filmstrip thumbnails */}
      <dialog
        ref={dialogRef}
        onCancel={(event) => {
          event.preventDefault();
          setLightboxIndex(null);
        }}
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            setLightboxIndex(null);
          }
        }}
        aria-label={activeItem ? activeItem.title : 'Image preview'}
        className="m-auto w-[min(94vw,70rem)] overflow-visible rounded-2xl bg-transparent p-0 backdrop:bg-[#050907]/92 backdrop:backdrop-blur-md"
      >
        {activeItem && (
          <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#0d1612] text-white shadow-2xl">
            <div className="relative bg-[#050806]">
              <SafeImage
                key={activeItem.id}
                src={activeItem.image}
                alt={activeItem.imageAlt}
                fallbackTitle={activeItem.title}
                loading="eager"
                className="service-image-fade max-h-[62vh] w-full object-contain"
              />
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/75 text-white transition-colors hover:bg-[#b5f23a] hover:text-[#09120e] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((prev) =>
                        prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length,
                      )
                    }
                    aria-label="Previous image"
                    className="absolute left-4 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/70 text-white transition-colors hover:bg-[#b5f23a] hover:text-[#09120e] cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((prev) =>
                        prev === null ? null : (prev + 1) % visibleItems.length,
                      )
                    }
                    aria-label="Next image"
                    className="absolute right-4 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/70 text-white transition-colors hover:bg-[#b5f23a] hover:text-[#09120e] cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-col gap-5 p-6">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                <div>
                  <p className="text-xs font-medium tracking-[0.04em] text-[#d4f58f]">
                    {activeItem.category} <span aria-hidden="true" className="mx-1.5 text-white/35">·</span> Illustrative Service Photo
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold text-white">
                    {activeItem.title}
                  </h3>
                  <p className="mt-1 text-sm text-white/70">{activeItem.caption}</p>
                </div>
                <p className="text-xs font-semibold text-white/55 tabular-nums whitespace-nowrap shrink-0">
                  {(lightboxIndex ?? 0) + 1} / {visibleItems.length}
                </p>
              </div>

              {visibleItems.length > 1 && (
                <div className="flex items-center gap-2.5 overflow-x-auto border-t border-white/10 pt-4">
                  {visibleItems.map((thumb, idx) => (
                    <button
                      key={thumb.id}
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      aria-label={`View ${thumb.title}`}
                      className={`h-14 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition-all cursor-pointer ${
                        idx === lightboxIndex
                          ? 'border-[#b5f23a] opacity-100'
                          : 'border-transparent opacity-45 hover:opacity-80'
                      }`}
                    >
                      <SafeImage
                        src={thumb.image}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
