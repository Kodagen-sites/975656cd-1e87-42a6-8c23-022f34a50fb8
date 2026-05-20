"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "Georgia, serif", padding: "4rem", textAlign: "center" }}>
        <h1 style={{ fontSize: "2.5rem", letterSpacing: "-0.025em" }}>Something stopped working.</h1>
        <p style={{ marginTop: "1rem", color: "#555" }}>The studio noted the error.</p>
        <button
          type="button"
          onClick={() => reset()}
          style={{ marginTop: "2rem", padding: "0.75rem 1.5rem", background: "#0a0a0a", color: "#f4ebe2", border: 0, cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.28em", fontSize: 12 }}
        >
          Try again
        </button>
      </body>
    </html>
  );
}
