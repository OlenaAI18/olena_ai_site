export function WhoIAm() {
  return (
    <section id="about" className="relative py-16 lg:py-24 overflow-hidden">
      {/* м’який блакитний фон */}
      <div className="absolute inset-0 bg-gradient-to-b from-white to-cyan-100" />

      {/* декоративна “хмарка” */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-cyan-300/30 blur-3xl" />

      <div className="container relative mx-auto px-4">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-6 text-4xl font-semibold text-[var(--brand-blue-dark)]">
            Хто я
          </h2>

          <div className="space-y-6 text-lg leading-relaxed text-gray-800">
            <p>
              15+ років досвіду в медіа, аналітиці та роботі з брендами (MGU, SLM).
            </p>
            <p>
              Спеціалізуюсь на дослідженнях і стратегіях, допомагаю перетворювати дані на рішення.
            </p>
            <p>
              З 2023 року занурилась у світ штучного інтелекту. Вивчаю, впроваджую, адаптую ШІ в
              бізнес-процеси — від автоматизації офісної рутини до кастомних GPT-асистентів.
            </p>

            {/* цитата */}
            <figure className="mt-2 rounded-2xl bg-white/80 backdrop-blur-sm shadow-sm ring-1 ring-black/5">
              <div className="p-6 lg:p-7">
                <blockquote className="italic text-gray-700">
                  <p className="mb-3">
                    Для мене ШІ — це спосіб “завернути” складну логіку у просту інструкцію.
                  </p>
                  <p>
                    Якщо ти точно знаєш, чого хочеш — GPT допоможе це сформулювати, хоч двокрапками,
                    хоч JSON'ом.
                  </p>
                </blockquote>
              </div>
              {/* помаранчевий акцент унизу картки */}
              <div className="h-1 w-24 rounded-b-2xl bg-[var(--brand-orange)] ml-6 mb-2" />
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}



