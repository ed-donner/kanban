function initials(name: string) {
  const words = name.split(/\s+/);
  const last = words.length > 1 ? words[words.length - 1][0] : "";
  return (words[0][0] + last).toUpperCase();
}

export function Avatar({ name }: { name: string }) {
  return (
    <span
      aria-hidden
      className="flex size-7 shrink-0 items-center justify-center rounded-full bg-navy text-[11px] font-semibold text-white"
    >
      {initials(name)}
    </span>
  );
}
