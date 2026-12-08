import React from 'react'

// Display the main lockup from the original concept sheet at its natural ratio.
// The viewBox excludes the sheet margins and the small comparison marks below it.
export default function BrandLogo({ className = '' }) {
  return (
    <svg
      viewBox="88 236 1380 458"
      width="1380"
      height="458"
      role="img"
      aria-label="কারিগরি শিক্ষা — Karigori Shikkha, by Innovation Ark"
      className={`tw:block tw:h-auto tw:max-w-full tw:overflow-hidden tw:rounded-md ${className}`}
    >
      <image
        href="/brand/logo-exploration/02-maker-monogram.png"
        width="1536"
        height="1024"
      />
    </svg>
  )
}
