// Decorative falling snow. Positions come from the index so server and browser render the same flakes.
export function Snowfall({ count = 36 }: { count?: number }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: count }, (_, i) => {
        const size = 2 + (i % 4) * 1.5;
        return (
          <span
            key={i}
            className="snowflake"
            style={{
              left: `${(i * 37) % 100}%`,
              width: size,
              height: size,
              opacity: 0.25 + (i % 5) * 0.12,
              animationDuration: `${9 + (i % 7) * 2.3}s`,
              animationDelay: `${-((i * 1.7) % 14)}s`,
            }}
          />
        );
      })}
    </div>
  );
}
