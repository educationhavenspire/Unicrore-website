/**
 * Stylized device chrome for the illustrative app-preview mockups. Not a
 * pixel-accurate app screenshot — the app doesn't exist yet — just a frame
 * that reads as "phone" so the screen content inside has context.
 */
export default function PhoneFrame({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative mx-auto aspect-[9/19] w-full max-w-[260px] rounded-[2.4rem] border-[6px] border-ink-900 bg-ink-900 p-1.5 shadow-2xl shadow-black/40 ${className}`}
    >
      <div className="absolute left-1/2 top-2.5 z-10 h-4 w-20 -translate-x-1/2 rounded-full bg-ink-900" />
      <div className="h-full w-full overflow-hidden rounded-[1.9rem] bg-white">
        {children}
      </div>
    </div>
  );
}
