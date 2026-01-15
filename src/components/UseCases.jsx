import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const cases = [
    {
        title: "Automatización de Agendamiento",
        items: [
            "Sincronización bidireccional de calendarios",
            "Recordatorios automáticos por WhatsApp",
            "Eliminación de inasistencias en un 40%",
            "Integración directa con Zoom/Meet"
        ]
    },
    {
        title: "Flujo de Ventas Inteligente",
        items: [
            "Captura de lead desde web/redes sociales",
            "Enriquecimiento de datos automático",
            "Asignación automática a comerciales",
            "Seguimiento automatizado de propuestas"
        ]
    },
    {
        title: "Administración Semiautónoma",
        items: [
            "Generación automática de facturas",
            "Conciliación bancaria en tiempo real",
            "Generación y envío de contratos",
            "Alertas de cobros pendientes"
        ]
    }
];

export default function UseCases() {
    return (
        <section id="casos" className="py-20 bg-slate-50">
            <div className="container mx-auto px-4 md:px-6">
                <div className="mb-16">
                    <span className="text-primary-600 font-semibold tracking-wide uppercase text-sm">Casos de Éxito</span>
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2 mb-4">
                        Soluciones Reales para Problemas Reales
                    </h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {cases.map((useCase, idx) => (
                        <div key={idx} className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200">
                            <h3 className="text-2xl font-bold text-slate-800 mb-6 border-b border-slate-100 pb-4">
                                {useCase.title}
                            </h3>
                            <ul className="space-y-4">
                                {useCase.items.map((item, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                                        <span className="text-slate-600">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
