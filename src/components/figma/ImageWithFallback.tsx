import React, { useEffect, useState } from 'react';

export function ImageWithFallback({ src, alt, className, ...props }: React.ImgHTMLAttributes<HTMLImageElement>) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [src]);
  if (failed) return (
    <div className={`cover-fallback ${className || ''}`} role="img" aria-label={alt || 'Comic cover'}>
      <span>COMIC CENTRAL</span><strong>{alt || 'Comic Book'}</strong><span>COLLECTOR EDITION</span>
    </div>
  );
  return <img src={src} alt={alt} className={className} {...props} onError={() => setFailed(true)} />;
}
