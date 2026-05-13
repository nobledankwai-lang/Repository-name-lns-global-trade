export default function PortfolioWebsite() {
  const categories = [
    {
      title: "Smartphones & Accessories",
      description:
        "Latest iPhones, Samsung Galaxy devices, smartwatches, chargers, and premium accessories.",
      price: "From GHS 150",
    },
    {
      title: "Fashion & Sneakers",
      description:
        "Luxury fashion, sneakers, hoodies, cargo wear, watches, and modern streetwear.",
      price: "From GHS 120",
    },
    {
      title: "Beauty & Cosmetics",
      description:
        "Premium skincare, perfumes, cosmetics, makeup kits, and beauty essentials.",
      price: "From GHS 80",
    },
    {
      title: "Auto Parts & Tools",
      description:
        "Car diagnostic tools, LED headlights, jump starters, inflators, and accessories.",
      price: "From GHS 250",
    },
    {
      title: "Imported Foods & Snacks",
      description:
        "Imported snacks, chocolates, cereals, noodles, energy drinks, and beverages.",
      price: "From GHS 20",
    },
    {
      title: "Building Tools & Equipment",
      description:
        "Power drills, welding machines, industrial tools, and professional construction equipment.",
      price: "From GHS 300",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-zinc-950 to-black text-white overflow-hidden">
      <div className="fixed inset-0 opacity-20">
        <div className="absolute top-0 left-0 h-96 w-96 rounded-full bg-yellow-500 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-amber-300 blur-3xl" />
      </div>

      <header className="sticky top-0 z-50 border-b border-yellow-500/10 bg-black/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div>
            <h1 className="text-2xl font-bold tracking-[0.2em] text-yellow-400">
              LNS
            </h1>
            <p className="text-xs text-gray-400">LORD NOBLE STUDIOS</p>
          </div>
        </div>
      </header>

      <section className="relative mx-auto flex max-w-7xl flex-col items-center px-6 py-32 text-center">
        <div className="mb-6 rounded-full border border-yellow-500/20 bg-yellow-500/10 px-6 py-2 text-sm text-yellow-400 backdrop-blur">
          GLOBAL IMPORT • EXPORT • WHOLESALE • E-COMMERCE
        </div>

        <h2 className="max-w-6xl text-5xl font-black leading-tight md:text-7xl lg:text-8xl">
          Premium Global Shopping & Trade Marketplace
        </h2>

        <p className="mt-8 max-w-3xl text-lg leading-relaxed text-gray-400 md:text-xl">
          LORD NOBLE STUDIOS delivers luxury products, international sourcing,
          wholesale trade, and online shopping experiences.
        </p>

        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <button className="rounded-2xl bg-gradient-to-r from-yellow-500 to-amber-300 px-8 py-4 font-semibold text-black shadow-2xl transition hover:scale-105">
            Shop Now
          </button>

          <a
            href="https://wa.me/233502435083"
            className="rounded-2xl border border-yellow-500/30 bg-yellow-500/10 px-8 py-4 font-semibold backdrop-blur transition hover:bg-yellow-500/20"
          >
            WhatsApp Orders
          </a>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-14 text-center">
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-yellow-500">
            Store Collections
          </p>

          <h3 className="text-5xl font-bold">Featured Categories</h3>
        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {categories.map((item, index) => (
            <div
              key={index}
              className="rounded-[32px] border border-yellow-500/20 bg-white/5 p-6 backdrop-blur"
            >
              <div className="mb-6 aspect-square rounded-[28px] bg-gradient-to-br from-yellow-700/20 via-zinc-900 to-black shadow-2xl" />

              <div className="flex items-center justify-between">
                <h4 className="text-2xl font-bold">{item.title}</h4>

                <span className="rounded-full bg-yellow-500/10 px-3 py-1 text-sm text-yellow-400">
                  {item.price}
                </span>
              </div>

              <p className="mt-4 text-gray-400 leading-relaxed">
                {item.description}
              </p>

              <div className="mt-8 flex gap-3">
                <button className="flex-1 rounded-2xl bg-gradient-to-r from-yellow-500 to-amber-300 px-5 py-3 font-semibold text-black shadow-xl">
                  Add to Cart
                </button>

                <button className="rounded-2xl border border-yellow-500/20 bg-white/5 px-5 py-3 font-medium">
                  View
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}