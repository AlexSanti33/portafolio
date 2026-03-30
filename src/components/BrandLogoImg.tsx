import { useMemo, useState } from "react";
import "./BrandLogoImg.css";

function initialsFromAlt(alt: string): string {
  const words = alt.split(/\s+/).filter(Boolean);
  if (words.length >= 2) {
    return (words[0][0] + words[1][0]).toUpperCase();
  }
  return alt.slice(0, 2).toUpperCase();
}

type Size = "sm" | "md" | "lg" | "xl";

type Props = {
  src: string;
  alt: string;
  className?: string;
  size?: Size;
};

export function BrandLogoImg({ src, alt, className = "", size = "md" }: Props) {
  const [failed, setFailed] = useState(false);
  const initials = useMemo(() => initialsFromAlt(alt), [alt]);

  if (failed) {
    return (
      <span
        className={`brand-logo-fallback brand-logo-fallback--${size} ${className}`.trim()}
        title={alt}
        aria-label={alt}
      >
        {initials}
      </span>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={`brand-logo-img brand-logo-img--${size} ${className}`.trim()}
      onError={() => setFailed(true)}
      loading="lazy"
      decoding="async"
    />
  );
}
