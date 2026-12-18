interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  id?: string;
  className?: string;
}

export function SectionHeader({ eyebrow, title, id, className = '' }: SectionHeaderProps) {
  return (
    <div className={className}>
      <p className="text-xs font-medium tracking-[0.04em] text-volt mb-4">{eyebrow}</p>
      <h2
        id={id}
        className="font-display text-[clamp(2.25rem,4.8vw,4.5rem)] font-medium leading-[1.00] tracking-[-0.04em] text-chalk"
      >
        {title}
      </h2>
    </div>
  );
}
