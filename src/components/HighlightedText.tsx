interface HighlightedTextProps {
  text: string;
  keywords: string[];
  variant?: 'blue' | 'light';
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function HighlightedText({
  text,
  keywords,
  variant = 'blue',
}: HighlightedTextProps) {
  if (!keywords.length) return <>{text}</>;

  const sorted = [...keywords].sort((a, b) => b.length - a.length);
  const pattern = new RegExp(`(${sorted.map(escapeRegExp).join('|')})`, 'gi');
  const parts = text.split(pattern);
  const lowerKeywords = new Set(sorted.map((k) => k.toLowerCase()));

  return (
    <>
      {parts.map((part, idx) =>
        lowerKeywords.has(part.toLowerCase()) ? (
          <mark
            key={idx}
            className={variant === 'light' ? 'kw-light bg-transparent' : 'kw-blue bg-transparent'}
          >
            {part}
          </mark>
        ) : (
          <span key={idx}>{part}</span>
        )
      )}
    </>
  );
}
