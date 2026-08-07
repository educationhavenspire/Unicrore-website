// Placeholder destination — swap for the real WhatsApp community link once
// it's available (see conversation with the team, 2026-08-07).
const WHATSAPP_HREF = "https://wa.me/919524433702";

export default function FloatingWhatsApp() {
  return (
    <a
      href={WHATSAPP_HREF}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/40 transition hover:scale-105 hover:brightness-110 sm:bottom-6 sm:right-6"
    >
      <WhatsAppIcon />
    </a>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.01 2C6.48 2 2 6.48 2 12.01c0 1.87.5 3.63 1.44 5.17L2 22l4.94-1.4a9.96 9.96 0 0 0 5.07 1.39h.01c5.52 0 10-4.48 10-10.01C22.02 6.48 17.54 2 12.01 2Zm5.87 14.26c-.25.7-1.24 1.29-2.02 1.45-.55.11-1.26.2-3.65-.79-2.98-1.24-4.9-4.28-5.05-4.48-.15-.2-1.2-1.6-1.2-3.05 0-1.45.75-2.16 1.03-2.46.27-.3.6-.37.8-.37.2 0 .4 0 .57.01.19.01.43-.07.67.52.25.6.85 2.08.92 2.23.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.18-.31.4-.45.54-.15.15-.3.31-.13.61.17.3.75 1.25 1.62 2.03 1.12 1 2.05 1.32 2.35 1.47.3.15.48.13.65-.08.17-.2.72-.85.92-1.14.2-.3.4-.24.67-.15.28.1 1.77.85 2.07 1 .3.15.5.23.58.35.07.13.07.75-.18 1.45Z" />
    </svg>
  );
}
