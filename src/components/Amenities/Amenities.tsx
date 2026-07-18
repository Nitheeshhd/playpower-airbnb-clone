import {
  Wifi,
  Car,
  Tv,
  Snowflake,
  CookingPot,
  Dumbbell,
} from "lucide-react";

const Amenities = () => {
  const amenities = [
    { icon: Wifi, name: "Wifi" },
    { icon: Car, name: "Free parking" },
    { icon: Tv, name: "TV" },
    { icon: Snowflake, name: "Air conditioning" },
    { icon: CookingPot, name: "Kitchen" },
    { icon: Dumbbell, name: "Gym" },
  ];

  return (
    <section className="border-b border-gray-200 py-10">
      <h2 className="mb-8 text-2xl font-semibold tracking-tight text-gray-950">
        What this place offers
      </h2>

      <div className="grid grid-cols-2 gap-6">

        {amenities.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.name}
              className="flex items-center gap-4"
            >
              <Icon
                aria-hidden="true"
                size={24}
              />

              <span>{item.name}</span>
            </div>
          );
        })}
      </div>

      <button
        type="button"
        aria-label="Show all amenities"
        className="mt-8 rounded-lg border border-black px-6 py-3 font-semibold transition-colors hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
      >
        Show all amenities
      </button>
    </section>
  );
};

export default Amenities;
