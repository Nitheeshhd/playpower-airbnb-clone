import { Heart } from "lucide-react";

interface ListingCardProps {
  image: string;
  title: string;
  price: string;
  rating: number;
}

const ListingCard = ({
  image,
  title,
  price,
  rating,
}: ListingCardProps) => {
  return (
    <div className="group cursor-pointer">

      <div className="relative overflow-hidden rounded-3xl">

        <img
          src={image}
          alt={title}
          loading="lazy"
          decoding="async"
          className="h-72 w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />

        <div className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-semibold shadow">
          Guest favourite
        </div>

        <button
          type="button"
          aria-label={`Save ${title}`}
          className="absolute right-3 top-3 rounded-full bg-white/80 p-2 transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
        >
          <Heart
            aria-hidden="true"
            size={18}
          />
        </button>

      </div>

      <div className="mt-3">

        <div className="flex items-center justify-between">

          <h3 className="font-semibold">
            {title}
          </h3>

          <span className="text-sm">
            ★ {rating}
          </span>

        </div>

        <p className="mt-1 text-gray-500">
          {price} for 2 nights
        </p>

      </div>

    </div>
  );
};

export default ListingCard;
