interface ArrowProps {
  direction: string;
  onClick: () => void;
  label: string;
}

export default function Arrow({ direction, onClick, label }: ArrowProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="text-black w-11 h-11 shrink-0 rounded-full flex items-center justify-center cursor-pointer hover:bg-black/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-800"
    >
      <svg
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
        className="w-10 h-10"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d={direction} />
      </svg>
    </button>
  );
}
