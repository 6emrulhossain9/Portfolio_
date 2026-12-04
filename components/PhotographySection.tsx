'use client';

import { useEffect, useRef, useState } from 'react';
import Image, { StaticImageData } from 'next/image';
import { ArrowUpRight, ChevronLeft, ChevronRight, Plus, X } from 'lucide-react';
import { INITIAL_PHOTOS, PhotoItem, PROFILE } from '@/lib/portfolio-data';
import { formatFigureNumber } from '@/lib/portfolio-logic';
import { safeHref, sanitizeText, validateImageFile } from '@/lib/security';
import sylhetImg from '@/src/assets/images/photo_sylhet_mist_1796364119672.jpg';
import dhakaImg from '@/src/assets/images/photo_dhaka_rain_1796364120305.jpg';
import concreteImg from '@/src/assets/images/photo_concrete_light_1796364120472.jpg';
import riverImg from '@/src/assets/images/photo_river_dusk_1796364119814.jpg';

const PHOTO_ASSET_MAP: Record<NonNullable<PhotoItem['imageKey']>, StaticImageData> = {
  sylhet: sylhetImg,
  dhaka: dhakaImg,
  concrete: concreteImg,
  river: riverImg,
};

export function PhotographySection() {
  const [photos, setPhotos] = useState<PhotoItem[]>(INITIAL_PHOTOS);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [uploadError, setUploadError] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveIndex(null);
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((idx) =>
          idx === null ? null : (idx + 1) % photos.length
        );
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex((idx) =>
          idx === null ? null : (idx - 1 + photos.length) % photos.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, photos.length]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setUploadError('');
    const file = event.target.files?.[0];
    if (!file) return;

    const validation = validateImageFile({
      type: file.type,
      size: file.size,
      name: file.name,
    });

    if (!validation.valid) {
      setUploadError(validation.error || 'Unsupported file.');
      event.target.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') return;
      const baseTitle = sanitizeText(
        file.name.replace(/\.[^/.]+$/, '').replace(/[_-]+/g, ' '),
        50
      );
      const newFrame: PhotoItem = {
        id: `upload-${Date.now()}`,
        title: baseTitle || 'Captured Frame',
        location: 'Archive',
        year: '2026',
        exif: 'Original Capture',
        aspect: 'landscape',
        customSrc: reader.result,
      };
      setPhotos((prev) => [newFrame, ...prev]);
    };
    reader.readAsDataURL(file);
    event.target.value = '';
  };

  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;

  return (
    <section id="photography" className="no-print py-10 sm:py-14">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        {/* Giant Reverse-Ink Banner */}
        <div className="bg-ink px-4 pt-5 pb-3 sm:px-8 sm:pt-7 sm:pb-5">
          <h1 className="font-display text-[clamp(3.2rem,12.4vw,11.6rem)] font-bold uppercase leading-[0.82] tracking-[-0.025em] text-paper text-center">
            Photography
          </h1>
        </div>

        {/* Minimal Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/30 py-6">
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted tabular-nums">
            {String(photos.length).padStart(2, '0')} Frames
          </span>

          <div className="flex flex-col items-start gap-2 sm:items-end">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={safeHref(PROFILE.instagram)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 border border-ink/40 px-4 py-2 font-mono text-xs text-ink whitespace-nowrap transition-colors hover:bg-vellum"
              >
                <span>IG @6emrulhossain9</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleFileChange}
                aria-label="Upload your own captured photograph"
                className="sr-only"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-ink px-5 py-2 font-display text-xs font-semibold uppercase tracking-[0.12em] text-ink whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-ink hover:text-paper cursor-pointer"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>Add Photo</span>
              </button>
            </div>
            {uploadError && (
              <p role="alert" className="font-mono text-xs text-vermilion">
                {uploadError}
              </p>
            )}
          </div>
        </div>

        {/* Asymmetric Editorial Contact Sheet */}
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-12">
          {photos.map((photo, index) => {
            const row = Math.floor(index / 2);
            const isFirstInRow = index % 2 === 0;
            const isWide = row % 2 === 0 ? isFirstInRow : !isFirstInRow;
            const colSpan = isWide ? 'md:col-span-7' : 'md:col-span-5';
            const staticAsset = photo.imageKey
              ? PHOTO_ASSET_MAP[photo.imageKey]
              : null;

            return (
              <figure key={photo.id} className={`${colSpan} flex flex-col`}>
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Open ${photo.title} in lightbox`}
                  className="group relative block aspect-[4/3] w-full overflow-hidden border border-ink/30 bg-linen md:aspect-auto md:h-[460px] lg:h-[520px] cursor-pointer"
                >
                  {staticAsset ? (
                    <Image
                      src={staticAsset}
                      alt={`${photo.title} — ${photo.location}`}
                      fill
                      sizes={
                        isWide
                          ? '(max-width: 768px) 100vw, 58vw'
                          : '(max-width: 768px) 100vw, 42vw'
                      }
                      referrerPolicy="no-referrer"
                      className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                  ) : photo.customSrc ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={photo.customSrc}
                      alt={photo.title}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                  ) : null}
                </button>

                <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-2 border-b border-ink/20 pb-3">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-xs text-vermilion tabular-nums">
                      {formatFigureNumber(index)}
                    </span>
                    <span className="font-serif text-base font-medium text-ink">
                      {photo.title}
                    </span>
                    <span className="font-serif text-sm italic text-ink-muted">
                      {photo.location}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-ink-muted tabular-nums">
                    {photo.exif}
                  </span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {activePhoto && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Photograph viewer: ${activePhoto.title}`}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-ink/95 p-5 text-paper sm:p-8"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="flex items-center justify-between gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-paper/75 tabular-nums">
              {formatFigureNumber(activeIndex)} / {String(photos.length).padStart(2, '0')} · {activePhoto.exif}
            </p>
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close lightbox"
              className="inline-flex h-11 w-11 items-center justify-center border border-paper/30 text-paper hover:bg-paper hover:text-ink cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div
            className="relative mx-auto my-4 flex h-[70vh] w-full max-w-5xl items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {activePhoto.imageKey ? (
              <Image
                src={PHOTO_ASSET_MAP[activePhoto.imageKey]}
                alt={activePhoto.title}
                fill
                sizes="90vw"
                referrerPolicy="no-referrer"
                className="object-contain"
              />
            ) : activePhoto.customSrc ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={activePhoto.customSrc}
                alt={activePhoto.title}
                referrerPolicy="no-referrer"
                className="max-h-full max-w-full object-contain"
              />
            ) : null}
          </div>

          <div
            className="flex flex-wrap items-center justify-between gap-4 border-t border-paper/20 pt-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <p className="font-serif text-lg font-medium text-paper">
                {activePhoto.title}
              </p>
              <p className="font-mono text-xs text-paper/70">
                {activePhoto.location} · {activePhoto.year}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((activeIndex - 1 + photos.length) % photos.length)
                }
                aria-label="Previous photograph"
                className="inline-flex h-11 w-11 items-center justify-center border border-paper/30 text-paper hover:bg-paper hover:text-ink cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex((activeIndex + 1) % photos.length)}
                aria-label="Next photograph"
                className="inline-flex h-11 w-11 items-center justify-center border border-paper/30 text-paper hover:bg-paper hover:text-ink cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
