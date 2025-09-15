import olenaImage from "figma:asset/70ac06df95004f8dc0065e9361712c89294ec2fc.png";

export function Hero() {
  const go = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    // Якір для кнопки-лого з хедера
    <section id="top" className="relative overflow-hidden" style={{ background: "var(--brand-gradient)" }}>
      <div className="container mx-auto px-4 py-20 lg:py-28 relative z-10">
        <div className="max-w-5xl mx-auto flex flex-col items-center text-center">
          {/* Фото */}
          <div className="mb-8">
            <div className="relative w-[260px] h-[260px] sm:w-[300px] sm:h-[300px] lg:w-[320px] lg:h-[320px]">
              <img
                src={olenaImage}
                alt="Олена — AI-практик"
                className="w-full h-full object-cover rounded-2xl shadow-2xl"
              />
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-blue-900/25 to-transparent" />
            </div>
          </div>

          {/* Заголовок */}
          <h1 className="text-white tracking-tight mb-4 text-[34px] leading-tight sm:text-5xl lg:text-[54px] lg:leading-[1.1]">
            Привіт! Я <span style={{ color: "var(--brand-orange)" }}>Олена</span> — AI-практик.
            <br />
            Будую й впроваджую рішення, що допомагають бізнесу зростати
          </h1>

          {/* Підзаголовок */}
          <p className="text-white/90 text-lg sm:text-xl max-w-3xl mb-8">
            Лекції, автоматизації, GPT, Copilot, Telegram-боти, Make — і реальні результати.
          </p>

          {/* Кнопки — один рівень на десктопі, акуратно стакаються на мобільному */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <button
              onClick={() => go("services")}
              className="px-6 py-3 rounded-full bg-white text-[var(--brand-blue-dark)]
                         hover:bg-white/90 shadow-md transition"
            >
              Мої послуги
            </button>

            <button
              onClick={() => go("contact")}
              className="px-6 py-3 rounded-full bg-[var(--brand-blue)] text-white
                         hover:bg-[var(--brand-blue-dark)] shadow-md transition"
            >
              Поговоримо
            </button>
          </div>
        </div>
      </div>

      {/* Тонкий декоративний сяючий еліпс під фото (не перекриває кліки) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-24 mx-auto h-[420px] w-[820px] rounded-[40%] blur-3xl"
        style={{ background: "radial-gradient(closest-side, rgba(255,255,255,.14), transparent 70%)" }}
      />
    </section>
  );
}


