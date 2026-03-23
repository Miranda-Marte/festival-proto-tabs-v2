"use client";

/**
 * Renders when a runtime error bubbles from a route segment.
 * In dev, check the terminal for the full stack trace as well.
 */
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div
      style={{
        padding: "2rem",
        maxWidth: "36rem",
        margin: "0 auto",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <h1 style={{ fontSize: "1.25rem", marginBottom: "0.75rem" }}>
        Something went wrong
      </h1>
      <p style={{ color: "#444", marginBottom: "1rem" }}>
        {error.message || "Unknown error"}
        {error.digest ? (
          <span style={{ display: "block", marginTop: "0.5rem", fontSize: "0.85rem" }}>
            Digest: {error.digest}
          </span>
        ) : null}
      </p>
      <button
        type="button"
        onClick={() => reset()}
        style={{
          padding: "0.5rem 1rem",
          border: "1px solid #ccc",
          borderRadius: "6px",
          background: "#fafafa",
          cursor: "pointer",
        }}
      >
        Try again
      </button>
    </div>
  );
}
