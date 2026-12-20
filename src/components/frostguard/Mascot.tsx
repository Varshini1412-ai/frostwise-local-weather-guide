// "Frosty", the FrostGuard penguin in a winter cap and scarf.
export function Mascot({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 220" className={className} role="img" aria-label="Frosty the penguin in a winter cap and scarf">
      <ellipse cx="100" cy="208" rx="62" ry="8" className="fill-background/60" />
      <ellipse cx="74" cy="200" rx="20" ry="9" className="fill-risk-high" />
      <ellipse cx="126" cy="200" rx="20" ry="9" className="fill-risk-high" />
      <ellipse cx="100" cy="132" rx="66" ry="74" className="fill-secondary stroke-primary/50" strokeWidth="2" />
      <ellipse cx="36" cy="140" rx="12" ry="34" transform="rotate(14 36 140)" className="fill-secondary stroke-primary/50" strokeWidth="2" />
      <ellipse cx="164" cy="140" rx="12" ry="34" transform="rotate(-14 164 140)" className="fill-secondary stroke-primary/50" strokeWidth="2" />
      <ellipse cx="100" cy="146" rx="44" ry="54" className="fill-foreground" />
      <circle cx="100" cy="76" r="48" className="fill-secondary stroke-primary/50" strokeWidth="2" />
      <ellipse cx="100" cy="86" rx="36" ry="30" className="fill-foreground" />
      <circle cx="84" cy="78" r="6" className="fill-background" />
      <circle cx="116" cy="78" r="6" className="fill-background" />
      <circle cx="86" cy="76" r="2" className="fill-foreground" />
      <circle cx="118" cy="76" r="2" className="fill-foreground" />
      <circle cx="72" cy="94" r="7" className="fill-risk-danger/40" />
      <circle cx="128" cy="94" r="7" className="fill-risk-danger/40" />
      <path d="M90 90h20l-10 12z" className="fill-risk-high" />
      <path d="M54 62c2-34 24-50 46-50s44 16 46 50c-30-10-62-10-92 0z" className="fill-risk-danger" />
      <rect x="50" y="54" width="100" height="14" rx="7" className="fill-foreground" />
      <circle cx="100" cy="10" r="10" className="fill-foreground" />
      <rect x="52" y="112" width="96" height="18" rx="9" className="fill-primary" />
      <rect x="112" y="122" width="20" height="44" rx="8" className="fill-primary" />
      <path d="M112 152h20M112 142h20" className="stroke-primary-foreground/50" strokeWidth="3" />
    </svg>
  );
}
