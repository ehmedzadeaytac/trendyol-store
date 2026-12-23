import { connection } from "next/server";

// Test page: throws an error so we can see error.tsx
export default async function DemoErrorPage() {
  await connection();
  throw new Error("Simulated server error");
}
