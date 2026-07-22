import * as React from 'react';
import { cn } from '../../utils/cn';
import { X, ZoomIn, ZoomOut } from 'lucide-react';
import { IconButton } from '../IconButton';

export interface ImageViewerProps {
  src: string;
  alt: string;
  trigger?: React.ReactNode;
}

export const ImageViewer: React.FC<ImageViewerProps> = ({ src, alt, trigger }) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [scale, setScale] = React.useState(1);

  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setScale(1);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleZoomIn = (e: React.MouseEvent) => {
    e.stopPropagation();
    setScale((prev) => Math.min(prev + 0.5, 3));
  };

  const handleZoomOut = (e: React.MouseEvent) => {
    e.stopPropagation();
    setScale((prev) => Math.max(prev - 0.5, 0.5));
  };

  return (
    <>
      {/* Trigger */}
      <div 
        className="inline-block cursor-pointer" 
        onClick={() => setIsOpen(true)}
      >
        {trigger || (
          <img 
            src={src} 
            alt={alt} 
            className="h-32 w-48 rounded-lg object-cover shadow-sm transition-transform hover:scale-105" 
          />
        )}
      </div>

      {/* Lightbox / Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm animate-in fade-in-0 duration-300"
          onClick={() => setIsOpen(false)}
        >
          {/* Controls */}
          <div className="absolute top-4 right-4 flex gap-2">
            <IconButton 
              variant="secondary" 
              icon={<ZoomIn className="h-5 w-5" />} 
              aria-label="Zoom in" 
              onClick={handleZoomIn} 
            />
            <IconButton 
              variant="secondary" 
              icon={<ZoomOut className="h-5 w-5" />} 
              aria-label="Zoom out" 
              onClick={handleZoomOut} 
            />
            <IconButton 
              variant="secondary" 
              icon={<X className="h-5 w-5" />} 
              aria-label="Close" 
              onClick={() => setIsOpen(false)} 
            />
          </div>

          {/* Image */}
          <img
            src={src}
            alt={alt}
            className="max-h-[90vh] max-w-[90vw] object-contain transition-transform duration-200"
            style={{ transform: `scale(${scale})` }}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
};
