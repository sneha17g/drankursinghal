export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  subtitle,
  align = 'left',
  theme = 'light',
  className = '',
}) {
  const isCenter = align === 'center';
  const isDark = theme === 'dark';

  return (
    <div
      className={`${isCenter ? 'mx-auto text-center max-w-3xl' : 'max-w-2xl'} ${className}`}
    >
      {eyebrow && (
        <div
          className={`mb-4 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] ${
            isDark
              ? 'border border-teal-400/25 bg-teal-400/10 text-teal-300'
              : 'border border-teal-600/20 bg-teal-50 text-teal-700'
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              isDark ? 'bg-teal-400' : 'bg-teal-600'
            }`}
          />
          {eyebrow}
        </div>
      )}

      <h2
        className={`text-3xl font-bold leading-[1.16] tracking-tight sm:text-4xl lg:text-[42px] ${
          isDark ? 'text-white' : 'text-navy-900'
        }`}
      >
        {title}{' '}
        {highlight && (
          <span className={isDark ? 'text-teal-300' : 'text-teal-600'}>
            {highlight}
          </span>
        )}
      </h2>

      {subtitle && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-[17px] ${
            isDark ? 'text-slate-300' : 'text-slate-600'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
