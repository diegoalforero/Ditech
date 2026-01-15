import React from 'react';
import { Clock, TrendingUp, ShieldCheck, Scale } from 'lucide-react';

export default function Benefits() {
    return (
        <section id="beneficios" className="py-20 bg-slate-900 text-white relative overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-900/40 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-900/40 rounded-full blur-[100px] pointer-events-none" />

            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        ¿Por qué automatizar con DITECH360?
                    </h2>
                    <p className="text-slate-400 text-lg">
                        No solo implementamos tecnología; transformamos la cultura operativa de tu empresa.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <div className="text-center">
                        <div className="bg-slate-800 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
                            <Clock className="w-8 h-8 text-primary-400" />
                        </div>
                        <h3 className="text-xl font-bold mb-2">Ahorro de Tiempo</h3>
                        <p className="text-slate-400">Recupera +20 horas semanales por empleado eliminando tareas manuales.</p>
                    </div>

                    <div className="text-center">
                        <div className="bg-slate-800 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
                            <ShieldCheck className="w-8 h-8 text-green-400" />
                        </div>
                        <h3 className="text-xl font-bold mb-2">Cero Errores</h3>
                        <p className="text-slate-400">Elimina el error humano en la entrada y procesamiento de datos críticos.</p>
                    </div>

                    <div className="text-center">
                        <div className="bg-slate-800 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
                            <Scale className="w-8 h-8 text-orange-400" />
                        </div>
                        <h3 className="text-xl font-bold mb-2">Escalabilidad</h3>
                        <p className="text-slate-400">Crece sin necesidad de aumentar proporcionalmente tu personal administrativo.</p>
                    </div>

                    <div className="text-center">
                        <div className="bg-slate-800 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
                            <TrendingUp className="w-8 h-8 text-blue-400" />
                        </div>
                        <h3 className="text-xl font-bold mb-2">ROI Medible</h3>
                        <p className="text-slate-400">Retorno de inversión visible desde el primer mes de implementación.</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
