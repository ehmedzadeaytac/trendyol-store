import Link from "next/link";

const features = [
  { icon: "🚚", title: "Fast Delivery", text: "2-3 days" },
  { icon: "🛡️", title: "Secure Payment", text: "100% safe" },
  { icon: "↩️", title: "Easy Returns", text: "14-day policy" },
  { icon: "🎧", title: "24/7 Support", text: "We are here for you" },
];

export default function HomePage() {
  return (
    <div className="space-y-8">
      <section className="rounded-3xl bg-gradient-to-r from-orange-500 to-orange-400 px-8 py-16 text-white sm:px-12">
        <h1 className="max-w-xl text-4xl font-bold sm:text-5xl">
          Discover the Latest Tech Products
        </h1>
        <p className="mt-4 max-w-md text-orange-50">
          Laptops, phones, accessories and more. Built with Next.js.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/products"
            className="rounded-lg bg-white px-6 py-3 font-semibold text-orange-500 transition hover:bg-orange-50"
          >
            Explore Products →
          </Link>
          <Link
            href="/tasks"
            className="rounded-lg border border-white px-6 py-3 font-semibold transition hover:bg-white/10"
          >
            View Tasks
          </Link>
        </div>
      </section>

      <section className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {features.map((feature) => (
          <div
            key={feature.title}
            className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-white p-4"
          >
            <span className="text-3xl">{feature.icon}</span>
            <div>
              <p className="font-semibold">{feature.title}</p>
              <p className="text-sm text-gray-500">{feature.text}</p>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
