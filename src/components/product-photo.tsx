"use client";

import Image from "next/image";
import { useState } from "react";

type Props = { images: string[]; alt: string; className?: string };

export function ProductPhoto({ images, alt, className = "" }: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [failed, setFailed] = useState(false);
  const current = images[activeIndex];

  return (
    <div className={`product-photo ${className}`}>
      {current && !failed ? (
        <Image
          key={current}
          src={current}
          alt={alt}
          fill
          sizes="(max-width: 700px) 90vw, (max-width: 1100px) 45vw, 30vw"
          className="product-photo-image"
          onError={() => {
            if (activeIndex < images.length - 1) setActiveIndex((index) => index + 1);
            else setFailed(true);
          }}
          priority={className.includes("hero")}
        />
      ) : (
        <div className="photo-placeholder" role="img" aria-label={`${alt}. Product photograph to be added.`}>
          <span className="placeholder-ornament" aria-hidden="true">✳</span>
          <span className="placeholder-title">Product photograph</span>
          <span className="placeholder-caption">Original product image will appear here</span>
        </div>
      )}
      {images.length > 1 && !failed && (
        <div className="gallery-dots" aria-label="Choose product photo">
          {images.map((src, index) => (
            <button
              key={src}
              type="button"
              className={`gallery-dot ${index === activeIndex ? "is-active" : ""}`}
              onClick={() => { setActiveIndex(index); setFailed(false); }}
              aria-label={`Show photo ${index + 1}`}
              aria-pressed={index === activeIndex}
            />
          ))}
        </div>
      )}
    </div>
  );
}