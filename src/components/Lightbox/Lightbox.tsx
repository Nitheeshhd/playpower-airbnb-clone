import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef } from "react";

interface LightboxProps {
  isOpen: boolean;
  images: string[];
  currentIndex: number;
  onClose: () => void;
  onNext: () => void;
  onPrevious: () => void;
}

const focusableSelector = [
  "button:not([disabled])",
  "[href]",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(",");

const Lightbox = ({
  isOpen,
  images,
  currentIndex,
  onClose,
  onNext,
  onPrevious,
}: LightboxProps) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  const currentImage = images[currentIndex];

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Tab") {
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

        return;
      }

      switch (event.key) {
        case "Escape":
          event.preventDefault();
          onClose();
          break;
        case "ArrowLeft":
          event.preventDefault();
          onPrevious();
          break;
        case "ArrowRight":
          event.preventDefault();
          onNext();
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose, onNext, onPrevious]);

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

  if (!currentImage) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90"
        >

          <button
            type="button"
            aria-label="Close image lightbox"
            onClick={onClose}
            className="absolute right-8 top-8 rounded-full bg-white p-2 text-gray-950 shadow-lg transition hover:scale-105 hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            <X
              aria-hidden="true"
              size={24}
            />
          </button>

          <button
            type="button"
            aria-label="Show previous photo"
            onClick={onPrevious}
            className="absolute left-8 rounded-full bg-white p-3 text-gray-950 shadow-lg transition hover:scale-105 hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            <ChevronLeft
              aria-hidden="true"
              size={28}
            />
          </button>

          <motion.img
            key={currentImage}
            src={currentImage}
            alt={`Listing photo ${currentIndex + 1} of ${images.length}`}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            decoding="async"
            className="max-h-[85vh] max-w-[85vw] rounded-xl object-contain shadow-2xl"
          />

          <button
            type="button"
            aria-label="Show next photo"
            onClick={onNext}
            className="absolute right-8 rounded-full bg-white p-3 text-gray-950 shadow-lg transition hover:scale-105 hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            <ChevronRight
              aria-hidden="true"
              size={28}
            />
          </button>

          <div
            aria-live="polite"
            className="absolute bottom-8 rounded-full bg-black/70 px-4 py-2 text-sm font-medium text-white shadow-lg"
          >
            {currentIndex + 1} / {images.length}
          </div>

        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Lightbox;
