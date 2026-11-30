interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  light?: boolean;
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  light = false,
  className = '',
}: SectionHeadingProps) {
  const alignment = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';

  return (
    <div className={`flex flex-col max-w-3xl ${alignment} ${className}`}>
      {eyebrow && (
        <span
          className={`font-mono text-[11px] uppercase tracking-[0.24em] mb-3 ${
            light ? 'text-[#E05A53]' : 'text-[#B93732]'
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`font-display text-3xl sm:text-4xl lg:text-[2.9rem] font-medium leading-[1.1] tracking-[-0.015em] ${
          light ? 'text-[#FAF8F5]' : 'text-[#161212]'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-sm sm:text-base leading-relaxed max-w-2xl ${
            light ? 'text-[#D6CFC5]' : 'text-[#6B5F5D]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
