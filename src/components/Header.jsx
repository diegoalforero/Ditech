import React from 'react';
import { Menu, X } from 'lucide-react';

export default function Header() {
    const [isOpen, setIsOpen] = React.useState(false);

    // Smooth scroll to section
    const scrollTo = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            setIsOpen(false);
        }
    };

    return (
        <header className="fixed w-full bg-[#0f172a]/80 backdrop-blur-md z-50 border-b border-white/10 shadow-lg">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent cursor-pointer" onClick={() => scrollTo('hero')}>
                        DITECH360
                    </div>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center space-x-8">
                        <button onClick={() => scrollTo('servicios')} className="text-slate-300 hover:text-white font-medium transition-colors">
                            Servicios
                        </button>
                        <button onClick={() => scrollTo('casos')} className="text-slate-300 hover:text-white font-medium transition-colors">
                            Casos de Uso
                        </button>
                        <button onClick={() => scrollTo('beneficios')} className="text-slate-300 hover:text-white font-medium transition-colors">
                            Beneficios
                        </button>
                        <button onClick={() => scrollTo('contacto')} className="px-5 py-2.5 rounded-full bg-gradient-to-r from-primary-600 via-indigo-600 to-secondary-600 text-white font-bold hover:from-primary-700 hover:to-secondary-700 transition-all shadow-lg shadow-primary-500/30 transform hover:scale-105">
                            Contáctanos
                        </button>
                    </nav>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button onClick={() => setIsOpen(!isOpen)} className="text-slate-300 p-2">
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Nav */}
            {isOpen && (
                <div className="md:hidden bg-[#0f172a] border-t border-white/10 absolute w-full">
                    <div className="px-4 pt-2 pb-6 space-y-2">
                        <button onClick={() => scrollTo('servicios')} className="block w-full text-left py-3 px-4 text-slate-300 font-medium hover:bg-white/5 rounded-lg">
                            Servicios
                        </button>
                        <button onClick={() => scrollTo('casos')} className="block w-full text-left py-3 px-4 text-slate-300 font-medium hover:bg-white/5 rounded-lg">
                            Casos de Uso
                        </button>
                        <button onClick={() => scrollTo('beneficios')} className="block w-full text-left py-3 px-4 text-slate-300 font-medium hover:bg-white/5 rounded-lg">
                            Beneficios
                        </button>
                        <button onClick={() => scrollTo('contacto')} className="block w-full text-center py-3 mt-4 bg-gradient-to-r from-primary-600 via-indigo-600 to-secondary-600 text-white font-medium rounded-lg hover:from-primary-700 hover:to-secondary-700">
                            Contáctanos
                        </button>
                    </div>
                </div>
            )}
        </header>
    );
}
