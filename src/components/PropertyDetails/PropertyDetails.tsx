import { Heart, Share, Star } from "lucide-react";

const PropertyDetails = () => {
  return (
    <section className="mx-auto mt-8 max-w-7xl px-8">

      {/* Property Title */}
      <h1 className="text-[1.625rem] font-semibold leading-tight tracking-tight text-gray-950">
        Romantic Jacuzzi 1BHK Condo with Pool & Mountain View
      </h1>

      {/* Rating, Location & Actions */}
      <div className="mt-4 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

        {/* Left Side */}
        <div className="flex flex-wrap items-center gap-2 text-sm text-gray-800">

          <div className="flex items-center gap-1">
            <Star
              aria-hidden="true"
              size={16}
              fill="black"
              className="text-black"
            />
            <span className="font-semibold">
              4.96
            </span>
          </div>

          <span>·</span>

          <button
            type="button"
            aria-label="Read 182 reviews"
            className="rounded-sm font-medium underline underline-offset-2 transition-colors hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
          >
            182 reviews
          </button>

          <span>·</span>

          <button
            type="button"
            aria-label="View listing location in Candolim, Goa, India"
            className="rounded-sm font-medium underline underline-offset-2 transition-colors hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
          >
            Candolim, Goa, India
          </button>

        </div>

        {/* Right Side */}
        <div className="flex items-center gap-6">

          <button
            type="button"
            aria-label="Share this listing"
            className="flex items-center gap-2 rounded-lg px-2 py-1 transition-colors hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
          >
            <Share
              aria-hidden="true"
              size={18}
            />
            <span className="text-sm font-medium underline">
              Share
            </span>
          </button>

          <button
            type="button"
            aria-label="Save this listing"
            className="flex items-center gap-2 rounded-lg px-2 py-1 transition-colors hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
          >
            <Heart
              aria-hidden="true"
              size={18}
            />
            <span className="text-sm font-medium underline">
              Save
            </span>
          </button>

        </div>

      </div>

    </section>
  );
};

export default PropertyDetails;
