import { Play, MessageSquare, Mail, Users } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

import fairytalesBot from "figma:asset/0921937757dc0b262168892f38df24c5a1d2df3c.png";
import telegramChannel from "figma:asset/6ea00f09455636d44f0d0c37e7c732bcc6825137.png";
import emailAutomation from "figma:asset/7971d45ce72df09900750873fc1874a32001b531.png";
import hrHelp from "figma:asset/ff82af3662212a0693c8c98fc4e8c4cf032ec202.png";

const items = [
  {
    title: "Бот казок",
    description: "Інтерактивний Telegram-бот, який створює персоналізовані казки для дітей.",
    image: fairytalesBot,
    link: "https://youtube.com/shorts/BMYtk8p5aGQ",
    icon: Play,
    type: "Telegram-бот",
    variant: "light",
  },
  {
    title: "ШІ-балачки",
    description: "Український ШІ-ком’юніті-канал із порадами та реальними кейсами для бізнесу.",
    image: telegramChannel,
    link: "https://t.me/shishni_balachky",
    icon: MessageSquare,
    type: "Спільнота",
    variant: "light",
  },
  {
    title: "Автоматизація email",
    description: "Повна автоматизація email-процесів із шаблонами та розумними відповідями.",
    image: emailAutomation,
    link: "https://youtu.be/MG5AuwZltpQ",
    icon: Mail,
    type: "Автоматизація",
    variant: "gradient",
    gradient: "from-green-400/20 to-emerald-400/20",
  },
  {
    title: "HR-хелп",
    description: "Помічник HR для онбордингу нових співробітників та систематизації знань про компанію.",
    image: hrHelp,
    link: "https://youtu.be/zMxeeF4-oIU",
    icon: Users,
    type: "HR-система",
    variant: "gradient",
    gradient: "from-orange-400/20 to-amber-400/20",
  },
];

export function Portfolio() {
  return (
    <section id="portfolio">
      <div className="container mx-auto px-4 py-20 lg:py-28">
        <div className="text-center mb-12">
          <h2 className="mb-3 text-3xl lg:text-4xl font-bold">Приклади (демо та MVP) робіт</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Реальні проєкти, реальні результати. Ось над чим я працювала.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {items.map((item, i) => (
            <div
              key={i}
              className={[
                "flex flex-col rounded-2xl overflow-hidden border shadow-sm hover:shadow-md transition h-full",
                item.variant === "gradient" ? `bg-gradient-to-br ${item.gradient}` : "bg-white border-gray-200",
              ].join(" ")}
            >
              <div className="relative">
                <div className="aspect-[4/3] overflow-hidden">
                  <ImageWithFallback
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover rounded-t-2xl"
                  />
                </div>

                <div className="absolute top-3 left-3 px-3 py-1.5 rounded-full bg-white/90 text-sm font-medium text-gray-800 shadow flex items-center gap-2">
                  <item.icon className="w-4 h-4" />
                  {item.type}
                </div>
              </div>

              <div className="flex flex-col flex-grow p-6 bg-white/80 backdrop-blur-sm">
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600 mb-6 flex-grow">{item.description}</p>
                <button
                  onClick={() => window.open(item.link, "_blank")}
                  className="mt-auto w-full px-4 py-2.5 rounded-full bg-[var(--brand-blue)] text-white hover:bg-[var(--brand-blue-dark)] shadow transition text-center"
                >
                  Переглянути проєкт
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

