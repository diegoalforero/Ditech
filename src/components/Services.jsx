import React from 'react';
import { Network, Database, MessageSquare, FileSpreadsheet, Layers, BarChart } from 'lucide-react';

const services = [
    {
        icon: <Network className="w-8 h-8 text-primary-500" />,
        title: "Automatización con n8n",
        description: "Diseñamos flujos de trabajo complejos que conectan todas tus aplicaciones sin intervención humana."
    },
    {
        icon: <Database className="w-8 h-8 text-indigo-500" />,
        title: "Integraciones API a Medida",
        description: "Conectamos tu ERP, CRM y bases de datos personalizadas para que la información fluya en tiempo real."
    },
    {
        icon: <MessageSquare className="w-8 h-8 text-green-500" />,
        title: "Bots de WhatsApp & IA",
        description: "Atención al cliente 24/7 y cualificación de leads automática mediante inteligencia artificial."
    },
    {
        icon: <FileSpreadsheet className="w-8 h-8 text-emerald-600" />,
        title: "Google Sheets Avanzado",
        description: "Transformamos hojas de cálculo en potentes bases de datos conectadas a tus procesos de negocio."
    },
    {
        icon: <Layers className="w-8 h-8 text-orange-500" />,
        title: "Ventas y CRM",
        description: "Automatizamos la entrada de datos, el seguimiento de leads y la actualización de estados en tu CRM."
    },
    {
        icon: <BarChart className="w-8 h-8 text-blue-600" />,
        title: "Reportes Automáticos",
        description: "Decide con datos, no con intuición. Dashboards actualizados al minuto sobre tus KPIs clave."
    }
];

export default function Services() {
    return (
        <section id="servicios" className="py-20 bg-white">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                        Servicios de Automatización Integral
                    </h2>
                    <p className="text-lg text-slate-600">
                        Eliminamos el trabajo manual repetitivo para que tu equipo se enfoque en lo que realmente importa: hacer crecer el negocio.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <div key={index} className="p-8 rounded-2xl bg-[#1e40af] shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group ring-1 ring-white/10">
                            <div className="mb-6 p-4 rounded-xl bg-white/10 w-fit group-hover:bg-white/20 transition-colors">
                                <div className="text-white">
                                    {React.cloneElement(service.icon, { className: "w-8 h-8 text-white" })}
                                </div>
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                            <p className="text-blue-100 leading-relaxed">
                                {service.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
