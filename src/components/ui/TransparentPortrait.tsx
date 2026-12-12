import { useEffect, useState } from 'react';
import { applyEdgeFloodCutout } from '@/src/utils/portraitCutout';

const cutoutCache = new Map<string, string>();

export interface TransparentPortraitProps {
  src: string;
  alt: string;
  className?: string;
}

export function TransparentPortrait({
  src,
  alt,
  className = '',
}: TransparentPortraitProps) {
  const [resolvedSrc, setResolvedSrc] = useState<string>(() => cutoutCache.get(src) ?? src);

  useEffect(() => {
    if (src.toLowerCase().endsWith('.png')) {
      setResolvedSrc(src);
      return;
    }

    const cached = cutoutCache.get(src);
    if (cached) {
      setResolvedSrc(cached);
      return;
    }

    let cancelled = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.referrerPolicy = 'no-referrer';

    img.onload = () => {
      if (cancelled) return;
      try {
        const maxDim = 960;
        const scale = Math.min(1, maxDim / Math.max(img.naturalWidth, img.naturalHeight));
        const w = Math.max(1, Math.round(img.naturalWidth * scale));
        const h = Math.max(1, Math.round(img.naturalHeight * scale));

        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        ctx.drawImage(img, 0, 0, w, h);
        const imageData = ctx.getImageData(0, 0, w, h);
        applyEdgeFloodCutout(imageData.data, w, h, {
          minLuminance: 216,
          maxSaturation: 24,
          maxColorDistance: 34,
        });
        ctx.putImageData(imageData, 0, 0);

        const dataUrl = canvas.toDataURL('image/png');
        cutoutCache.set(src, dataUrl);
        if (!cancelled) {
          setResolvedSrc(dataUrl);
        }
      } catch {
        // Fall back silently to original src if canvas processing fails
      }
    };

    img.src = src;
    return () => {
      cancelled = true;
    };
  }, [src]);

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      className={className}
    />
  );
}
