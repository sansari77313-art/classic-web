import type { ReactNode } from "react";
import type { ApplianceIcon } from "@/data/services";

const paths: Record<ApplianceIcon, ReactNode> = {
  fridge: (
    <>
      <rect x="6" y="3" width="12" height="18" rx="2" />
      <path d="M6 11h12M9 7v2m0 5v3" />
    </>
  ),
  washer: (
    <>
      <rect x="4" y="3" width="16" height="18" rx="2" />
      <path d="M4 8h16m-12-3h.01m3 0h.01" />
      <circle cx="12" cy="14" r="4" />
    </>
  ),
  ac: (
    <>
      <rect x="3" y="5" width="18" height="11" rx="2" />
      <path d="M6 9h12M8 13h.01m4 0h.01m4 0h.01M8 19c1 .8 2 .8 3 0m3 0c1 .8 2 .8 3 0" />
    </>
  ),
  tv: (
    <>
      <rect x="3" y="5" width="18" height="13" rx="2" />
      <path d="m9 21 3-3 3 3M8 2l4 3 4-3" />
    </>
  ),
  microwave: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M6 8h10v8H6zm13 1h.01m0 3h.01m0 3h.01" />
    </>
  ),
};

export default function ServiceIcon({ type }: { type: ApplianceIcon }) {
  return (
    <span className="service-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        {paths[type]}
      </svg>
    </span>
  );
}
