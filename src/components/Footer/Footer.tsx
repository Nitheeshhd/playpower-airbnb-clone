const Footer = () => {
  return (
    <footer className="mt-16 border-t border-gray-200 bg-gray-50">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-6 text-sm text-gray-600">

        <div>
          © 2026 Airbnb Clone • Privacy • Terms • Sitemap
        </div>

        <div className="flex gap-6">
          <button
            type="button"
            aria-label="Change language"
            className="rounded-sm hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
          >
            English (IN)
          </button>

          <button
            type="button"
            aria-label="Change currency"
            className="rounded-sm hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
          >
            ₹ INR
          </button>

          <button
            type="button"
            aria-label="Open support"
            className="rounded-sm hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
          >
            Support
          </button>

        </div>

      </div>
    </footer>
  );
};

export default Footer;
