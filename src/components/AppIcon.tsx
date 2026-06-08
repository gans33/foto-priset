import type { AppId } from "../types";

type Props = {
  appId: AppId;
  size?: number;
  enabled?: boolean;
};

/**
 * Custom SVG icons for each editing app.
 * Inspired by each app's signature color & style (not official logos).
 */
export default function AppIcon({ appId, size = 28, enabled = true }: Props) {
  const opacity = enabled ? 1 : 0.4;

  switch (appId) {
    case "lightroom":
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" style={{ opacity }}>
          <defs>
            <linearGradient id="lr-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#001e36" />
              <stop offset="100%" stopColor="#0a3d6b" />
            </linearGradient>
          </defs>
          <rect width="32" height="32" rx="7" fill="url(#lr-grad)" />
          <text
            x="16"
            y="21"
            textAnchor="middle"
            fill="#31A8FF"
            fontSize="14"
            fontWeight="bold"
            fontFamily="Arial, sans-serif"
          >
            Lr
          </text>
        </svg>
      );

    case "vsco":
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" style={{ opacity }}>
          <rect width="32" height="32" rx="7" fill="#ffffff" />
          <circle cx="16" cy="16" r="9" fill="none" stroke="#000" strokeWidth="2.5" />
          <circle cx="16" cy="16" r="3" fill="#000" />
        </svg>
      );

    case "snapseed":
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" style={{ opacity }}>
          <defs>
            <linearGradient id="ss-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0f9d58" />
              <stop offset="100%" stopColor="#006c3a" />
            </linearGradient>
          </defs>
          <rect width="32" height="32" rx="7" fill="url(#ss-grad)" />
          <path
            d="M10 16 L16 10 L22 16 L16 22 Z"
            fill="#fff"
          />
        </svg>
      );

    case "photoshop":
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" style={{ opacity }}>
          <rect width="32" height="32" rx="7" fill="#001e36" />
          <text
            x="16"
            y="21"
            textAnchor="middle"
            fill="#31A8FF"
            fontSize="14"
            fontWeight="bold"
            fontFamily="Arial, sans-serif"
          >
            Ps
          </text>
        </svg>
      );

    case "captureone":
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" style={{ opacity }}>
          <defs>
            <linearGradient id="c1-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f28c28" />
              <stop offset="100%" stopColor="#d9541e" />
            </linearGradient>
          </defs>
          <rect width="32" height="32" rx="7" fill="url(#c1-grad)" />
          <text
            x="16"
            y="21"
            textAnchor="middle"
            fill="#fff"
            fontSize="12"
            fontWeight="bold"
            fontFamily="Arial, sans-serif"
          >
            C1
          </text>
        </svg>
      );

    case "tezza":
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" style={{ opacity }}>
          <rect width="32" height="32" rx="7" fill="#1a1a1a" />
          <text
            x="16"
            y="22"
            textAnchor="middle"
            fill="#e8b4b8"
            fontSize="16"
            fontStyle="italic"
            fontWeight="bold"
            fontFamily="Georgia, serif"
          >
            T
          </text>
        </svg>
      );

    case "darkroom":
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" style={{ opacity }}>
          <rect width="32" height="32" rx="7" fill="#1e1e1e" />
          <circle cx="16" cy="16" r="8" fill="none" stroke="#fff" strokeWidth="2" />
          <circle cx="16" cy="16" r="3" fill="#fff" />
          <path d="M16 5 L16 8 M16 24 L16 27 M5 16 L8 16 M24 16 L27 16" stroke="#fff" strokeWidth="1.5" />
        </svg>
      );

    case "rni":
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" style={{ opacity }}>
          <rect width="32" height="32" rx="7" fill="#2a2416" />
          <rect x="6" y="10" width="20" height="12" rx="1" fill="#c9a961" />
          <circle cx="16" cy="16" r="3" fill="#2a2416" />
          <rect x="9" y="12" width="3" height="3" fill="#2a2416" />
        </svg>
      );

    case "remini":
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" style={{ opacity }}>
          <defs>
            <linearGradient id="re-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#667eea" />
              <stop offset="100%" stopColor="#764ba2" />
            </linearGradient>
          </defs>
          <rect width="32" height="32" rx="7" fill="url(#re-grad)" />
          <path
            d="M9 20 L13 12 L16 18 L19 14 L23 20"
            fill="none"
            stroke="#fff"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="16" cy="10" r="1.5" fill="#fff" />
        </svg>
      );

    case "ld":
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" style={{ opacity }}>
          <defs>
            <linearGradient id="ld-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ff6b6b" />
              <stop offset="100%" stopColor="#ee5a6f" />
            </linearGradient>
          </defs>
          <rect width="32" height="32" rx="7" fill="url(#ld-grad)" />
          <text
            x="16"
            y="21"
            textAnchor="middle"
            fill="#fff"
            fontSize="13"
            fontWeight="bold"
            fontFamily="Arial, sans-serif"
          >
            LD
          </text>
        </svg>
      );

    case "wink":
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" style={{ opacity }}>
          <defs>
            <linearGradient id="wink-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ff69b4" />
              <stop offset="100%" stopColor="#ff1493" />
            </linearGradient>
          </defs>
          <rect width="32" height="32" rx="7" fill="url(#wink-grad)" />
          {/* Wink eye */}
          <ellipse cx="16" cy="15" rx="7" ry="4" fill="#fff" />
          <circle cx="16" cy="15" r="2.5" fill="#000" />
          <path
            d="M12 21 Q16 23 20 21"
            fill="none"
            stroke="#fff"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    default:
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" style={{ opacity }}>
          <rect width="32" height="32" rx="7" fill="#333" />
        </svg>
      );
  }
}
