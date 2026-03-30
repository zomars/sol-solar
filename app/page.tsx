"use client";

import { useState } from "react";

export default function Home() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    monthlyBill: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Nav */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-amber-400 flex items-center justify-center">
              <span className="text-white font-bold text-sm">S</span>
            </div>
            <span className="font-bold text-xl text-gray-900">Sol Solar</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm text-gray-600">
            <a href="#beneficios" className="hover:text-amber-500 transition-colors">Beneficios</a>
            <a href="#como-funciona" className="hover:text-amber-500 transition-colors">Cómo Funciona</a>
            <a href="#cotizacion" className="hover:text-amber-500 transition-colors">Cotización</a>
          </nav>
          <a
            href="#cotizacion"
            className="bg-amber-400 hover:bg-amber-500 text-white font-semibold text-sm px-5 py-2.5 rounded-full transition-colors"
          >
            Cotiza Gratis
          </a>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="relative min-h-screen flex items-center bg-gradient-to-br from-sky-900 via-sky-800 to-amber-700 text-white overflow-hidden pt-20">
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                "radial-gradient(circle at 20% 50%, #fbbf24 0%, transparent 60%), radial-gradient(circle at 80% 20%, #fbbf24 0%, transparent 50%)",
            }}
          />
          <div className="relative max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-sm mb-6">
                <span className="w-2 h-2 bg-amber-400 rounded-full" />
                Instalaciones en todo el Noroeste de México
              </div>
              <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
                Genera tu propia
                <span className="text-amber-400"> energía solar</span>
              </h1>
              <p className="text-lg text-sky-100 mb-8 leading-relaxed">
                Reduce hasta un <strong className="text-white">90%</strong> tu
                factura de la CFE con paneles solares de alta eficiencia.
                Instalación profesional en Sonora, Sinaloa, Baja California y
                más.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="#cotizacion"
                  className="bg-amber-400 hover:bg-amber-300 text-white font-bold px-8 py-4 rounded-full text-center transition-colors text-lg"
                >
                  Solicita tu cotización gratis →
                </a>
                <a
                  href="#como-funciona"
                  className="border border-white/40 hover:bg-white/10 text-white font-semibold px-8 py-4 rounded-full text-center transition-colors"
                >
                  Cómo funciona
                </a>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { value: "90%", label: "Ahorro en CFE" },
                { value: "25 años", label: "Garantía de paneles" },
                { value: "+500", label: "Clientes en el noroeste" },
                { value: "0%", label: "Emisiones de CO₂" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white/10 border border-white/20 rounded-2xl p-6 text-center backdrop-blur-sm"
                >
                  <div className="text-3xl font-bold text-amber-400">
                    {stat.value}
                  </div>
                  <div className="text-sky-200 text-sm mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Beneficios */}
        <section id="beneficios" className="py-24 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                ¿Por qué elegir Sol Solar?
              </h2>
              <p className="text-gray-500 text-lg max-w-2xl mx-auto">
                Somos la empresa líder en energía solar en el Noroeste de
                México. Tu inversión se paga sola.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: "☀️",
                  title: "Ahorro Inmediato",
                  desc: "Desde el primer mes verás la diferencia en tu factura. La mayoría de nuestros clientes amortizan su inversión en menos de 5 años.",
                },
                {
                  icon: "🔧",
                  title: "Instalación Profesional",
                  desc: "Técnicos certificados con más de 10 años de experiencia. Instalamos en casas, negocios, granjas y plantas industriales.",
                },
                {
                  icon: "📊",
                  title: "Monitoreo en Tiempo Real",
                  desc: "App móvil para ver cuánta energía estás generando, cuánto estás ahorrando y el impacto ambiental de tu sistema.",
                },
                {
                  icon: "🌿",
                  title: "100% Limpio",
                  desc: "Energía solar = cero emisiones. Contribuye al medio ambiente y reduce tu huella de carbono desde el día uno.",
                },
                {
                  icon: "💳",
                  title: "Financiamiento Flexible",
                  desc: "Opciones de financiamiento a tu medida. Empieza a generar desde hoy sin necesidad de desembolso inmediato.",
                },
                {
                  icon: "🛡️",
                  title: "Garantía Total",
                  desc: "25 años de garantía en paneles, 10 en inversores, y soporte post-venta de por vida. Tu inversión está protegida.",
                },
              ].map((b) => (
                <div
                  key={b.title}
                  className="bg-gray-50 rounded-2xl p-8 hover:shadow-lg transition-shadow"
                >
                  <div className="text-4xl mb-4">{b.icon}</div>
                  <h3 className="font-bold text-gray-900 text-xl mb-3">
                    {b.title}
                  </h3>
                  <p className="text-gray-500 leading-relaxed">{b.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Cómo funciona */}
        <section id="como-funciona" className="py-24 bg-sky-50">
          <div className="max-w-5xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Cómo funciona
              </h2>
              <p className="text-gray-500 text-lg">
                Del primer contacto a tu primera factura de CFE en $0.
              </p>
            </div>
            <div className="grid md:grid-cols-4 gap-6">
              {[
                {
                  step: "01",
                  title: "Cotización gratis",
                  desc: "Compártenos tu factura de CFE y te enviamos una propuesta personalizada en 24 horas.",
                },
                {
                  step: "02",
                  title: "Diseño a medida",
                  desc: "Nuestros ingenieros diseñan el sistema ideal para tu consumo y espacio disponible.",
                },
                {
                  step: "03",
                  title: "Instalación",
                  desc: "Instalamos tu sistema en 1–3 días sin interrumpir tu actividad diaria.",
                },
                {
                  step: "04",
                  title: "Genera y ahorra",
                  desc: "Tu sistema empieza a generar energía desde el primer día. Monitorea desde tu celular.",
                },
              ].map((s) => (
                <div key={s.step} className="text-center">
                  <div className="w-16 h-16 bg-amber-400 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                    {s.step}
                  </div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2">
                    {s.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    {s.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Cotización */}
        <section id="cotizacion" className="py-24 bg-white">
          <div className="max-w-3xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Solicita tu cotización gratis
              </h2>
              <p className="text-gray-500 text-lg">
                Sin compromiso. Te respondemos en menos de 24 horas.
              </p>
            </div>
            {submitted ? (
              <div className="bg-green-50 border border-green-200 rounded-2xl p-12 text-center">
                <div className="text-5xl mb-4">✅</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  ¡Gracias, {formData.name}!
                </h3>
                <p className="text-gray-500">
                  Recibimos tu solicitud. Un asesor de Sol Solar se pondrá en
                  contacto contigo en menos de 24 horas.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-gray-50 rounded-2xl p-8 md:p-12 shadow-sm"
              >
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Nombre completo *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Juan García"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-400 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Correo electrónico *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="juan@ejemplo.com"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-400 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Teléfono *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+52 644 123 4567"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-400 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Ciudad
                    </label>
                    <select
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-400 bg-white"
                    >
                      <option value="">Selecciona tu estado</option>
                      <option>Sonora</option>
                      <option>Sinaloa</option>
                      <option>Baja California</option>
                      <option>Baja California Sur</option>
                      <option>Chihuahua</option>
                      <option>Otro</option>
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Factura mensual de CFE aproximada
                    </label>
                    <select
                      name="monthlyBill"
                      value={formData.monthlyBill}
                      onChange={handleChange}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-400 bg-white"
                    >
                      <option value="">Selecciona un rango</option>
                      <option>Menos de $1,000 MXN</option>
                      <option>$1,000 – $3,000 MXN</option>
                      <option>$3,000 – $6,000 MXN</option>
                      <option>$6,000 – $10,000 MXN</option>
                      <option>Más de $10,000 MXN</option>
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      ¿Algo más que quieras contarnos?
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Tipo de inmueble, si es casa, negocio, granja..."
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-400 bg-white resize-none"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="mt-8 w-full bg-amber-400 hover:bg-amber-500 text-white font-bold py-4 rounded-full text-lg transition-colors"
                >
                  Enviar solicitud gratis →
                </button>
                <p className="text-center text-gray-400 text-xs mt-4">
                  Sin compromiso. Tu información es privada y segura.
                </p>
              </form>
            )}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-sky-900 text-white py-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-full bg-amber-400 flex items-center justify-center">
                  <span className="text-white font-bold text-sm">S</span>
                </div>
                <span className="font-bold text-xl">Sol Solar</span>
              </div>
              <p className="text-sky-300 text-sm leading-relaxed">
                La empresa líder en energía solar del Noroeste de México.
                Instalamos el futuro, hoy.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-amber-400">Servicio</h4>
              <ul className="space-y-2 text-sky-300 text-sm">
                <li>Paneles Residenciales</li>
                <li>Paneles Comerciales</li>
                <li>Sistemas Agrícolas</li>
                <li>Mantenimiento</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-amber-400">Contacto</h4>
              <ul className="space-y-2 text-sky-300 text-sm">
                <li>📍 Hermosillo, Sonora</li>
                <li>📞 +52 662 XXX XXXX</li>
                <li>✉️ hola@solsolar.mx</li>
                <li>🕐 Lun–Vie 8am–6pm</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-sky-800 pt-6 text-center text-sky-400 text-sm">
            © {new Date().getFullYear()} Sol Solar. Todos los derechos
            reservados.
          </div>
        </div>
      </footer>
    </div>
  );
}
