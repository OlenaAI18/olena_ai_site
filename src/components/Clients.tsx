import vidzoneLogo from 'figma:asset/9c25710541d60583498caad90c5201e0a93a7b43.png';
import ncgLogo from 'figma:asset/23b45a8de4b670c2f192b9f97d04a463067c9424.png';
import globalDigitalLogo from 'figma:asset/9c2ef5ded33312b7024cc7baf598e6d2c078c3dd.png';

export function Clients() {
  const clients = [
    {
      name: "Vidzone",
      url: "https://vidzone.com.ua/",
      logo: vidzoneLogo,
      description: "Лідер у продажі та розміщенні реклами на Digital TV"
    },
    {
      name: "NCG",
      url: "https://ncg.ua/en/",
      logo: ncgLogo,
      description: "Український рекламно-комунікаційний холдинг що працює у понад 20 країнах світу"
    },
    {
      name: "Global Digital",
      url: "https://www.globaldigital.com.ua/",
      logo: globalDigitalLogo,
      description: "Сучасна рекламна Adtech агенція з досвідом роботи у програматик системах та Big Data Telecom"
    }
  ];

  return (
    <section id="clients" className="py-16 relative overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-blue-700 to-cyan-500"></div>
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-white mb-4">
            Довіряють мені
          </h2>
          <p className="text-blue-100 max-w-2xl mx-auto">
            Компанії, які вже впровадили рішення зі штучного інтелекту та отримали реальні результати
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {clients.map((client) => (
            <div
              key={client.name}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-center hover:bg-white/20 transition-all duration-300 hover:scale-105 border border-white/20 flex flex-col h-full"
            >
              <div className="mb-6 relative">
                <div className="w-32 h-20 mx-auto rounded-xl overflow-hidden bg-white flex items-center justify-center p-4">
                  <img
                    src={client.logo}
                    alt={`${client.name} logo`}
                    className="max-w-full max-h-full object-contain"
                  />
                </div>
              </div>
              
              <h3 className="text-white mb-4">
                {client.name}
              </h3>
              
              <p className="text-blue-100 mb-6 flex-grow leading-relaxed">
                {client.description}
              </p>

              {/* CTA Button */}
              <a
                href={client.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center px-6 py-3 rounded-full bg-white text-gray-800 hover:bg-gray-50 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
              >
                <span className="mr-2">Перейти на сайт</span>
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          ))}
        </div>

        {/* Bottom text */}
        <div className="text-center mt-12">
          <p className="text-blue-100">
            <span style={{ color: 'var(--brand-orange)' }}>Хочете приєднатися?</span> Напишіть мені, щоб обговорити ваш проєкт
          </p>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-10 right-10 w-32 h-32 rounded-full bg-white/5 blur-xl"></div>
      <div className="absolute bottom-10 left-10 w-24 h-24 rounded-full bg-orange-400/20 blur-xl"></div>
    </section>
  );
}