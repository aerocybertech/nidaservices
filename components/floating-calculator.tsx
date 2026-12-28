import Link from "next/link";

export function FloatingCalculator() {
  return (
    <Link className="float-calc" href="/zakat" aria-label="Zakat Calculator">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="4.2" y="2.2" width="15.6" height="19.6" rx="2.2" fill="currentColor" />
        <rect x="6.4" y="4.4" width="11.2" height="4.1" rx="0.7" fill="#fff" />
        <rect x="6.5" y="10.4" width="3.1" height="2.5" rx="0.45" fill="#fff" />
        <rect x="10.45" y="10.4" width="3.1" height="2.5" rx="0.45" fill="#fff" />
        <rect x="14.4" y="10.4" width="3.1" height="2.5" rx="0.45" fill="#fff" />
        <rect x="6.5" y="14.1" width="3.1" height="2.5" rx="0.45" fill="#fff" />
        <rect x="10.45" y="14.1" width="3.1" height="2.5" rx="0.45" fill="#fff" />
        <rect x="14.4" y="14.1" width="3.1" height="5.1" rx="0.45" fill="#fff" />
        <rect x="6.5" y="17.8" width="7.05" height="2.4" rx="0.45" fill="#fff" />
      </svg>
    </Link>
  );
}
