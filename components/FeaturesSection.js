const features = [
  { icon: '\uD83D\uDCF9', title: 'C\u00E1maras en vivo', desc: 'Monitorea todas tus propiedades en tiempo real desde cualquier dispositivo' },
  { icon: '\uD83D\uDD10', title: 'Cerraduras smart', desc: 'Controla accesos remotamente, genera c\u00F3digos temporales para visitas' },
  { icon: '\uD83D\uDCFA', title: 'Pantalla LED', desc: 'Vende espacios publicitarios en tu pantalla de 20m\u00B2 sobre el Boulevard' },
  { icon: '\uD83D\uDCCA', title: 'Dashboard IA', desc: 'An\u00E1lisis inteligente de rentas, ocupaci\u00F3n y rendimiento de tus inmuebles' },
  { icon: '\uD83E\uDDFE', title: 'Facturaci\u00F3n MX', desc: 'CFDI autom\u00E1tico, c\u00E1lculo de retenciones ISR e IVA integrado' },
  { icon: '\uD83D\uDCAC', title: 'WhatsApp directo', desc: 'Los interesados contactan al instante por WhatsApp Business' },
];

export default function FeaturesSection() {
  return (
    <section id="tecnologia" className="py-20 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <div className="text-xs text-matz-copper tracking-[3px] uppercase font-bold mb-2">Plataforma</div>
        <h2 className="text-4xl font-bold tracking-tight mb-2">Tecnolog&iacute;a que trabaja por ti</h2>
        <p className="text-base text-matz-gray max-w-lg mx-auto">Todo lo que necesitas para administrar propiedades inteligentes en un solo lugar</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {features.map((f, i) => (
          <div
            key={f.title}
            className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-6 hover:bg-[rgba(193,120,64,0.05)] hover:border-[rgba(193,120,64,0.15)] transition-all cursor-default"
            style={{ animation: `fadeUp 0.5s ease ${i * 0.08}s both` }}
          >
            <div className="text-3xl mb-3">{f.icon}</div>
            <div className="text-[15px] font-semibold text-white mb-1.5">{f.title}</div>
            <div className="text-[13px] text-matz-gray leading-relaxed">{f.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
