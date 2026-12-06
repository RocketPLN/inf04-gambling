export function FungusWhisper({ variant }: { variant?: string }) {
  if (variant === "corner") {
    return (
      <span className="fungus-y2k" title="grzybnia czuwa...">
        [G]
      </span>
    );
  }
  return (
    <span className="ml-1 align-super text-[9px] opacity-40 saturate-70" title="lekki nalot grzybni (0.3%) — nieszkodliwy">
      ·[G]·
    </span>
  );
}
