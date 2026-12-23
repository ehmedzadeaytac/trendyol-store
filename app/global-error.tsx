"use client";

export default function GlobalError({ reset }: { error: Error; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "sans-serif", textAlign: "center", padding: "80px 20px" }}>
        <h1>Application Error</h1>
        <p>The application could not be loaded.</p>
        <button type="button" onClick={() => reset()}>
          Try Again
        </button>
      </body>
    </html>
  );
}
