export default function CTASection() {
  return (
    <section className="py-16 px-6">
      <div className="max-w-2xl mx-auto bg-gradient-to-br from-matz-elevated to-[#1f1a30] rounded-2xl p-14 text-center border border-[rgba(193,120,64,0.2)] relative overflow-hidden">
        <div className="absolute -top-1/2 left-1/2 -translate-x-1/2 w-[400px] h-[400px] rounded-full" style={{background:'radial-gradient(circle, rgba(193,120,64,0.06) 0%, transparent 60%)'}} />
        <div className="relative">
          <h2 className="text-3xl font-bold tracking-tight mb-3">
            &iquest;Listo para hacer tus propiedades <span className="text-matz-copper">inteligentes</span>?
          </h2>
          <p className="text-base text-matz-gray mb-7 leading-relaxed">
            Agenda una llamada o escr&iacute;benos por WhatsApp. Sin compromiso.
          </p>
          <div className="flex gap-3.5 justify-center flex-wrap">
            <a href="https://wa.me/524613534260" target="_blank" rel="noopener noreferrer" className="bg-gradient-to-r from-matz-copper to-matz-copper-light text-white px-8 py-3.5 rounded-xl text-[15px] font-semibold shadow-lg shadow-matz-copper/30 hover:-translate-y-0.5 transition-all no-underline">
              &#128172; WhatsApp directo
            </a>
            <a href="tel:+524613534260" className="bg-white/[0.04] text-white px-8 py-3.5 rounded-xl text-[15px] font-semibold border border-white/[0.06] hover:border-white/[0.12] transition-all no-underline">
              &#128222; 461 353 4260
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
