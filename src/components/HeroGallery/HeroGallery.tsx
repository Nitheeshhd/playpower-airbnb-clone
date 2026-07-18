import { useCallback, useState } from "react";
import { Images } from "lucide-react";
import { motion, type Variants } from "framer-motion";

import hero1 from "../../assets/images/hero1.jpeg";
import hero2 from "../../assets/images/hero2.jpeg";
import hero3 from "../../assets/images/hero3.jpeg";
import hero4 from "../../assets/images/hero4.jpeg";
import hero5 from "../../assets/images/hero5.jpeg";

import PhotoTour from "../PhotoTour/PhotoTour";

const galleryImages = [
  {
    src: hero1,
    alt: "Living room with sofa and ceiling lights",
  },
  {
    src: hero2,
    alt: "Modern kitchen with island counter",
  },
  {
    src: hero3,
    alt: "Bathroom with bathtub and vanity",
  },
  {
    src: hero4,
    alt: "Bedroom with warm lighting",
  },
  {
    src: hero5,
    alt: "Balcony seating with city view",
  },
];

const photoTourImages = galleryImages.map((image) => image.src);

const galleryVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 18,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: "easeOut",
      staggerChildren: 0.06,
    },
  },
};

const imageVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.985,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.42,
      ease: "easeOut",
    },
  },
};

const HeroGallery = () => {
  const [isPhotoTourOpen, setIsPhotoTourOpen] = useState(false);

  const openPhotoTour = useCallback(() => {
    setIsPhotoTourOpen(true);
  }, []);

  const closePhotoTour = useCallback(() => {
    setIsPhotoTourOpen(false);
  }, []);

  return (
    <>
      <motion.section
        variants={galleryVariants}
        initial="hidden"
        animate="visible"
        className="mx-auto mt-6 max-w-7xl px-8"
      >
        <div className="relative overflow-hidden rounded-xl bg-gray-100 shadow-sm">

          <div className="grid h-auto grid-cols-1 gap-2 md:h-[520px] md:grid-cols-4 md:grid-rows-2">

            {galleryImages.map((image, index) => {
              const isMainImage = index === 0;

              return (
                <motion.button
                  key={image.src}
                  variants={imageVariants}
                  type="button"
                  aria-label={`Open photo tour starting with ${image.alt}`}
                  onClick={openPhotoTour}
                  whileHover={{ scale: 1.006 }}
                  whileTap={{ scale: 0.995 }}
                  transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 24,
                  }}
                  className={`group overflow-hidden bg-gray-100 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 ${
                    isMainImage
                      ? "h-80 md:col-span-2 md:row-span-2 md:h-full"
                      : "h-48 md:h-full"
                  }`}
                >
                  <motion.img
                    src={image.src}
                    alt={image.alt}
                    loading={isMainImage ? "eager" : "lazy"}
                    decoding="async"
                    whileHover={{
                      scale: 1.045,
                      filter: "brightness(0.92)",
                    }}
                    transition={{
                      duration: 0.45,
                      ease: "easeOut",
                    }}
                    className="h-full w-full cursor-pointer object-cover"
                  />
                </motion.button>
              );
            })}

          </div>

          {/* Show All Photos */}

          <motion.button
            type="button"
            aria-label="Show all property photos"
            whileHover={{
              y: -1,
              scale: 1.025,
            }}
            whileTap={{
              scale: 0.97,
            }}
            transition={{
              type: "spring",
              stiffness: 360,
              damping: 22,
            }}
            onClick={openPhotoTour}
            className="absolute bottom-5 right-5 inline-flex items-center gap-2 rounded-lg border border-gray-900 bg-white px-4 py-2 text-sm font-semibold text-gray-900 shadow-[0_2px_10px_rgba(0,0,0,0.16)] transition-colors hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
          >
            <Images
              aria-hidden="true"
              size={16}
              strokeWidth={2.25}
            />
            Show all photos
          </motion.button>

        </div>
      </motion.section>

      <PhotoTour
        isOpen={isPhotoTourOpen}
        images={photoTourImages}
        onClose={closePhotoTour}
      />
    </>
  );
};

export default HeroGallery;
