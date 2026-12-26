type PhotoFrameProps = {
  src: string;
  alt: string;
  label: string;
  className?: string;
};

export function PhotoFrame({ src, alt, label, className = "" }: PhotoFrameProps) {
  return (
    <div
      className={`photo-frame ${className}`}
      role="img"
      aria-label={alt}
      style={{
        backgroundImage: `linear-gradient(0deg, rgba(25, 20, 18, 0.46), rgba(25, 20, 18, 0.04) 62%), url("${src}")`,
      }}
    >
      <span className="photo-frame-tag">{label}</span>
    </div>
  );
}
