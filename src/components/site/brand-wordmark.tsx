type BrandWordmarkProps = {
  className?: string;
};

export function BrandWordmark({ className }: BrandWordmarkProps) {
  return (
    <div className={`brand-wordmark ${className ?? ""}`}>
      <span className="brand-wordmark__eyebrow">private safari reserve</span>

      <svg
        className="brand-wordmark__svg"
        viewBox="0 0 420 120"
        aria-label="Amahle"
        role="img"
      >
        <text x="0" y="98" className="brand-wordmark__text">
          Amahle
        </text>
      </svg>
    </div>
  );
}
