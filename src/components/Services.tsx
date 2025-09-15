import { MessageSquare, Zap, Bot, Calendar, Lightbulb } from "lucide-react";

type Service = {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  title: string;
  description: string;
  bullets: string[];
  ctaText: string;
  ctaLink: string; // url або "#id"
};

const services: Service[] = [
  {
    icon: MessageSquare,
    title: "Тренінги «від 0 до системного результату»",
    description:
      "Кастомізований тренінг під вашу сферу: адаптовані приклади, реальні кейси, практичні завдання.",
    bullets: [
      "Як працюють сучасні AI-моделі та чим вони різняться",
      "Приклади використання GPT, Gemini, Claude у щоденній роботі",
      "Практика ефективного промптінгу (як запитувати, щоб працювало)",
    ],
    ctaText: "Переглянути програму",
    ctaLink:
      "https://opalescent-backpack-654.notion.site/22f8ad3e9e1d805eb243ecf9f3c73855",
  },
  {
    icon: Bot,
    title: "GPT-боти",
    description:
      "Кастомні Telegram-боти, які знають ваш бізнес і працюють 24/7: приймають заявки, відповідають на запитання, навіть розповідають казки.",
    bullets: [
      "Прийом заявок і лідів (ім’я, телефон, коментар, авто-лог у Google Sheets)",
      "FAQ-відповіді за вашою базою знань",
      "«Казкар»: брендовані історії/контент за сценарієм",
      "Інтеграції: Google Sheets, сповіщення в Telegram/Email",
    ],
    ctaText: "Дивитися демо",
    ctaLink: "https://youtube.com/shorts/BMYtk8p5aGQ",
  },
  {
    icon: Zap,
    title: "Автоматизація для бізнесу",
    description:
      "Допомагаю компаніям економити час і ресурси завдяки AI-рішенням:",
    bullets: [
      "GPT-інтеграції: відповіді на запитання, обробка даних, автоматичні тексти та звіти",
      "Хелп-книги та інструкції: зрозумілі гайди й документація для команди",
      "Шаблони та бібліотеки промптів: готові інструменти без зайвих витрат",
      "Робочі сценарії: автоматизація задач у Telegram, Google Sheets, CRM та інших системах",
    ],
    ctaText: "Показати приклади",
    ctaLink: "https://youtu.be/MG5AuwZltpQ",
  },
  {
    icon: Calendar,
    title: "Генерація контенту + автопостинг",
    description:
      "Автоматична генерація постів і сторіс, планування та публікація в соцмережі (на прикладі «ШІ-балачки»).",
    bullets: [
      "Збір новин → генерація тексту → озвучка → відео → субтитри → автопостинг",
      "Контент-план на тиждень чи місяць наперед з адаптацією під різні платформи",
    ],
    ctaText: "Дивитися у дії",
    ctaLink: "https://t.me/shishni_balachky",
  },
  {
    icon: Lightbulb,
    title: "Кастомні рішення",
    description: "Складні виклики потребують креативних підходів.",
    bullets: [
      "Автоматизація досліджень, аналіз даних, розробка MVP",
      "Будь-яка складна проблема — вирішуємо разом",
    ],
    ctaText: "Обговорити проєкт",
    ctaLink: "#contact",
  },
];

export function Services() {
  const open = (href: string) => {
    if (!href) return;
    if (href.startsWith("#")) {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.open(href, "_blank");
    }
  };

  return (
    <section id="services" className="bg-gray-50">
      <div className="container mx-auto px-4 py-20 lg:py-28">
        {/* Заголовок */}
        <div className="text-center mb-10">
          <h2 className="text-3xl lg:text-4xl font-bold mb-3">Мої послуги</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Від швидких перемог до складних рішень — знайдемо те, що працює для вас.
          </p>
        </div>

        {/* 2x2 карточки — кнопки на одному рівні */}
        <div className="grid md:grid-cols-2 gap-6 items-stretch max-w-6xl mx-auto">
          {services.slice(0, 4).map((s, i) => (
            <div
              key={i}
              className="h-full flex flex-col rounded-2xl border-0 bg-white shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="p-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[var(--brand-blue)] to-[var(--brand-cyan)] flex items-center justify-center mb-4">
                  <s.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
                <p className="text-muted-foreground mb-4">{s.description}</p>

                <ul className="space-y-2">
                  {s.bullets.map((b, bi) => (
                    <li key={bi} className="flex items-start">
                      <span className="mt-2 mr-3 w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[var(--brand-blue)] to-[var(--brand-cyan)]" />
                      <span className="text-sm text-muted-foreground">{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA вирівняний знизу */}
              <div className="mt-auto p-6 pt-0">
                <button
                  onClick={() => open(s.ctaLink)}
                  className="w-full px-4 py-3 rounded-full bg-[var(--brand-blue)] text-white hover:bg-[var(--brand-blue-dark)] shadow transition text-center"
                >
                  {s.ctaText}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* П’ята картка — по центру, з тими ж стилями */}
        <div className="max-w-md mx-auto mt-6">
          {services.slice(4).map((s, i) => (
            <div
              key={`last-${i}`}
              className="h-full flex flex-col rounded-2xl border-0 bg-white shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="p-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[var(--brand-blue)] to-[var(--brand-cyan)] flex items-center justify-center mb-4">
                  <s.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
                <p className="text-muted-foreground mb-4">{s.description}</p>

                <ul className="space-y-2">
                  {s.bullets.map((b, bi) => (
                    <li key={bi} className="flex items-start">
                      <span className="mt-2 mr-3 w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[var(--brand-blue)] to-[var(--brand-cyan)]" />
                      <span className="text-sm text-muted-foreground">{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-auto p-6 pt-0">
                <button
                  onClick={() => open(s.ctaLink)}
                  className="w-full px-4 py-3 rounded-full bg-[var(--brand-blue)] text-white hover:bg-[var(--brand-blue-dark)] shadow transition text-center"
                >
                  {s.ctaText}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
