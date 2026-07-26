import Image from "next/image";

type LogoProps = {
  className?: string;
  withText?: boolean;
  storeNameEn?: string;
  priority?: boolean;
};

/**
 * شعار AL-GHAZAWE STORE — ملف الشعار الرسمي من public/logo.png
 * (مونوغرام AG بخلفية شفافة). لتغيير الشعار مستقبلاً استبدل الملف نفسه.
 */
export default function Logo({
  className = "",
  withText = false,
  storeNameEn = "AL-GHAZAWE",
  priority = false,
}: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <Image
        src="/logo.png"
        alt=""
        width={646}
        height={708}
        priority={priority}
        aria-hidden="true"
        className="h-full w-auto object-contain"
      />
      {withText && (
        <span className="flex flex-col leading-none" dir="ltr">
          <span className="font-display text-[0.9em] font-bold tracking-[0.13em] text-offwhite">
            {storeNameEn}
          </span>
          <span className="mt-1 text-[0.48em] font-semibold tracking-[0.6em] text-neon">STORE</span>
        </span>
      )}
    </span>
  );
}
