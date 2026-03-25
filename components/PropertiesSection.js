import PropertyCard from './PropertyCard';

const properties = [
  { id: 1, type: 'RENTA', tag: 'Local Comercial', title: 'Local D \u2014 Blvd. L\u00F3pez Mateos', location: 'Celaya Centro, Gto.', size: '120 m\u00B2', price: '$65,981', period: '/mes + IVA', emoji: '\uD83C\uDFE2' },
  { id: 2, type: 'RENTA', tag: 'Local Comercial', title: 'Local 1 \u2014 Blvd. L\u00F3pez Mateos', location: 'Celaya Centro, Gto.', size: '95 m\u00B2', price: '$52,000', period: '/mes + IVA', emoji: '\uD83C\uDFEA' },
  { id: 3, type: 'VENTA', tag: 'Terreno', title: 'Lote Residencial con Proyecto', location: 'Celaya, Gto.', size: '233 m\u00B2', price: '$1,850,000', period: '', emoji: '\uD83C\uDFD7\uFE0F' },
  { id: 4, type: 'RENTA', tag: 'Casa', title: 'Residencia con Alberca y Jard\u00EDn', location: 'Celaya, Gto.', size: '310 m\u00B2', price: '$28,000', period: '/mes', emoji: '\uD83C\uDFE0' },
];

export default function PropertiesSection() {
  return (
    <section id="propiedades" className="py-20 px-6 max-w-7xl mx-auto">
      <div className="mb-12">
        <div className="text-xs text-matz-copper tracking-[3px] uppercase font-bold mb-2">Portafolio</div>
        <h2 className="text-4xl font-bold tracking-tight mb-2">Propiedades disponibles</h2>
        <p className="text-base text-matz-gray">Locales comerciales, casas y terrenos en Celaya, Guanajuato</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {properties.map((p, i) => (
          <PropertyCard key={p.id} property={p} index={i} />
        ))}
      </div>
    </section>
  );
}
