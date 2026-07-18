import { motion } from "framer-motion";

const BookingCard = () => {
  return (
    <motion.aside
      aria-label="Booking summary"
      initial={{ opacity: 0, x: 32 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{
        duration: 0.45,
        delay: 0.25,
        ease: "easeOut",
      }}
      className="sticky top-28 rounded-2xl border border-gray-200 bg-white p-6 shadow-[0_6px_24px_rgba(0,0,0,0.12)]"
    >
      <div className="mb-6 flex items-baseline gap-1">

        <h2 className="text-[1.375rem] font-semibold tracking-tight text-gray-950">
          ₹8,500
        </h2>

        <span className="text-base text-gray-700">
          night
        </span>

      </div>

      <div className="overflow-hidden rounded-xl border border-gray-950 text-gray-950">

        <div className="grid grid-cols-2">

          <div className="border-b border-r border-gray-950 p-3 transition-colors hover:bg-gray-50">

            <p className="text-[0.625rem] font-bold uppercase leading-none tracking-wide">
              Check-in
            </p>

            <p className="mt-1.5 text-sm text-gray-500">
              Add date
            </p>

          </div>

          <div className="border-b border-gray-950 p-3 transition-colors hover:bg-gray-50">

            <p className="text-[0.625rem] font-bold uppercase leading-none tracking-wide">
              Checkout
            </p>

            <p className="mt-1.5 text-sm text-gray-500">
              Add date
            </p>

          </div>

        </div>

        <div className="p-3 transition-colors hover:bg-gray-50">

          <p className="text-[0.625rem] font-bold uppercase leading-none tracking-wide">
            Guests
          </p>

          <p className="mt-1.5 text-sm text-gray-500">
            1 guest
          </p>

        </div>

      </div>

      <motion.button
        type="button"
        aria-label="Reserve this listing"
        whileHover={{
          y: -1,
          scale: 1.015,
        }}
        whileTap={{
          scale: 0.985,
        }}
        transition={{
          type: "spring",
          stiffness: 420,
          damping: 24,
        }}
        className="mt-4 w-full rounded-lg bg-gradient-to-r from-[#e61e4d] via-[#e31c5f] to-[#d70466] py-3.5 text-base font-semibold text-white shadow-[0_8px_18px_rgba(225,29,72,0.28)] transition-shadow hover:shadow-[0_10px_22px_rgba(225,29,72,0.34)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-600 focus-visible:ring-offset-2"
      >
        Reserve
      </motion.button>

      <p className="mt-4 text-center text-sm text-gray-600">
        You won't be charged yet
      </p>

      <div className="mt-6 space-y-4 text-sm text-gray-800">

        <div className="flex justify-between">

          <span className="underline underline-offset-2">
            ₹8,500 × 5 nights
          </span>

          <span className="font-medium">
            ₹42,500
          </span>

        </div>

        <div className="flex justify-between">

          <span className="underline underline-offset-2">
            Cleaning fee
          </span>

          <span className="font-medium">
            ₹2,000
          </span>

        </div>

        <div className="flex justify-between">

          <span className="underline underline-offset-2">
            Airbnb service fee
          </span>

          <span className="font-medium">
            ₹1,250
          </span>

        </div>

      </div>

      <hr className="my-6 border-gray-200" />

      <div className="flex justify-between text-base font-semibold text-gray-950">

        <span>Total before taxes</span>

        <span>₹45,750</span>

      </div>

      <div className="mt-8 text-center">

        <button
          type="button"
          aria-label="Report this listing"
          className="rounded-md px-2 py-1 text-sm font-medium text-gray-600 underline underline-offset-2 transition-colors hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
        >
          Report this listing
        </button>

      </div>

    </motion.aside>
  );
};

export default BookingCard;
