import Image from "next/image";

export type Crop = { left: number; top: number; width: number; height: number };

type CropImageProps = {
  src: string;
  alt: string;
  sizes: string;
  crop?: Crop;
  priority?: boolean;
  className?: string;
  imageClassName?: string;
};

/** Reproduces a Figma image fill that is cropped inside its frame. */
export function CropImage({ src, alt, sizes, crop, priority, className = "", imageClassName }: CropImageProps) {
  const frame = crop
    ? { left: `${crop.left}%`, top: `${crop.top}%`, width: `${crop.width}%`, height: `${crop.height}%` }
    : { inset: 0 };

  return (
    <div className={`overflow-hidden ${className}`}>
      <div className="absolute" style={frame}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={imageClassName ?? (crop ? "object-fill" : "object-cover")}
        />
      </div>
    </div>
  );
}
