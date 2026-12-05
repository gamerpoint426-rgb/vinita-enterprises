"use client";
import { useState } from "react";
type Props = { images: string[]; alt: string; className?: string };
// Original aspect ratios are retained; thumbnails browse every supplied image.
export function ProductPhoto({ images, alt, className = "" }: Props) {
 const [activeIndex,setActiveIndex]=useState(0); const [failed,setFailed]=useState<string[]>([]); const current=images[activeIndex]; const available=images.filter(src=>!failed.includes(src));
 return <div className={`product-photo ${className}`}>
 {current && !failed.includes(current) ? <img key={current} src={current} alt={alt} className="product-photo-image" loading="lazy" onError={()=>setFailed(items=>[...items,current])}/> : <div className="photo-placeholder" role="img" aria-label={`${alt}. Add the original product photograph.`}><span className="placeholder-ornament" aria-hidden="true">✿</span><span className="placeholder-title">Original product photograph</span><span className="placeholder-caption">Add photographs in public/images/products</span></div>}
 {images.length>1 && available.length>0 && <div className="product-gallery-controls"><div className="gallery-thumbnails" aria-label="Product photographs">{images.map((src,i)=>!failed.includes(src)&&<button key={src} type="button" className={`gallery-thumb ${i===activeIndex?"is-active":""}`} onClick={()=>setActiveIndex(i)} aria-label={`Show photograph ${i+1}`} aria-pressed={i===activeIndex}><img src={src} alt="" loading="lazy"/></button>)}</div><span className="gallery-count">{activeIndex+1} / {images.length}</span></div>}
 </div>;
}
