type SectionHeadingProps = {
  id: string;
  eyebrow: string;
  title: string;
  lede?: string;
};

export function SectionHeading({ id, eyebrow, title, lede }: SectionHeadingProps) {
  return (
    <div className="max-w-2xl">
      <p className="text-sm font-semibold tracking-[0.16em] text-brand uppercase">{eyebrow}</p>
      <h2
        id={id}
        className="mt-3 font-serif text-4xl leading-[1.12] font-medium tracking-tight text-balance text-ink sm:text-5xl"
      >
        {title}
      </h2>
      {lede ? (
        <p className="mt-5 text-lg leading-relaxed text-pretty text-muted">{lede}</p>
      ) : null}
    </div>
  );
}
