import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] py-10 px-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-center flex-wrap gap-5">
        <div className="flex items-center gap-3">
          <Logo size="sm" />
          <span className="text-sm text-matz-gray ml-2">Real Estate Intelligence</span>
        </div>
        <div className="text-sm text-matz-gray">
          Celaya, Guanajuato, M&eacute;xico &bull; &copy; 2026 Matzpro
        </div>
      </div>
    </footer>
  );
}
