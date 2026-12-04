import React, { useEffect, useState } from 'react';

interface EditorialImageProps {
  src: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  priority?: boolean;
  width?: number;
  height?: number;
}

export const EditorialImage: React.FC<EditorialImageProps> = ({
  src,
  fallbackSrc,
  alt,
  className = '',
  objectPosition = 'center center',
  priority = false,
  width,
  height,
}) => {
  const [activeSrc, setActiveSrc] = useState(src);

  useEffect(() => {
    setActiveSrc(src);
  }, [src]);

  const handleError = () => {
    if (fallbackSrc && activeSrc !== fallbackSrc) {
      setActiveSrc(fallbackSrc);
    }
  };

  return (
    <img
      src={activeSrc}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? undefined : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      {...(priority ? { fetchPriority: 'high' as const } : {})}
      onError={handleError}
      style={{ objectPosition }}
      className={`block h-full w-full object-cover bg-sand/50 ${className}`}
    />
  );
};
