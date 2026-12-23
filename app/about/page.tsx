const stats = [
  { icon: "📦", value: "1K+", label: "Products" },
  { icon: "👥", value: "5K+", label: "Users" },
  { icon: "⭐", value: "4.6", label: "Avg. Rating" },
];

export default function AboutPage() {
  return (
    <div className="space-y-8">
      <section className="grid items-center gap-8 md:grid-cols-2">
        <div>
          <h1 className="text-4xl font-bold">About Trendyol Store</h1>
          <p className="mt-4 text-gray-600">
            Trendyol Store is a sample e-commerce project built with Next.js. It
            demonstrates modern web development concepts such as routing,
            server and client components, comments, ratings and a clean UI.
          </p>
        </div>
        <div className="flex h-56 items-center justify-center rounded-2xl bg-orange-100 text-8xl">
          🛍️
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-5"
          >
            <span className="text-3xl">{stat.icon}</span>
            <div>
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="text-sm text-gray-500">{stat.label}</p>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
