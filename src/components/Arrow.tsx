export function Arrow({ angle = 0, size = 20 }: { angle?: number; size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path transform={`rotate(${angle} 12 12)`} d="M3 12h17m-7.5-7.5L20 12l-7.5 7.5" />
    </svg>
  );
}
