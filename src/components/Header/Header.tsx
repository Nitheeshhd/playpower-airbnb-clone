import {
  Globe,
  Menu,
  Search,
  UserCircle2,
} from "lucide-react";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-8">

        <button
          type="button"
          aria-label="Go to Airbnb home"
          className="flex cursor-pointer items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-2"
        >
          <span className="text-4xl font-bold tracking-tight text-rose-500">
            airbnb
          </span>
        </button>

        <div className="flex items-center rounded-full border border-gray-300 bg-white px-2 py-2 shadow-sm transition duration-200 hover:shadow-md">

          <button
            type="button"
            aria-label="Choose destination"
            className="rounded-full px-4 py-2 text-sm font-semibold transition-colors hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
          >
            Anywhere
          </button>

          <div
            aria-hidden="true"
            className="h-5 border-l border-gray-300"
          />

          <button
            type="button"
            aria-label="Choose travel dates"
            className="rounded-full px-4 py-2 text-sm font-semibold transition-colors hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
          >
            Any week
          </button>

          <div
            aria-hidden="true"
            className="h-5 border-l border-gray-300"
          />

          <button
            type="button"
            aria-label="Add guests"
            className="rounded-full px-4 py-2 text-sm text-gray-500 transition-colors hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
          >
            Add guests
          </button>

          <button
            type="button"
            aria-label="Search stays"
            className="ml-2 rounded-full bg-rose-500 p-2 text-white transition hover:scale-105 hover:bg-rose-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-600 focus-visible:ring-offset-2"
          >
            <Search
              aria-hidden="true"
              size={16}
              strokeWidth={3}
            />
          </button>

        </div>

        <div className="flex items-center gap-4">

          <button
            type="button"
            aria-label="Airbnb your home"
            className="whitespace-nowrap rounded-full px-4 py-3 text-sm font-semibold transition hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
          >
            Airbnb your home
          </button>

          <button
            type="button"
            aria-label="Choose language and currency"
            className="rounded-full p-3 transition hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
          >
            <Globe
              aria-hidden="true"
              size={18}
            />
          </button>

          <button
            type="button"
            aria-label="Open user menu"
            className="flex items-center gap-3 rounded-full border border-gray-300 px-3 py-2 shadow-sm transition hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
          >

            <Menu
              aria-hidden="true"
              size={18}
            />

            <UserCircle2
              aria-hidden="true"
              size={32}
              className="text-gray-500"
            />

          </button>

        </div>

      </div>
    </header>
  );
};

export default Header;
