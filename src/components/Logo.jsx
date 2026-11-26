export default function Logo({ variant = "white", className = "h-9 w-auto" }) {
  const accentColor = variant === "green" ? "#00AA13" : "#4ADE80";
  const textColor = variant === "green" ? "#00AA13" : "#FFFFFF";
  const checkStroke = variant === "green" ? "#FFFFFF" : "#101820";

  return (
    <svg
      viewBox="0 0 245 58"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="safewash"
    >
      <path
        d="M12 20.5L19.5 17.5L27 20.5V27.2C27 32.1 23.8 36.5 19.5 38C15.2 36.5 12 32.1 12 27.2V20.5Z"
        fill={accentColor}
      />
      <path
        d="M16.5 27.2L18.6 29.3L22.8 25.1"
        stroke={checkStroke}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M19.5 15.5C23.5 11.2 30.5 10.5 36.5 13.5"
        stroke={accentColor}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M19.5 40.5C23.5 44.5 29.5 45.2 34.5 42.5"
        stroke={accentColor}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M35 12.8C35 9.8 37.5 7.5 40.5 7.5C43.5 7.5 46 9.8 46 12.8H35Z"
        fill={accentColor}
      />
      <rect x="33.5" y="12.5" width="14" height="2" rx="1" fill={accentColor} />
      <path
        d="M97 15.5C97 12.5 99.5 10.2 102.5 10.2C105.5 10.2 108 12.5 108 15.5H97Z"
        fill={accentColor}
      />
      <rect x="95.5" y="15.2" width="14" height="2" rx="1" fill={accentColor} />
      <path
        d="M148 18C162 12 178 13.5 193 17.5C201 19.5 208 17 212 12"
        stroke={accentColor}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M188 14C194 9.5 201 8 205 10.5C202 13 196 14.5 188 14Z"
        fill={accentColor}
      />
      <circle cx="144" cy="12" r="4.2" fill={accentColor} />
      <circle cx="154" cy="8.5" r="2.6" fill={accentColor} />
      <circle cx="137" cy="6.5" r="1.8" fill={accentColor} />
      <text
        x="31"
        y="41"
        fill={textColor}
        fontFamily="'Plus Jakarta Sans', sans-serif"
        fontWeight="800"
        fontSize="33"
        letterSpacing="-1.2"
      >
        safewash
      </text>
    </svg>
  );
}