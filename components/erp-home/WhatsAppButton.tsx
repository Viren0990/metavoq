import { CONTACT } from '@/lib/site';

/** Floating WhatsApp button, as on dmdgold.com. */
export default function WhatsAppButton() {
  return (
    <a
      href={`${CONTACT.whatsapp}&text=Hello%20Metavoq%2C%20I%20have%20a%20question.`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-[#1C1813] text-[#E6C273] shadow-xl shadow-black/20 hover:bg-[#80601F] hover:text-[#FFFDF8] transition-colors"
    >
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 8 19.6z" strokeLinejoin="round" />
        <path d="M9 8.6c.2-.5.6-.6.9-.6h.4c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .5-.1.7l-.5.6c.6 1.2 1.6 2.2 2.8 2.8l.6-.5c.2-.2.5-.2.7-.1l1.6.7c.3.1.4.3.4.5v.4c0 .3-.1.7-.6.9-.9.5-2.4.4-4.4-1.1-1.8-1.4-2.9-3.1-3.2-4.2-.2-.8-.1-1.3.2-1.9z" fill="currentColor" stroke="none" />
      </svg>
    </a>
  );
}
