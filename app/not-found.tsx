export default function NotFound() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        background: "#05070d",
        color: "#f5f5f5",
        fontFamily: "Helvetica, Arial, sans-serif",
        padding: "2rem 1rem",
        textAlign: "center",
      }}
    >
      <div style={{ maxWidth: 560 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/quantum-raccoon.webp"
          alt="The Quantum Raccoon at a night window beside a chalk Hilbert-sphere drawing and a cup of tea"
          style={{ width: "min(100%, 380px)", borderRadius: 12, border: "1px solid #2a3145" }}
        />
        <h1 style={{ fontSize: "4rem", margin: "1.2rem 0 0.2rem", letterSpacing: -2 }}>404</h1>
        <p style={{ fontFamily: '"Courier New", monospace', color: "#9fb7ff" }}>
          |page⟩ = (|here⟩ + |not here⟩) / √2
        </p>
        <p style={{ lineHeight: 1.6, color: "#c9d1e3" }}>
          The Quantum Raccoon looked through the window, checked the Hilbert sphere, and even peeked
          inside the tea. This page is nowhere to be found. Maybe it collapsed somewhere else.
        </p>
        <a
          href="/"
          style={{
            display: "inline-block",
            marginTop: "0.8rem",
            padding: "0.7rem 1.3rem",
            border: "1px solid #9fb7ff",
            borderRadius: 999,
            color: "#f5f5f5",
            textDecoration: "none",
          }}
        >
          Back to the game
        </a>
      </div>
    </main>
  );
}
