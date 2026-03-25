export default function LEDSection() {
  const plans = [
    { name: 'Est\u00E1ndar', dur: '10 seg', price: '$18,000', popular: false },
    { name: 'Extendido', dur: '15 seg', price: '$25,000', popular: true },
    { name: 'Premium', dur: '20 seg', price: '$35,000', popular: false },
    { name: 'Exclusivo', dur: '30 seg', price: '$50,000', popular: false },
  ];
  const benefits = [
    '200 apariciones garantizadas por d\u00EDa',
    'Horario 6am a 10pm \u2014 16 hrs continuas',
    'Cambios de contenido en 24-48 hrs',
    'Reportes mensuales con foto comprobatoria',
  ];
  return (
    <section id="pantalla-led" className="py-20 px-6">
      <div className="max-w-7xl mx-auto bg-gradient-to-br from-matz-elevated via-[#1a1535] to-matz-elevated rounded-2xl border border-[rgba(193,120,64,0.2)] overflow-hidden relative">
        <div className="absolute top-0 right-0 w-[300px] h-[300px] rounded-full" style={{background:'radial-gradient(circle, rgba(193,120,64,0.08) 0%, transparent 70%)'}} />
        <div className="p-10 md:p-14 grid md:grid-cols-2 gap-12 items-center relative">
          <div>
            <span className="inline-block px-3 py-1 rounded text-[11px] font-bold tracking-wide bg-[rgba(193,120,64,0.08)] text-matz-copper border border-[rgba(193,120,64,0.2)] mb-4">PUBLICIDAD EXTERIOR</span>
            <h2 className="text-3xl font-bold tracking-tight mb-3">
              Pantalla LED<br/>
              <span className="text-matz-copper">20 m&sup2; en el Boulevard</span>
            </h2>
            <p className="text-[15px] text-matz-gray leading-relaxed mb-6">
              Anuncia tu marca en la pantalla m&aacute;s grande del Blvd. L&oacute;pez Mateos, zona Mercado Hidalgo. +35,000 impresiones diarias, spots desde 10 segundos.
            </p>
            <div className="flex flex-col gap-3 mb-7">
              {benefits.map((b) => (
                <div key={b} className="flex items-center gap-2.5 text-sm text-matz-gray-light">
                  <span className="text-matz-copper text-sm">&#10003;</span> {b}
                </div>
              ))}
            </div>
            <a href="https://wa.me/524613534260?text=Hola%2C%20me%20interesa%20anunciarme%20en%20la%20pantalla%20LED" target="_blank" rel="noopener noreferrer" className="inline-block bg-gradient-to-r from-matz-copper to-matz-copper-light text-white px-6 py-3 rounded-lg text-sm font-semibold shadow-lg shadow-matz-copper/25 hover:-translate-y-0.5 transition-all">
              Cotizar spot &rarr;
            </a>
          </div>
          <div className="bg-matz-bg rounded-xl p-8 border border-white/[0.06]">
            <div className="text-xs text-matz-gray tracking-[2px] uppercase font-semibold mb-5">Tarifas mensuales (+ IVA)</div>
            {plans.map((p) => (
              <div key={p.name} className="flex items-center justify-between py-3.5 border-b border-white/[0.06]">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-white">{p.name}</span>
                    {p.popular && <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-400/20">Popular</span>}
                  </div>
                  <span className="text-xs text-matz-gray">{p.dur}</span>
                </div>
                <span className="text-lg font-bold text-matz-copper font-outfit">{p.price}</span>
              </div>
            ))}
            <div className="text-xs text-matz-gray mt-4 leading-relaxed">
              Descuentos: -10% trimestral &bull; -15% semestral &bull; -20% anual
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
