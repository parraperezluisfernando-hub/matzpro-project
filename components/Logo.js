export default function Logo({ size = 'default' }) {
  const iconSize = size === 'sm' ? 28 : 34;
  const textSize = size === 'sm' ? 'text-base' : 'text-xl';

  return (
    <a href="/" className="flex items-center gap-2.5 no-underline">
      <svg width={iconSize} height={iconSize} viewBox="0 0 48 48" fill="none">
        <rect width="48" height="48" rx="11" fill="#18182A" />
        <path d="M12 34V14h4l8 12 8-12h4v20h-4V21l-8 12-8-12v13h-4z" fill="#C17840" />
        <circle cx="36" cy="15" r="2.5" fill="#E8A86D" opacity="0.85" />
      </svg>
      <span className={`font-outfit ${textSize} font-bold tracking-tight text-white`}>
        matz<span className="text-matz-copper">pro</span>
      </span>
    </a>
  );
}
