import { useState } from "react";

/**
 * Pixel Code monogram: an overlapped serif P and C, split by the studio's
 * centre rule. Used wherever only the mark fits.
 */
export function PixelCodeMark({ className = "h-12 w-12" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      role="img"
      aria-label="Pixel Code monogram"
      className={className}
    >
      <line x1="32" y1="2" x2="32" y2="62" stroke="currentColor" strokeWidth="0.9" opacity="0.55" />
      <text
        x="33.5"
        y="47"
        textAnchor="end"
        fontFamily="Georgia, 'Iowan Old Style', 'Times New Roman', serif"
        fontSize="46"
        fill="currentColor"
      >
        P
      </text>
      <text
        x="30.5"
        y="47"
        textAnchor="start"
        fontFamily="Georgia, 'Iowan Old Style', 'Times New Roman', serif"
        fontSize="46"
        fill="currentColor"
      >
        C
      </text>
    </svg>
  );
}

/**
 * The studio logo: the supplied artwork, with its plate keyed out so it drops
 * onto the dark surfaces. If the file is missing the monogram above stands in,
 * so the section never renders a broken image.
 */
export function PixelCodeLogo({ className = "h-12 w-12" }: { className?: string }) {
  const [missing, setMissing] = useState(false);

  if (missing) return <PixelCodeMark className={className} />;

  return (
    <img
      src="/pixel-code-logo.png"
      alt="Pixel Code logo"
      onError={() => setMissing(true)}
      className={`${className} object-contain`}
    />
  );
}
