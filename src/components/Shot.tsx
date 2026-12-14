import { useState } from 'react';

// A project screenshot; until the image exists (or if it fails to load) a soft pattern is shown instead.
export default function Shot({ src, alt, fallback }: { src?: string; alt: string; fallback: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="shot">
      {src && !failed
        ? <img src={import.meta.env.BASE_URL + src} alt={alt} loading="lazy" onError={() => setFailed(true)} />
        : <div className="ph"><span>{fallback}</span></div>}
    </div>
  );
}
