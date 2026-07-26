"use client";

import { useEffect, useState } from "react";
import Logo from "@/components/Logo";
import { CloseIcon, MenuIcon, WhatsAppIcon } from "@/components/Icons";

const links = [
  { href: "#services", label: "الخدمات" },
  { href: "#why", label: "لماذا نحن" },
  { href: "#testimonials", label: "آراء العملاء" },
  { href: "#faq", label: "الأسئلة الشائعة" },
];

type NavbarProps = {
  whatsappUrl: string;
  announcement?: string;
};

export default function Navbar({ whatsappUrl, announcement }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {announcement && (
        <div className="bg-gradient-to-l from-brand-800 via-brand-700 to-brand-800 px-4 py-1.5 text-center text-xs font-medium text-mint">
          {announcement}
        </div>
      )}
      <nav
        className={`transition-all duration-300 ${
          scrolled || open ? "glass shadow-lg shadow-black/30" : "bg-transparent border-b border-transparent"
        }`}
        aria-label="التنقل الرئيسي"
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <a href="#top" className="flex items-center gap-2 text-offwhite" aria-label="غزاوي ستور — الرئيسية">
            <Logo className="h-9 text-2xl" withText priority />
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-full px-4 py-2 text-sm font-medium text-offwhite/75 transition-colors hover:bg-white/5 hover:text-neon"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp hidden items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold sm:inline-flex"
            >
              <WhatsAppIcon className="h-4 w-4" />
              اطلب الآن
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl text-offwhite transition-colors hover:bg-white/10 md:hidden"
              aria-expanded={open}
              aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
            >
              {open ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="border-t border-white/10 px-4 pb-4 md:hidden">
            <ul className="flex flex-col gap-1 pt-3">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-4 py-3 text-sm font-medium text-offwhite/85 transition-colors hover:bg-white/5 hover:text-neon"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  اطلب عبر واتساب
                </a>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}
