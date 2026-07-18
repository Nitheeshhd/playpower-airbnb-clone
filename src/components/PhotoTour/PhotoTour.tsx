import { X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Lightbox from "../Lightbox/Lightbox";

interface PhotoTourProps {
  isOpen: boolean;
  images: string[];
  onClose: () => void;
}

const photoAltText = [
  "Living room with sofa and ceiling lights",
  "Modern kitchen with island counter",
  "Bathroom with bathtub and vanity",
  "Bedroom with warm lighting",
  "Balcony seating with city view",
];

const focusableSelector = [
  "button:not([disabled])",
  "[href]",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(",");

const PhotoTour = ({
  isOpen,
  images,
  onClose,
}: PhotoTourProps) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const closePhotoTour = useCallback(() => {
    setIsLightboxOpen(false);
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || isLightboxOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closePhotoTour();
        return;
      }

      if (event.key !== "Tab") {
        return;
      }

      const focusableElements = Array.from(
        dialogRef.current?.querySelectorAll<HTMLElement>(focusableSelector) ?? []
      );

      if (focusableElements.length === 0) return;

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      }

      if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [closePhotoTour, isLightboxOpen, isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const previousActiveElement = document.activeElement as HTMLElement | null;
    const focusTimer = window.setTimeout(() => {
      const firstFocusableElement =
        dialogRef.current?.querySelector<HTMLElement>(focusableSelector);

      firstFocusableElement?.focus();
    }, 0);

    return () => {
      window.clearTimeout(focusTimer);
      previousActiveElement?.focus?.();
    };
  }, [isOpen]);

  const openLightbox = useCallback((index: number) => {
    setCurrentIndex(index);
    setIsLightboxOpen(true);
  }, []);

  const closeLightbox = useCallback(() => {
    setIsLightboxOpen(false);
  }, []);

  const nextImage = useCallback(() => {
    if (images.length === 0) return;

    setCurrentIndex((prev) => (prev + 1) % images.length);
  }, [images.length]);

  const previousImage = useCallback(() => {
    if (images.length === 0) return;

    setCurrentIndex((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );
  }, [images.length]);

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="photo-tour-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
            className="fixed inset-0 z-50 overflow-y-auto bg-white"
          >

            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-200 bg-white/95 px-8 py-5 backdrop-blur">

              <button
                type="button"
                aria-label="Close photo tour"
                onClick={closePhotoTour}
                className="rounded-full p-2 transition-colors hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
              >
                <X
                  aria-hidden="true"
                  size={24}
                />
              </button>

              <h2
                id="photo-tour-title"
                className="text-xl font-semibold tracking-tight text-gray-950"
              >
                Photo tour
              </h2>

              <div className="w-10" />

            </div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="mx-auto max-w-7xl p-8"
            >

              <div className="grid grid-cols-2 gap-5">

                {images.map((image, index) => (

                  <motion.button
                    key={image}
                    type="button"
                    aria-label={`Open photo ${index + 1} in lightbox`}
                    onClick={() => openLightbox(index)}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.99 }}
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 24,
                    }}
                    className="group overflow-hidden rounded-2xl bg-gray-100 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
                  >
                    <motion.img
                      src={image}
                      alt={photoAltText[index] ?? `Listing photo ${index + 1}`}
                      loading={index < 2 ? "eager" : "lazy"}
                      decoding="async"
                      whileHover={{
                        scale: 1.035,
                        filter: "brightness(0.94)",
                      }}
                      transition={{ duration: 0.35, ease: "easeOut" }}
                      className="h-96 w-full cursor-pointer object-cover"
                    />
                  </motion.button>

                ))}

              </div>

            </motion.div>

          </motion.div>
        )}
      </AnimatePresence>

      <Lightbox
        isOpen={isLightboxOpen}
        images={images}
        currentIndex={currentIndex}
        onClose={closeLightbox}
        onNext={nextImage}
        onPrevious={previousImage}
      />
    </>
  );
};

export default PhotoTour;
