export function EngineeringMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M32 6 54 19v26L32 58 10 45V19L32 6Z" />
      <path d="M32 18 44 25v14l-12 7-12-7V25l12-7Z" />
      <path d="M32 18v-6M32 52v-6M44 25l5-3M15 42l5-3M44 39l5 3M15 22l5 3" />
      <circle cx="32" cy="32" r="4" />
    </svg>
  );
}

export function WritingMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M14 14c7-2 12-2 18 0 6-2 11-2 18 0v34c-7-2-12-2-18 0-6-2-11-2-18 0V14Z" />
      <path d="M32 14v34" />
      <path d="M20 22c3-.6 5-.6 8 0M20 28c3-.6 5-.6 8 0M20 34c3-.6 5-.6 8 0" />
      <path d="M36 22c3-.6 5-.6 8 0M36 28c3-.6 5-.6 8 0M36 34c3-.6 5-.6 8 0" />
      <path d="M46 10 50 6c2-2 5-2 7 0s2 5 0 7l-9 9-5-5 3-7Z" />
    </svg>
  );
}
