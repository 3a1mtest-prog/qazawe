import { WhatsAppIcon } from "@/components/Icons";

type WhatsAppFloatProps = {
  whatsappUrl: string;
};

export default function WhatsAppFloat({ whatsappUrl }: WhatsAppFloatProps) {
  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="تواصل معنا عبر واتساب"
      className="group fixed bottom-6 left-6 z-[60] rounded-full"
    >
      <span className="absolute inset-0 animate-ping rounded-full bg-whatsapp/40 group-hover:animate-none" aria-hidden />
      <span className="btn-whatsapp relative flex h-14 w-14 items-center justify-center rounded-full">
        <WhatsAppIcon className="h-7 w-7" />
      </span>
      {/* التلميح على يمين الزر — الزر بالزاوية اليسرى فلازم يفتح لجوّة الشاشة */}
      <span className="glass pointer-events-none absolute bottom-1/2 left-full ml-3 hidden translate-y-1/2 whitespace-nowrap rounded-xl px-3 py-2 text-xs font-semibold text-offwhite opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 sm:block">
        تواصل معنا مباشرة
      </span>
    </a>
  );
}
