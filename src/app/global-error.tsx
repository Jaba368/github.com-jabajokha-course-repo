"use client";

// Fallback for errors thrown in the root layout itself. Must render its own
// <html>/<body> because it replaces the root layout.
export default function GlobalError({ reset }: { reset: () => void }) {
  return (
    <html lang="ka">
      <body
        style={{
          fontFamily: "system-ui, sans-serif",
          display: "flex",
          minHeight: "100vh",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "1rem",
          textAlign: "center",
          padding: "1.5rem",
        }}
      >
        <h1 style={{ fontSize: "1.5rem", fontWeight: 700 }}>დაფიქსირდა შეცდომა</h1>
        <p style={{ color: "#64748b" }}>სცადეთ გვერდის განახლება.</p>
        <button
          onClick={() => reset()}
          style={{
            borderRadius: "9999px",
            background: "#2fa18f",
            color: "white",
            padding: "0.6rem 1.4rem",
            border: "none",
            cursor: "pointer",
          }}
        >
          თავიდან ცდა
        </button>
      </body>
    </html>
  );
}
