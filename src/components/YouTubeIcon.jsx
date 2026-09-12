import React from "react";

export default function YouTubeIcon({ size = 48, className = "" }) {
  return (
    <svg
      width={size}
      height={size * 0.7}
      viewBox="0 0 28 20"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="0" y="0" width="28" height="20" rx="6" fill="#FF0000" />
      <path d="M11.5 6.2 L18.5 10 L11.5 13.8 Z" fill="#fff" />
    </svg>
  );
}
