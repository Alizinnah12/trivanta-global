interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = 'w-8 h-8' }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="1"
        y="1"
        width="34"
        height="34"
        rx="8"
        fill="rgba(29, 99, 208, 0.16)"
        stroke="rgba(116, 190, 255, 0.55)"
        strokeWidth="1.2"
      />
      <path
        d="M10.5 12H25.5M18 12V24.5"
        stroke="#74BEFF"
        strokeWidth="2.4"
        strokeLinecap="square"
      />
      <path
        d="M13 17H15.5M20.5 17H23"
        stroke="rgba(255, 255, 255, 0.65)"
        strokeWidth="1.4"
        strokeLinecap="square"
      />
    </svg>
  );
}
