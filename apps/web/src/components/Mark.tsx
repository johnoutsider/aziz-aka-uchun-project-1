export function Mark({ stroke = "#162C7A" }: { stroke?: string }) {
  return (
    <svg className="mark" viewBox="0 0 50 50" aria-hidden="true">
      <rect x="9" y="9" width="32" height="32" fill="none" stroke={stroke} strokeWidth="1.6" />
      <rect x="9" y="9" width="32" height="32" fill="none" stroke="#1D74F5" strokeWidth="1.6" transform="rotate(45 25 25)" />
      <circle cx="25" cy="25" r="5" fill="#10B981" />
    </svg>
  );
}
