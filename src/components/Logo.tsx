type LogoProps = {
  className?: string;
  withText?: boolean;
  storeNameEn?: string;
};

/**
 * شعار AL-GHAZAWE STORE — مونوغرام AG من الهوية البصرية:
 * حرف A زاوي بتدرج فضي/أبيض يتشابك مع حرف G منحني بتدرج أخضر زمردي/نيون.
 * لاستخدام ملف الشعار الأصلي ضع الصورة في public/logo.png واستبدل الـ SVG بوسم <Image>.
 */
export default function Logo({ className = "", withText = false, storeNameEn = "AL-GHAZAWE" }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <svg viewBox="0 0 72 64" className="h-full w-auto" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="agSilver" x1="18" y1="4" x2="44" y2="60" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="0.55" stopColor="#e9edeb" />
            <stop offset="1" stopColor="#b8c2bd" />
          </linearGradient>
          <linearGradient id="agGreen" x1="30" y1="18" x2="62" y2="58" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#22ff88" />
            <stop offset="0.6" stopColor="#14a763" />
            <stop offset="1" stopColor="#0f7a4d" />
          </linearGradient>
        </defs>
        {/* حرف G — قوس أخضر يلتف حول ساق الـ A اليمنى */}
        <path
          d="M46 18c-9.4 0-17 7.6-17 17s7.6 17 17 17 17-7.6 17-17v-4.5H46v9h7.2A8.5 8.5 0 1 1 46 26.5c2.4 0 4.5.9 6.1 2.4l6-6.4A16.9 16.9 0 0 0 46 18Z"
          fill="url(#agGreen)"
        />
        {/* حرف A — قمة زاوية فضية */}
        <path d="M27.5 2 6 62h11.4l10.1-30.6L37.6 62H49L27.5 2Z" fill="url(#agSilver)" />
      </svg>
      {withText && (
        <span className="flex flex-col leading-none" dir="ltr">
          <span className="font-display text-[0.95em] font-bold tracking-[0.14em] text-offwhite">{storeNameEn}</span>
          <span className="mt-1 text-[0.5em] font-semibold tracking-[0.6em] text-neon">STORE</span>
        </span>
      )}
    </span>
  );
}
