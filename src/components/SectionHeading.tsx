interface SectionHeadingProps {
  index: string;
  title: string;
  subtitle?: string;
}

export function SectionHeading({ index, title, subtitle }: SectionHeadingProps) {
  return (
    <div className="mb-10 max-w-2xl">
      <p className="font-mono text-xs tracking-wider text-indigo-400 tabular-nums mb-2">
        {index}
      </p>
      <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-50 text-balance">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base text-zinc-400 leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
