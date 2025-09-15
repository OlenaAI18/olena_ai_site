import { Mail, Phone, MessageCircle, Facebook, Linkedin } from "lucide-react";
import qrCodeImage from "figma:asset/9ea0c77e239ea080a53abea14e171bfe5f3b369c.png";

export function Contact() {
  const email = "shramko.o@outlook.com";

  return (
    <section
      id="contact"
      className="py-16 lg:py-24 relative"
      style={{ background: "var(--brand-gradient)" }}
    >
      {/* напівпрозорий overlay, щоб фон був м’якший */}
      <div className="absolute inset-0 bg-black/10" />

      <div className="container relative mx-auto px-4">
        <div className="max-w-5xl mx-auto text-center text-white mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mb-3">
            Контакти
          </h2>
          <p className="text-white/80 max-w-2xl mx-auto">
            Оберіть зручний спосіб зв’язку: соцмережі, пошта або Telegram-канал.
          </p>
        </div>

        <div className="grid gap-8 max-w-5xl mx-auto">
          {/* Соцмережі */}
          <div className="rounded-3xl bg-white shadow p-6">
            <h3 className="text-gray-800 text-lg text-center mb-6">
              Соціальні мережі
            </h3>

            <div className="grid grid-cols-2 gap-4">
              <a
                href="https://www.facebook.com/olena.sramko.692407"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl border border-gray-200 p-4 flex items-center justify-center gap-3 text-gray-700 hover:bg-gray-50 transition"
              >
                <Facebook className="w-5 h-5 opacity-80" />
                <span className="font-medium">Facebook</span>
              </a>
              <a
                href="https://www.linkedin.com/in/olena-shramko-72aa3746/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl border border-gray-200 p-4 flex items-center justify-center gap-3 text-gray-700 hover:bg-gray-50 transition"
              >
                <Linkedin className="w-5 h-5 opacity-80" />
                <span className="font-medium">LinkedIn</span>
              </a>
              <a
                href="https://t.me/Olena_Shramko"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl border border-gray-200 p-4 flex items-center justify-center gap-3 text-gray-700 hover:bg-gray-50 transition"
              >
                <MessageCircle className="w-5 h-5 opacity-80" />
                <span className="font-medium">Telegram</span>
              </a>
              <a
                href="https://wa.me/380663863669"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl border border-gray-200 p-4 flex items-center justify-center gap-3 text-gray-700 hover:bg-gray-50 transition"
              >
                <Phone className="w-5 h-5 opacity-80" />
                <span className="font-medium">WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Email */}
          <div className="rounded-3xl bg-white shadow p-6 text-center">
            <h3 className="text-gray-800 text-lg mb-3">Напишіть на пошту</h3>
            <p className="inline-flex items-center gap-3 rounded-2xl bg-gray-100 px-4 py-3 font-medium text-gray-800">
              <Mail className="w-5 h-5" />
              {email}
            </p>
            <p className="text-xs text-gray-500 mt-3">
              Відповідаю протягом робочого дня.
            </p>
          </div>

          {/* Канал з QR */}
          <div className="rounded-3xl bg-white shadow p-6 text-center">
            <h3 className="text-gray-800 text-lg">ШІ-новини</h3>
            <p className="text-gray-600 text-sm mb-4">
              Підписуйтесь на Telegram-канал про ШІ в Україні та світі:
            </p>
            <p className="text-[var(--brand-orange)] font-semibold mb-5">
              @shishni_balachky
            </p>
            <div className="flex justify-center">
              <div className="bg-white p-3 rounded-xl shadow">
                <img
                  src={qrCodeImage}
                  alt="QR до @shishni_balachky"
                  className="w-[120px] h-[120px]"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


