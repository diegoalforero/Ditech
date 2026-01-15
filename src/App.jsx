import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import UseCases from './components/UseCases';
import Benefits from './components/Benefits';
import ContactForm from './components/ContactForm';

function App() {
  return (
    <div className="min-h-screen font-sans text-slate-100">
      <Header />
      <main>
        <Hero />
        <Services />
        <UseCases />
        <Benefits />
        <ContactForm />
      </main>
      <footer className="py-8 bg-slate-900 text-center text-slate-500 text-sm border-t border-slate-800">
        <p>© {new Date().getFullYear()} DITECH360. Todos los derechos reservados.</p>
        <p className="mt-2 text-xs opacity-50">Automatización Inteligente de Procesos</p>
      </footer>
    </div>
  );
}

export default App;
