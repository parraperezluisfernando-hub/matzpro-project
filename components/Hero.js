export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center relative px-6 pt-28 pb-20 overflow-hidden">
      <div className="absolute -top-[20%] -right-[10%] w-[600px] h-[600px] rounded-full" style={{background:'radial-gradient(circle, rgba(193,120,64,0.06) 0%, transparent 70%)',animation:'float 8s ease-in-out infinite'}} />
      <div className="absolute -bottom-[10%] -left-[5%] w-[400px] h-[400px] rounded-full" style={{background:'radial-gradient(circle, rgba(193,120,64,0.04) 0%, transparent 70%)',animation:'float 6s ease-in-out infinite 2s'}} />
      <div className="absolute inset-0" style={{backgroundImage:'linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)',backgroundSize:'64px 64px',maskImage:'radial-gradient(ellipse 60% 60% at 50% 40%, black 20%, transparent 70%)',WebkitMaskImage:'radial-gradient(ellipse 60% 60% at 50% 40%, black 20%, transparent 70%)'}} />
      <div className="max-w-3xl text-center relative z-10">
        <div className="inline-flex items-center gap-2 bg-[rgba(193,120,64,0.08)] border border-[rgba(193,120,64,0.2)] rounded-full px-5 py-1.5 text-sm text-matz-copper font-semibold mb-7" style={{animation:'fadeUp 0.6s ease 0.1s both'}}>
          <span style={{animation:'pulse-dot 2s ease infinite'}}>&#9679;</span>
          Real Estate Intelligence &mdash; Celaya, Gto.
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold leading-[1.08] tracking-[-2px] mb-5" style={{animation:'fadeUp 0.6s ease 0.2s both'}}>
          Propiedades<br/>
          <span className="bg-gradient-to-r from-matz-copper to-matz-copper-glow bg-clip-text text-transparent">inteligentes</span>
        </h1>
        <p className="text-lg text-matz-gray leading-relaxed max-w-xl mx-auto mb-9" style={{animation:'fadeUp 0.6s ease 0.35s both'}}>
          Administra, renta y vende inmuebles con c&aacute;maras en vivo, cerraduras smart, publicidad LED y facturaci&oacute;n autom&aacute;tica &mdash; todo en una plataforma.
        </p>
        <div className="flex gap-3.5 justify-center flex-wrap" style={{animation:'fadeUp 0.6s ease 0.5s both'}}>
          <a href="#propiedades" className="bg-gradient-to-r from-matz-copper to-matz-copper-light text-white px-8 py-3.5 rounded-xl text-[15px] font-semibold shadow-lg shadow-matz-copper/30 hover:-translate-y-0.5 transition-all">Ver propiedades</a>
          <a href="#pantalla-led" className="bg-white/[0.04] text-white px-8 py-3.5 rounded-xl text-[15px] font-semibold border border-white/[0.06] hover:border-white/[0.12] transition-all">Pantalla LED &rarr;</a>
        </div>
        <div className="flex justify-center gap-12 mt-16" style={{animation:'fadeUp 0.6s ease 0.65s both'}}>
          {[{num:'20m\u00B2',label:'Pantalla LED'},{num:'24/7',label:'C\u00E1maras en vivo'},{num:'Smart',label:'Cerraduras'}].map((s)=>(
            <div key={s.label} className="text-center">
              <div className="text-[28px] font-bold text-matz-copper tracking-tight">{s.num}</div>
              <div className="text-xs text-matz-gray mt-1 font-medium">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
