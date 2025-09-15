import { Card, CardContent } from "./ui/card";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "Тепер GPT мене не лякає.",
    author: "керівник відділу продажів",
    context: "Після 1-годинного воркшопу з ChatGPT для продажів"
  },
  {
    quote: "З 2 годин до 2 хвилин — ось наш новий email-процес!",
    author: "менеджер з маркетингу",
    context: "Впровадження автоматизації email-шаблонів"
  },
  {
    quote: "Telegram-бот автоматично відповідає на 80% питань клієнтів. Це прорив!",
    author: "директор служби підтримки",
    context: "FAQ-бот для e-commerce бізнесу"
  },
  {
    quote: "Олена зробила ШІ зрозумілим, а не страшним. Тепер вся наша команда за!",
    author: "засновник стартапу",
    context: "4-годинний комплексний воркшоп з впровадження ШІ"
  }
];

export function Testimonials() {
  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-blue-50 to-cyan-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="mb-4 text-3xl lg:text-4xl">Що кажуть люди</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Реальні відгуки від реальних людей, які зі мною працювали.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-white hover:shadow-lg transition-shadow duration-300 border-0 shadow-md">
              <CardContent className="p-6">
                <Quote className="w-8 h-8 text-blue-600 mb-4" />
                <blockquote className="text-lg mb-4">
                  "{testimonial.quote}"
                </blockquote>
                <div className="text-muted-foreground">
                  <p className="mb-1">— {testimonial.author}</p>
                  <p className="text-sm italic">{testimonial.context}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}