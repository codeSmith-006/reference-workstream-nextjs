import { ThemeProvider } from './components/ThemeProvider';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { UseCases } from './components/UseCases';
import { InteractiveDemo } from './components/InteractiveDemo';
import { Pricing } from './components/Pricing';
import { Testimonials } from './components/Testimonials';
import { CtaBanner } from './components/CtaBanner';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-background">
        <Navigation />
        <Hero />
        <Features />
        <UseCases />
        <InteractiveDemo />
        <Pricing />
        <Testimonials />
        <CtaBanner />
        <Footer />
      </div>
    </ThemeProvider>
  );
}