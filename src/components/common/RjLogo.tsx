interface RjLogoProps {
  className?: string;
}

export function RjLogo({ className = 'h-8 w-auto' }: RjLogoProps) {
  return (
    <svg
      viewBox="0 0 96 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="rj-logo-grad" x1="4" y1="4" x2="92" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8B5CF6" />
          <stop offset="55%" stopColor="#6366F1" />
          <stop offset="100%" stopColor="#3B82F6" />
        </linearGradient>
      </defs>
      {/* Flowing, slightly cursive R */}
      <path
        d="M14 40C15.5 31 18.5 18 20.5 10.5C21 8.8 22.4 8 24.2 8H34.5C42.2 8 46.8 11.8 45.6 18.2C44.6 23.4 39.8 26.8 33.4 27.6C35.8 30.8 39.5 35.8 43.2 39.6C44.2 40.6 45.6 40.8 47.2 40.2"
        stroke="url(#rj-logo-grad)"
        strokeWidth="6.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10.5 22.5C15.2 21.8 20.5 21.8 26.5 22.2"
        stroke="url(#rj-logo-grad)"
        strokeWidth="5.4"
        strokeLinecap="round"
      />
      {/* Flowing, slightly cursive J */}
      <path
        d="M60.5 10.5C65.5 9.8 71.5 9.5 78.5 9.5M70.5 10.2C68.5 19.5 66.8 27.5 65.2 33.5C63.6 39.6 58.4 43.5 52.2 43.5C48.2 43.5 45.6 41.8 44.5 39.4"
        stroke="url(#rj-logo-grad)"
        strokeWidth="6.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
