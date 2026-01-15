import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Send, CheckCircle, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ContactForm() {
    const { register, handleSubmit, formState: { errors }, reset } = useForm();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | null
    const [ipAddress, setIpAddress] = useState('');

    useEffect(() => {
        // Capture IP on mount
        fetch('https://api.ipify.org?format=json')
            .then(res => res.json())
            .then(data => setIpAddress(data.ip))
            .catch(err => console.error('Error fetching IP', err));
    }, []);

    const onSubmit = async (data) => {
        setIsSubmitting(true);
        setSubmitStatus(null);

        const payload = {
            ...data,
            ip: ipAddress,
            timestamp: new Date().toISOString(),
            source: 'Landing Page'
        };

        try {
            // Placeholder Webhook URL - replace with actual n8n webhook
            // Using a delay to simulate network request since we don't have the real URL yet
            // const response = await fetch('YOUR_N8N_WEBHOOK_URL', {
            //   method: 'POST',
            //   headers: { 'Content-Type': 'application/json' },
            //   body: JSON.stringify(payload)
            // });

            console.log("Enviando datos al webhook:", payload);
            await new Promise(resolve => setTimeout(resolve, 1500)); // Simulation

            setSubmitStatus('success');
            reset();
        } catch (error) {
            console.error(error);
            setSubmitStatus('error');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="contacto" className="py-20 bg-white">
            <div className="container mx-auto px-4 md:px-6">
                <div className="max-w-4xl mx-auto shadow-2xl rounded-3xl overflow-hidden bg-white flex flex-col md:flex-row border border-slate-100">

                    {/* Form Context / Sidebar */}
                    <div className="bg-slate-900 text-white p-10 md:w-2/5 flex flex-col justify-between">
                        <div>
                            <h2 className="text-3xl font-bold mb-6">Hablemos de Automatización</h2>
                            <p className="text-slate-300 mb-8 leading-relaxed">
                                Cuéntanos tu proceso actual y diseñaremos una solución a medida para tu negocio.
                            </p>

                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-full bg-primary-900/50 flex items-center justify-center border border-primary-700/50">
                                        <span className="text-primary-400 font-bold">1</span>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-white">Análisis Inicial</h4>
                                        <p className="text-sm text-slate-400">Entendemos tus cuellos de botella.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-full bg-primary-900/50 flex items-center justify-center border border-primary-700/50">
                                        <span className="text-primary-400 font-bold">2</span>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-white">Propuesta</h4>
                                        <p className="text-sm text-slate-400">Diseñamos el flujo ideal.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-full bg-primary-900/50 flex items-center justify-center border border-primary-700/50">
                                        <span className="text-primary-400 font-bold">3</span>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-white">Implementación</h4>
                                        <p className="text-sm text-slate-400">Despliegue rápido y seguro.</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-12 md:mt-0 text-sm text-slate-500">
                            DITECH360 © {new Date().getFullYear()}
                        </div>
                    </div>

                    {/* Form Logic */}
                    <div className="p-10 md:w-3/5 bg-white relative">
                        {submitStatus === 'success' ? (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="h-full flex flex-col items-center justify-center text-center p-8"
                            >
                                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
                                    <CheckCircle className="w-8 h-8 text-green-600" />
                                </div>
                                <h3 className="text-2xl font-bold text-slate-900 mb-2">¡Solicitud Recibida!</h3>
                                <p className="text-slate-600">
                                    Hemos registrado tus datos correctamente. Un especialista te contactará pronto.
                                </p>
                                <button
                                    onClick={() => setSubmitStatus(null)}
                                    className="mt-8 text-primary-600 font-medium hover:underline"
                                >
                                    Enviar otra solicitud
                                </button>
                            </motion.div>
                        ) : (
                            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <div className="space-y-1">
                                        <label className="text-sm font-medium text-slate-700">Nombre Completo</label>
                                        <input
                                            {...register("fullName", { required: true })}
                                            className={`w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all ${errors.fullName ? 'border-red-500 bg-red-50' : 'border-slate-200 bg-slate-50'}`}
                                            placeholder="Juan Pérez"
                                        />
                                        {errors.fullName && <span className="text-xs text-red-500">Campo obligatorio</span>}
                                    </div>

                                    <div className="space-y-1">
                                        <label className="text-sm font-medium text-slate-700">Empresa</label>
                                        <input
                                            {...register("company", { required: true })}
                                            className={`w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all ${errors.company ? 'border-red-500 bg-red-50' : 'border-slate-200 bg-slate-50'}`}
                                            placeholder="Empresa S.A."
                                        />
                                        {errors.company && <span className="text-xs text-red-500">Campo obligatorio</span>}
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <div className="space-y-1">
                                        <label className="text-sm font-medium text-slate-700">Email Corporativo</label>
                                        <input
                                            type="email"
                                            {...register("email", { required: true, pattern: /^\S+@\S+$/i })}
                                            className={`w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all ${errors.email ? 'border-red-500 bg-red-50' : 'border-slate-200 bg-slate-50'}`}
                                            placeholder="juan@empresa.com"
                                        />
                                        {errors.email && <span className="text-xs text-red-500">Email inválido</span>}
                                    </div>

                                    <div className="space-y-1">
                                        <label className="text-sm font-medium text-slate-700">Teléfono / WhatsApp</label>
                                        <input
                                            type="tel"
                                            {...register("phone", { required: true })}
                                            className={`w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all ${errors.phone ? 'border-red-500 bg-red-50' : 'border-slate-200 bg-slate-50'}`}
                                            placeholder="+54 9 11 ..."
                                        />
                                        {errors.phone && <span className="text-xs text-red-500">Campo obligatorio</span>}
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <div className="space-y-1">
                                        <label className="text-sm font-medium text-slate-700">Tamaño de Empresa</label>
                                        <select
                                            {...register("companySize", { required: true })}
                                            className={`w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all bg-slate-50 ${errors.companySize ? 'border-red-500' : 'border-slate-200'}`}
                                        >
                                            <option value="">Seleccionar...</option>
                                            <option value="small">Pequeña (1-10)</option>
                                            <option value="medium">Mediana (11-50)</option>
                                            <option value="large">Grande (50+)</option>
                                        </select>
                                        {errors.companySize && <span className="text-xs text-red-500">Requerido</span>}
                                    </div>

                                    <div className="space-y-1">
                                        <label className="text-sm font-medium text-slate-700">Área a Automatizar</label>
                                        <select
                                            {...register("area", { required: true })}
                                            className={`w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all bg-slate-50 ${errors.area ? 'border-red-500' : 'border-slate-200'}`}
                                        >
                                            <option value="">Seleccionar...</option>
                                            <option value="ventas">Ventas / Comercial</option>
                                            <option value="marketing">Marketing</option>
                                            <option value="admin">Administración / Finanzas</option>
                                            <option value="rrhh">Recursos Humanos</option>
                                            <option value="operaciones">Operaciones / Logística</option>
                                            <option value="otro">Otro</option>
                                        </select>
                                        {errors.area && <span className="text-xs text-red-500">Requerido</span>}
                                    </div>
                                </div>

                                <div className="space-y-1">
                                    <label className="text-sm font-medium text-slate-700">Descríbenos tu necesidad</label>
                                    <textarea
                                        {...register("description", { required: true })}
                                        rows={4}
                                        className={`w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all ${errors.description ? 'border-red-500 bg-red-50' : 'border-slate-200 bg-slate-50'}`}
                                        placeholder="Ej: Necesito automatizar la carga de leads de Facebook Ads a mi CRM..."
                                    />
                                    {errors.description && <span className="text-xs text-red-500">Por favor detalla tu necesidad</span>}
                                </div>

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full py-4 px-6 rounded-lg bg-slate-900 border border-white/10 hover:bg-slate-800 transition-all shadow-lg hover:shadow-xl group flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                                >
                                    {isSubmitting ? (
                                        <>
                                            <Loader2 className="w-5 h-5 animate-spin text-blue-400" />
                                            <span className="font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                                                Procesando...
                                            </span>
                                        </>
                                    ) : (
                                        <>
                                            <span className="font-bold text-lg bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent group-hover:from-cyan-300 group-hover:to-blue-400">
                                                Solicitar Asesoría Gratuita
                                            </span>
                                            <Send className="w-5 h-5 text-blue-400 group-hover:translate-x-1 transition-transform" />
                                        </>
                                    )}
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
