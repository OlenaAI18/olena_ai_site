import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Users, Scale, Calculator, ExternalLink } from "lucide-react";

const usefulLinks = [
  {
    title: "Промти для маркетологів",
    description: "Готові промти для створення контенту, аналізу ринку та планування кампаній",
    icon: Users,
    link: "https://opalescent-backpack-654.notion.site/2418ad3e9e1d809aa570f1cbc552c946",
    gradient: "from-pink-500 to-purple-500"
  },
  {
    title: "Промти для юристів",
    description: "Інструменти для аналізу документів, підготовки договорів та юридичних консультацій",
    icon: Scale,
    link: "https://opalescent-backpack-654.notion.site/2418ad3e9e1d8021bf4ad5158de9ba99",
    gradient: "from-blue-500 to-indigo-500"
  },
  {
    title: "Промти для фінансистів",
    description: "Автоматизація фінансових розрахунків, аналіз даних та прогнозування",
    icon: Calculator,
    link: "https://opalescent-backpack-654.notion.site/23b8ad3e9e1d80f08b56e6ae2370fc62",
    gradient: "from-green-500 to-teal-500"
  }
];

export function Useful() {
  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="mb-4 text-3xl lg:text-4xl">Корисне</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Готові промти та інструменти для різних професій. Використовуйте та адаптуйте під свої потреби.
          </p>
        </div>
        
        <div className="space-y-6 max-w-4xl mx-auto">
          {usefulLinks.map((item, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-300 border-0 shadow-md">
              <CardContent className="p-6">
                <div className="flex items-center justify-between gap-6">
                  <div className="flex items-center gap-4 flex-grow">
                    <div className={`w-12 h-12 bg-gradient-to-br ${item.gradient} rounded-xl flex items-center justify-center flex-shrink-0`}>
                      <item.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-grow">
                      <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                      <p className="text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  <Button 
                    className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white flex-shrink-0"
                    onClick={() => window.open(item.link, '_blank')}
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Переглянути промти
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}