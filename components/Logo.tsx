interface LogoProps {
  className?: string
  fill?: string
}

export default function Logo({ className = 'w-12 h-12', fill = '#C29D6F' }: LogoProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Greka Galería Logo - Golden Labyrinth"
    >
      {/* Outer Circle */}
      <circle
        cx="50"
        cy="50"
        r="48"
        fill="none"
        stroke={fill}
        strokeWidth="1"
        opacity="0.3"
      />

      {/* Labyrinth Pattern - Greek Key / Greca Pattern */}
      <g fill="none" stroke={fill} strokeWidth="2" strokeLinecap="round">
        {/* Outer spiral */}
        <path d="M 50 10 L 50 25 L 75 25 L 75 50 L 60 50" />
        <path d="M 50 90 L 50 75 L 25 75 L 25 50 L 40 50" />

        {/* Middle spiral */}
        <path d="M 40 40 L 40 30 L 60 30 L 60 40 L 45 40" />
        <path d="M 60 60 L 60 70 L 40 70 L 40 60 L 55 60" />

        {/* Inner square */}
        <rect x="45" y="45" width="10" height="10" fill={fill} opacity="0.6" />

        {/* Connecting lines */}
        <path d="M 30 50 L 40 50" />
        <path d="M 60 50 L 70 50" />
        <path d="M 50 30 L 50 40" />
        <path d="M 50 60 L 50 70" />
      </g>

      {/* Center diamond */}
      <circle cx="50" cy="50" r="3" fill={fill} />
    </svg>
  )
}
