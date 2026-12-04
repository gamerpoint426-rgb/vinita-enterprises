"use client";

import { useState } from "react";

type Props = { images: string[]; alt: string; className?: string };

// Original image dimensions and aspect ratio are preserved. No crop, stretch or forced card ratio.
export function ProductPhoto({ images, alt, className = "" }: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [failed, setFailed] = useState(false);
  const current = images[activeIndex];
  return (
    <div className={`product-photo ${className}`}>
      {current && !failed ? (
        <img key={current} src={current} alt={alt} className="product-photo-image" loading="lazy" onError={() => {
          if (activeIndex < images.length - 1) setActiveIndex((i) => i + 1);
          else setFailed(true);
        }} />
      ) : (
        <div className="photo-placeholder" role="img" aria-label={`${alt}. Add the original product photograph.`}>
          <span className="placeholder-ornament" aria-hidden="true">❋</span>
          <span className="placeholder-title">Your original product photograph</span>
          <span className="placeholder-caption">Add the image in public/images/products</span>
        </div>
      )}
      {images.length > 1 && !failed && <div className="gallery-dots" aria-label="Choose product photo">{images.map((src, i) => <button key={src} type="button" className={`gallery-dot ${i === activeIndex ? "is-active" : ""}`} onClick={() => { setActiveIndex(i); setFailed(false); }} aria-label={`Show photo ${i + 1}`} />)}</div>}
    </div>
  );
}
