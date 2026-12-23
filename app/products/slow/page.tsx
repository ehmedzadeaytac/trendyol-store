import { connection } from "next/server";

// Test page: waits 4 seconds so we can see loading.tsx
export default async function SlowPage() {
  await connection();
  await new Promise((resolve) => setTimeout(resolve, 4000));

  return <h1 className="text-3xl font-bold">Products Loaded Successfully</h1>;
}
