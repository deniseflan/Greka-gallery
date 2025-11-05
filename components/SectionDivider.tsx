export default function SectionDivider() {
  return (
    <div className="w-full flex justify-center my-16">
      <svg
        width="120"
        height="30"
        viewBox="0 0 120 30"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-gold-400"
      >
        {/* Greek Key Pattern Divider */}
        <path
          d="M 10 15 L 20 15 L 20 10 L 30 10 L 30 20 L 20 20 L 20 15"
          stroke="currentColor"
          strokeWidth="1.5"
          fill="none"
        />
        <path
          d="M 50 15 L 60 15 L 60 10 L 70 10 L 70 20 L 60 20 L 60 15"
          stroke="currentColor"
          strokeWidth="1.5"
          fill="none"
        />
        <path
          d="M 90 15 L 100 15 L 100 10 L 110 10 L 110 20 L 100 20 L 100 15"
          stroke="currentColor"
          strokeWidth="1.5"
          fill="none"
        />

        {/* Center diamond */}
        <circle cx="60" cy="15" r="2" fill="currentColor" />
      </svg>
    </div>
  )
}
