import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Research } from './components/Research';
import { Publications } from './components/Publications';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { QuantumBackground } from './components/QuantumBackground';

function App() {
  return (
    <div className="min-h-screen bg-void-950 text-void-100">
      <QuantumBackground />
      <Navigation />
      <main id="main-content">
        <Hero />
        <Research />
        <Publications />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;