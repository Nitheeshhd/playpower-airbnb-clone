import ListingCard from "../ListingCard/ListingCard";
import { listings } from "../../data/listings";

interface Props {
  title: string;
}

const ListingSection = ({ title }: Props) => {
  return (
    <section className="mx-auto mt-12 max-w-7xl px-8">

      <div className="mb-6 flex items-center gap-2">

        <h2 className="text-4xl font-bold">
          {title}
        </h2>

        <span
          aria-hidden="true"
          className="text-3xl"
        >
          →
        </span>

      </div>

      <div className="grid grid-cols-4 gap-6">

        {listings.map((listing, index) => (
          <ListingCard
            key={index}
            {...listing}
          />
        ))}

      </div>

    </section>
  );
};

export default ListingSection;
