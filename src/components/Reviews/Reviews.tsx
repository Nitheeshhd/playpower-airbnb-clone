import { Star } from "lucide-react";

const Reviews = () => {
  return (
    <section className="py-10">

      <div className="flex items-center gap-2">

        <Star
          aria-hidden="true"
          size={20}
          fill="black"
        />

        <h2 className="text-2xl font-semibold tracking-tight text-gray-950">
          4.96 · 182 reviews
        </h2>

      </div>

      <div className="mt-8 grid grid-cols-2 gap-8">

        {[1, 2, 3, 4].map((review) => (
          <div
            key={review}
            className="border-b border-gray-200 pb-6"
          >
            <h3 className="font-semibold">
              Rahul
            </h3>

            <p className="mt-2 text-gray-600">
              Amazing place to stay. Clean rooms,
              beautiful interiors and a perfect location.
            </p>
          </div>
        ))}

      </div>

      <button
        type="button"
        aria-label="Show all reviews"
        className="mt-8 rounded-lg border border-black px-6 py-3 font-semibold transition-colors hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
      >
        Show all reviews
      </button>

    </section>
  );
};

export default Reviews;
