import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Cpu, Zap, BarChart3, Database, TrendingUp } from 'lucide-react';

export default function Hero() {
    const scrollToContact = () => {
        document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section id="hero" className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 right-0 -mt-20 -mr-20 w-[600px] h-[600px] bg-blue-500/20 rounded-full blur-[100px] -z-10" />
            <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-[80px] -z-10" />

            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

                    {/* Text Content */}
                    <div className="lg:w-1/2 text-center lg:text-left">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <span className="inline-block py-1 px-3 rounded-full bg-blue-900/50 text-blue-200 border border-blue-700/50 text-sm font-semibold mb-6 backdrop-blur-sm">
                                🚀 Automatización Inteligente para Empresas
                            </span>
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
                                Automatiza tus procesos y enfócate en <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 font-black">hacer crecer tu negocio</span>
                            </h1>
                            <p className="text-lg md:text-xl text-slate-300 mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                                Ahorra horas de trabajo, elimina errores humanos y escala tu negocio integrando n8n, Google Sheets, CRMs y APIs. Tu tiempo vale oro, no lo gastes en tareas repetitivas.
                            </p>

                            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                                <button
                                    onClick={scrollToContact}
                                    className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-primary-600 via-indigo-600 to-secondary-600 text-white font-extrabold text-lg hover:from-primary-700 hover:to-secondary-700 transition-all shadow-xl shadow-primary-500/40 hover:shadow-primary-500/50 hover:-translate-y-1 flex items-center justify-center gap-2 group"
                                >
                                    Automatiza tus procesos hoy
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </button>
                                <button
                                    onClick={() => document.getElementById('casos')?.scrollIntoView({ behavior: 'smooth' })}
                                    className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-slate-700 font-bold text-lg border border-slate-200 hover:bg-slate-50 transition-all flex items-center justify-center"
                                >
                                    Ver casos de éxito
                                </button>
                            </div>
                        </motion.div>

                        {/* Trust Indicators */}
                        <motion.div
                            className="mt-12 pt-8 border-t border-slate-100 flex flex-wrap gap-8 justify-center lg:justify-start grayscale opacity-70"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 0.7 }}
                            transition={{ delay: 0.4 }}
                        >
                            {['Google Workspace', 'n8n', 'HubSpot', 'Salesforce'].map((tech) => (
                                <span key={tech} className="font-semibold text-slate-400 text-sm uppercase tracking-wider">{tech}</span>
                            ))}
                        </motion.div>
                    </div>

                    {/* Visual Content */}
                    <div className="lg:w-1/2 w-full relative">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="relative z-10"
                        >
                            {/* Abstract Representation of Automation */}
                            {/* Abstract Representation of Automation */}
                            <div className="bg-white/5 backdrop-blur-xl rounded-2xl shadow-2xl p-6 md:p-8 border border-white/10 relative flex flex-col gap-8">
                                {/* Row 1: Inputs */}
                                <div className="flex justify-between items-center">
                                    <div className="bg-white/5 p-4 rounded-xl flex items-center gap-3 border border-white/5 w-48">
                                        <div className="bg-green-500 rounded-full p-1.5"><BarChart3 className="text-white w-4 h-4" /></div>
                                        <span className="font-semibold text-slate-200">Google Sheets</span>
                                    </div>
                                    <div className="h-0.5 flex-1 bg-white/10 mx-4 relative overflow-hidden">
                                        <motion.div
                                            className="absolute top-0 bottom-0 w-8 bg-blue-500"
                                            animate={{ x: [-20, 150] }}
                                            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                                        />
                                    </div>
                                    <div className="bg-white/5 p-4 rounded-xl flex items-center gap-3 border border-white/5 w-48 justify-end">
                                        <span className="font-semibold text-slate-200">n8n Flows</span>
                                        <div className="bg-orange-500 rounded-full p-1.5"><Zap className="text-white w-4 h-4" /></div>
                                    </div>
                                </div>

                                {/* Row 2: Processing/Storage */}
                                <div className="flex justify-between items-center">
                                    <div className="bg-white/5 p-4 rounded-xl flex items-center gap-3 border border-white/5 w-48">
                                        <div className="bg-blue-500 rounded-full p-1.5"><Cpu className="text-white w-4 h-4" /></div>
                                        <span className="font-semibold text-slate-200">CRM / ERP</span>
                                    </div>
                                    <div className="h-0.5 flex-1 bg-white/10 mx-4 relative overflow-hidden">
                                        <motion.div
                                            className="absolute top-0 bottom-0 w-8 bg-purple-500"
                                            animate={{ x: [-20, 150] }}
                                            transition={{ repeat: Infinity, duration: 2, ease: "linear", delay: 0.5 }}
                                        />
                                    </div>
                                    <div className="bg-white/5 p-4 rounded-xl flex items-center gap-3 border border-white/5 w-48 justify-end">
                                        <span className="font-semibold text-slate-200">Bases de Datos</span>
                                        <div className="bg-indigo-500 rounded-full p-1.5"><Database className="text-white w-4 h-4" /></div>
                                    </div>
                                </div>

                                {/* Row 3: Outputs */}
                                <div className="flex justify-between items-center">
                                    <div className="bg-white/5 p-4 rounded-xl flex items-center gap-3 border border-white/5 w-48">
                                        <div className="bg-emerald-500 rounded-full p-1.5"><TrendingUp className="text-white w-4 h-4" /></div>
                                        <span className="font-semibold text-slate-200">KPIs en Vivo</span>
                                    </div>
                                    <div className="h-0.5 flex-1 bg-white/10 mx-4 relative overflow-hidden">
                                        <motion.div
                                            className="absolute top-0 bottom-0 w-8 bg-pink-500"
                                            animate={{ x: [150, -20] }}
                                            transition={{ repeat: Infinity, duration: 1.8, ease: "linear", delay: 1 }}
                                        />
                                    </div>
                                    <div className="bg-white/5 p-4 rounded-xl flex items-center gap-3 border border-white/5 w-48 justify-end">
                                        <span className="font-semibold text-slate-200">Notificaciones</span>
                                        <div className="bg-purple-500 rounded-full p-1.5"><Zap className="text-white w-4 h-4" /></div>
                                    </div>
                                </div>

                                <div className="absolute -bottom-6 -right-6 bg-slate-800 p-4 rounded-xl shadow-lg border border-slate-700 flex items-center gap-3 animate-bounce">
                                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                    <span className="text-sm font-medium text-slate-200">Sistema Operativo: 100%</span>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
