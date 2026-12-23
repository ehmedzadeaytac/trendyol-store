export default function ProductsLoading() {
  return (
    <div className="animate-pulse">
      <div className="mb-8 h-10 w-48 rounded bg-gray-200" />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, index) => (
          <div key={index} className="rounded-2xl border border-gray-200 bg-white p-4">
            <div className="h-40 rounded-xl bg-gray-200" />
            <div className="mt-4 h-4 w-1/3 rounded bg-gray-200" />
            <div className="mt-3 h-5 w-3/4 rounded bg-gray-200" />
            <div className="mt-3 h-6 w-1/4 rounded bg-gray-200" />
          </div>
        ))}
      </div>
    </div>
  );
}
