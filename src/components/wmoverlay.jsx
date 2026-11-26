export default function wmoverlay() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden select-none"
    >
      <svg className="h-full w-full">
        <defs>
          <pattern
            id="fyanisme-watermark"
            width="360"
            height="170"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(-24)"
          >
            <text
              x="16"
              y="55"
              fill="#88929B"
              fillOpacity="0.4"
              fontFamily="'Inter', sans-serif"
              fontWeight="800"
              fontSize="18"
              letterSpacing="3"
            >
              DEMO FYANISME PROJECT
            </text>
            <text
              x="196"
              y="140"
              fill="#88929B"
              fillOpacity="0.4"
              fontFamily="'Inter', sans-serif"
              fontWeight="800"
              fontSize="18"
              letterSpacing="3"
            >
              DEMO FYANISME PROJECT
            </text>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#fyanisme-watermark)" />
      </svg>
    </div>
  );
}