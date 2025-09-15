import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

type NavItem = { label: string; id: string };

const nav: NavItem[] = [
  { label: "Про мене", id: "about" },
  { label: "Послуги", id: "services" },
  { label: "Приклади робіт", id: "portfolio" },
  { label: "Клієнти", id: "clients" },
  { label: "Контакти", id: "contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header
      className={[
        "sticky top-0 z-50 transition-colors",
        "bg-white/95 backdrop-blur-sm border-b",
        scrolled ? "shadow-sm" : "",
      ].join(" ")}
      role="banner"
    >
      <div className="container mx-auto px-4">
        <div className="h-16 flex items-center justify-between">
          {/* Лого / ім’я */}
          <button
            onClick={() => go("top")}
            className="text-xl font-semibold tracking-[-0.01em]"
            style={{ color: "var(--brand-blue-dark)" }}
            aria-label="На початок сторінки"
          >
            Олена Шрамко
          </button>

          {/* Навігація — десктоп */}
          <nav className="hidden md:flex items-center gap-6 text-[15px]" aria-label="Головне меню">
            {nav.map((n) => (
              <button
                key={n.id}
                onClick={() => go(n.id)}
                className="text-gray-700 hover:text-[var(--brand-blue)] transition-colors"
              >
                {n.label}
              </button>
            ))}

            {/* CTA — виглядає як кнопка, легко впізнати */}
            <button
              onClick={() => go("contact")}
              className="ml-2 inline-flex items-center gap-2 px-4 py-2 rounded-full
                         bg-[var(--brand-blue)] text-white hover:bg-[var(--brand-blue-dark)]
                         shadow-md focus:outline-none focus-visible:ring-2
                         focus-visible:ring-[var(--brand-blue)]/30 transition"
              aria-label="Зв’язатися"
            >
              Зв’язатися
            </button>
          </nav>

          {/* Бургер — мобільне меню */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-black/5 focus-visible:ring-2 focus-visible:ring-black/10"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Закрити меню" : "Відкрити меню"}
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Мобільне меню (dropdown) */}
      {open && (
        <div className="md:hidden border-t bg-white/98 backdrop-blur-sm">
          <div className="container mx-auto px-4 py-3 flex flex-col gap-2">
            {nav.map((n) => (
              <button
                key={n.id}
                onClick={() => go(n.id)}
                className="w-full text-left px-2 py-2 rounded-lg hover:bg-black/5 text-gray-800"
              >
                {n.label}
              </button>
            ))}
            <button
              onClick={() => go("contact")}
              className="mt-1 inline-flex items-center justify-center px-4 py-2 rounded-full
                         bg-[var(--brand-blue)] text-white hover:bg-[var(--brand-blue-dark)]
                         shadow-md"
            >
              Зв’язатися
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
