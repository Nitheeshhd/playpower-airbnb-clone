import { BadgeCheck, DoorOpen, MapPinned } from "lucide-react";

const HostInfo = () => {
  return (
    <section className="border-b border-gray-200 pb-10">

      {/* Host Header */}
      <div className="flex items-center justify-between">

        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-gray-950">
            Entire rental unit hosted by Rahul
          </h2>

          <p className="mt-2 text-gray-600">
            2 guests · 1 bedroom · 1 bed · 1 bathroom
          </p>
        </div>

        <img
          src="https://i.pravatar.cc/100?img=12"
          alt="Rahul host profile photo"
          decoding="async"
          className="h-14 w-14 rounded-full object-cover"
        />

      </div>

      {/* Feature List */}
      <div className="mt-10 space-y-8">

        <div className="flex gap-5">
          <BadgeCheck
            aria-hidden="true"
            className="mt-1"
            size={26}
          />

          <div>
            <h3 className="font-semibold text-gray-900">
              Superhost
            </h3>

            <p className="mt-1 text-gray-600">
              Experienced host with excellent ratings and hospitality.
            </p>
          </div>
        </div>

        <div className="flex gap-5">
          <DoorOpen
            aria-hidden="true"
            className="mt-1"
            size={26}
          />

          <div>
            <h3 className="font-semibold text-gray-900">
              Self check-in
            </h3>

            <p className="mt-1 text-gray-600">
              Easily access the property using the smart lock.
            </p>
          </div>
        </div>

        <div className="flex gap-5">
          <MapPinned
            aria-hidden="true"
            className="mt-1"
            size={26}
          />

          <div>
            <h3 className="font-semibold text-gray-900">
              Great location
            </h3>

            <p className="mt-1 text-gray-600">
              95% of recent guests rated the location 5 stars.
            </p>
          </div>
        </div>

      </div>

    </section>
  );
};

export default HostInfo;
