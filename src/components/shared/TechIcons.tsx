import type { SVGProps } from "react";

type TechIconProps = SVGProps<SVGSVGElement> & {
  name: string;
};

/**
 * Símbolos vetoriais limpos e consistentes para tecnologias usadas na BragaCode
 * (página Sobre e seção expansível Detalhes técnicos dos cases).
 */
export function TechIcon({ name, className = "h-5 w-5", ...props }: TechIconProps) {
  const key = name.toLowerCase();

  if (key.includes("next")) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true" {...props}>
        <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10c1.827 0 3.539-.49 5.012-1.345L9.963 10.65v5.65H8.5V8.2h1.68l7.614 10.742A9.956 9.956 0 0 0 22 12c0-5.523-4.477-10-10-10Zm3.5 11.44-1.45-2.06V8.2h1.45v5.24Z" />
      </svg>
    );
  }

  if (key.includes("react")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true" {...props}>
        <circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
      </svg>
    );
  }

  if (key.includes("typescript")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
        <rect x="2.5" y="2.5" width="19" height="19" rx="3" stroke="currentColor" strokeWidth="1.65" />
        <path
          d="M6.8 11.2h5.2v1.5h-1.85v5.8H8.65v-5.8H6.8v-1.5Zm6.65 5.45c.55.34 1.32.56 2.04.56.78 0 1.24-.3 1.24-.81 0-.49-.37-.76-1.35-1.08-1.3-.43-2.08-1.06-2.08-2.17 0-1.26 1.03-2.16 2.68-2.16.82 0 1.48.17 1.93.41l-.44 1.38a3.2 3.2 0 0 0-1.48-.36c-.72 0-1.13.3-1.13.73 0 .48.4.72 1.44 1.09 1.36.47 2 1.13 2 2.2 0 1.26-.98 2.23-2.84 2.23-.91 0-1.76-.22-2.25-.51l.24-1.5Z"
          fill="currentColor"
        />
      </svg>
    );
  }

  if (key.includes("tailwind")) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true" {...props}>
        <path d="M12 6.5c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35-.98-1-2.12-2.15-4.59-2.15ZM7 12.5c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35-.98-1-2.12-2.15-4.59-2.15Z" />
      </svg>
    );
  }

  if (key.includes("python")) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true" {...props}>
        <path d="M11.9 2.5c-4.4 0-4.1 1.9-4.1 1.9v2h4.2v.6H6.1S3 6.6 3 11.1c0 4.5 2.7 4.3 2.7 4.3h1.6v-2.1s-.1-2.7 2.6-2.7h4.5s2.5 0 2.5-2.4V4.9s.4-2.4-5-2.4Zm-2.2 1.4a.85.85 0 1 1 0 1.7.85.85 0 0 1 0-1.7Z" />
        <path
          opacity="0.74"
          d="M12.1 21.5c4.4 0 4.1-1.9 4.1-1.9v-2H12v-.6h5.9s3.1.4 3.1-4.1c0-4.5-2.7-4.3-2.7-4.3h-1.6v2.1s.1 2.7-2.6 2.7H9.6s-2.5 0-2.5 2.4v3.3s-.4 2.4 5 2.4Zm2.2-1.4a.85.85 0 1 1 0-1.7.85.85 0 0 1 0 1.7Z"
        />
      </svg>
    );
  }

  if (key.includes("node")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" className={className} aria-hidden="true" {...props}>
        <path d="M12 2.4 20 7v10l-8 4.6L4 17V7l8-4.6Z" strokeLinejoin="round" />
        <path d="M9.4 15.2V8.8l5.2 6.4V8.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (key.includes("postgres")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true" {...props}>
        <ellipse cx="12" cy="6.5" rx="7" ry="3" />
        <path d="M5 6.5v11c0 1.66 3.13 3 7 3s7-1.34 7-3v-11" />
        <path d="M5 12c0 1.66 3.13 3 7 3s7-1.34 7-3" />
      </svg>
    );
  }

  if (key.includes("docker")) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true" {...props}>
        <path d="M13 6h2.2v2H13V6Zm-2.7 0h2.2v2h-2.2V6ZM7.6 6h2.2v2H7.6V6Zm5.4 2.5h2.2v2H13v-2Zm-2.7 0h2.2v2h-2.2v-2Zm-2.7 0h2.2v2H7.6v-2Zm-2.7 0h2.2v2H4.9v-2Zm10.8 0h2.2v2h-2.2v-2Zm5.6 1.7c-.5-.35-1.55-.45-2.35-.25-.18-.95-.78-1.7-1.52-2.2l-.3-.2-.22.3c-.45.6-.62 1.55-.52 2.32-.12.08-.45.28-1.08.28H2.8c-.2 1.6.1 3.7 1.38 5.2 1.25 1.46 3.12 2.2 5.55 2.2 5.28 0 9.18-2.43 11.02-6.85.72.02 2.28.02 3.07-1.52l.1-.2-.62-.38Z" />
      </svg>
    );
  }

  if (key.includes("wordpress")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true" {...props}>
        <circle cx="12" cy="12" r="9.2" />
        <path
          d="M6.2 9.2h2.2l2.2 7.2 1.8-5.3-1-2.7h2.1l2.1 7.2 1.8-5.5c.3-.9.1-1.7-.4-2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (key.includes("woo")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true" {...props}>
        <rect x="2.5" y="4.5" width="19" height="12.5" rx="2.5" />
        <path d="M9.5 17 8 20l4.5-3" strokeLinejoin="round" />
        <path d="M6 8.5 7.4 13l1.6-3.4 1.6 3.4L12 8.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="14.5" cy="10.8" r="1.5" />
        <circle cx="18" cy="10.8" r="1.5" />
      </svg>
    );
  }

  if (key.includes("webhook")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" className={className} aria-hidden="true" {...props}>
        <circle cx="12" cy="5.5" r="2.2" />
        <circle cx="6" cy="16.5" r="2.2" />
        <circle cx="18" cy="16.5" r="2.2" />
        <path d="M10.7 7.4 7.2 14.5M13.3 7.4l3.5 7.1M8.2 16.5h7.6" strokeLinecap="round" />
      </svg>
    );
  }

  if (key.includes("linux")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" className={className} aria-hidden="true" {...props}>
        <rect x="3" y="4" width="18" height="16" rx="2.5" />
        <path d="m7.5 9.5 3 2.5-3 2.5M12.5 14.5h4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  // Fallback limpo para REST API e protocolos
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" className={className} aria-hidden="true" {...props}>
      <path d="M8.5 8 4.5 12l4 4M15.5 8l4 4-4 4M13.2 6.5l-2.4 11" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
