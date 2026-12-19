export default function Logo({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <path d="M18 3L32 10.5V25.5L18 33L4 25.5V10.5L18 3Z" stroke="#E50914" strokeWidth="1.75" />
      <path d="M10 21L18 11L26 21H21.5L18 16.5L14.5 21H10Z" fill="#FFFFFF" />
      <circle cx="18" cy="24" r="2" fill="#E50914" />
    </svg>
  );
}