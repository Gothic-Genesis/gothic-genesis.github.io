'use client';

import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import Image from 'next/image';
import { type KeyboardEvent, type PointerEvent, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import styles from './home.module.css';

type GalleryImage = { src: string; alt: string };

type ScreenshotsGalleryProps = {
  images: GalleryImage[];
  labels: {
    open: string;
    preview: string;
    close: string;
    previous: string;
    next: string;
  };
};

export function ScreenshotsGallery({
  images,
  labels,
}: ScreenshotsGalleryProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);
  const [selected, setSelected] = useState(0);
  const [previewOpen, setPreviewOpen] = useState(false);
  const current = images[selected];

  if (!current) return null;

  function move(step: number) {
    setSelected((index) => (index + step + images.length) % images.length);
  }

  function handleArrowKeys(event: KeyboardEvent<HTMLElement>) {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      move(event.key === 'ArrowLeft' ? -1 : 1);
    }
  }

  function openPreview() {
    const preview = dialog.current;
    if (preview && !preview.open) {
      preview.showModal();
      setPreviewOpen(true);
    }
  }

  function startSwipe(event: PointerEvent<HTMLButtonElement>) {
    swiped.current = false;
    if (event.pointerType === 'touch' && event.isPrimary) {
      swipeStart.current = { x: event.clientX, y: event.clientY };
    }
  }

  function endSwipe(event: PointerEvent<HTMLButtonElement>) {
    if (!event.isPrimary) return;
    const start = swipeStart.current;
    swipeStart.current = null;
    if (!start) return;

    const horizontal = event.clientX - start.x;
    const vertical = event.clientY - start.y;
    if (
      Math.abs(horizontal) >= 42 &&
      Math.abs(horizontal) > Math.abs(vertical)
    ) {
      swiped.current = true;
      move(horizontal < 0 ? 1 : -1);
    } else if (Math.abs(horizontal) <= 10 && Math.abs(vertical) <= 10) {
      openPreview();
    }
  }

  return (
    <div className="dark">
      <div className={styles.galleryCarousel}>
        <button
          type="button"
          className={styles.galleryStage}
          aria-haspopup="dialog"
          onKeyDown={handleArrowKeys}
          onPointerDown={startSwipe}
          onPointerUp={endSwipe}
          onPointerCancel={() => {
            swipeStart.current = null;
          }}
          onClick={(event) => {
            if (swiped.current && event.detail > 0) {
              swiped.current = false;
              return;
            }
            openPreview();
          }}
        >
          <span className="sr-only">{labels.open}</span>
          <Image
            src={current.src}
            alt={current.alt}
            fill
            sizes="(max-width: 720px) 100vw, 656px"
            draggable={false}
          />
          <span className={styles.galleryExpand} aria-hidden="true">
            <Maximize2 size={16} />
          </span>
        </button>
        <Button
          variant="ghost"
          size="icon-lg"
          className={`${styles.galleryArrow} ${styles.galleryPrevious}`}
          aria-label={labels.previous}
          onClick={() => move(-1)}
          onKeyDown={handleArrowKeys}
        >
          <ChevronLeft aria-hidden="true" />
        </Button>
        <Button
          variant="ghost"
          size="icon-lg"
          className={`${styles.galleryArrow} ${styles.galleryNext}`}
          aria-label={labels.next}
          onClick={() => move(1)}
          onKeyDown={handleArrowKeys}
        >
          <ChevronRight aria-hidden="true" />
        </Button>
        <ul className={styles.galleryThumbnails}>
          {images.map((image, index) => (
            <li key={image.src}>
              <button
                type="button"
                className={styles.galleryThumbnail}
                aria-pressed={selected === index}
                onClick={() => setSelected(index)}
                onKeyDown={handleArrowKeys}
              >
                <Image src={image.src} alt={image.alt} fill sizes="112px" />
              </button>
            </li>
          ))}
        </ul>
        <span className="sr-only" aria-live="polite">
          {current.alt}
        </span>
      </div>

      <dialog
        ref={dialog}
        className={styles.lightbox}
        aria-label={labels.preview}
        onClose={() => setPreviewOpen(false)}
        onKeyDown={handleArrowKeys}
      >
        <div className={styles.lightboxControls}>
          <Button
            variant="ghost"
            size="icon-lg"
            className={styles.galleryArrow}
            aria-label={labels.close}
            onClick={() => dialog.current?.close()}
          >
            <X aria-hidden="true" />
          </Button>
        </div>
        {previewOpen && (
          <Image
            className={styles.lightboxImage}
            src={current.src}
            alt={current.alt}
            width={1920}
            height={1080}
          />
        )}
        <div className={styles.lightboxPagination}>
          <Button
            variant="ghost"
            size="icon-lg"
            className={styles.galleryArrow}
            aria-label={labels.previous}
            onClick={() => move(-1)}
          >
            <ChevronLeft aria-hidden="true" />
          </Button>
          <span aria-live="polite">
            {selected + 1} / {images.length}
          </span>
          <Button
            variant="ghost"
            size="icon-lg"
            className={styles.galleryArrow}
            aria-label={labels.next}
            onClick={() => move(1)}
          >
            <ChevronRight aria-hidden="true" />
          </Button>
        </div>
      </dialog>
    </div>
  );
}
