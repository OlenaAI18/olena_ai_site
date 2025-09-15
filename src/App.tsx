import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { WhoIAm } from "./components/WhoIAm";
import { Services } from "./components/Services";
import { Portfolio } from "./components/Portfolio";
import { Clients } from "./components/Clients";
import { Useful } from "./components/Useful";
import { Contact } from "./components/Contact";

export default function App() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <WhoIAm />
        <Services />
        <Portfolio />
        <Clients />
        <Useful />
        <Contact />
      </main>
      <footer className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p>&copy; 2025 <span style={{ color: 'var(--brand-orange)' }}>Олена</span>. Роблю ШІ доступним.</p>
        </div>
      </footer>
    </div>
  );
}