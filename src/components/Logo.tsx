const sources = {
  "on-light": { file: "logo-wordmark.png", width: 845, height: 307 },
  "on-dark": { file: "logo-wordmark-white.png", width: 845, height: 307 },
  full: { file: "logo.png", width: 1024, height: 1024 },
} as const;

type LogoProps = {
  variant: keyof typeof sources;
  className?: string;
  decorative?: boolean;
  priority?: boolean;
};

export function Logo({ variant, className, decorative = false, priority = false }: LogoProps) {
  const source = sources[variant];

  return (
    <img
      src={`${import.meta.env.BASE_URL}${source.file}`}
      alt={decorative ? "" : "IGNITE Dental Vision"}
      width={source.width}
      height={source.height}
      className={className}
      decoding="async"
      fetchPriority={priority ? "high" : "auto"}
    />
  );
}
