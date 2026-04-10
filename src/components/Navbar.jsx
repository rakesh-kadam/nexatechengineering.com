import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 flex justify-between items-center px-12 h-20 bg-[#121416] border-b border-outline/10 text-on-surface">
      <Link to="/" className="text-2xl font-bold tracking-widest text-primary font-['Space_Grotesk'] uppercase tracking-tighter">NEXATECH</Link>
      <div className="hidden md:flex gap-10 items-center">
        <Link to="/" className="font-['Space_Grotesk'] uppercase tracking-tighter hover:text-primary transition-colors">Home</Link>
        <Link to="/capabilities" className="font-['Space_Grotesk'] uppercase tracking-tighter hover:text-primary transition-colors">Capabilities</Link>
        <Link to="/solutions" className="font-['Space_Grotesk'] uppercase tracking-tighter hover:text-primary transition-colors">Solutions</Link>
        <Link to="/about" className="font-['Space_Grotesk'] uppercase tracking-tighter hover:text-primary transition-colors">About</Link>
      </div>
      <Link to="/contact" className="bg-primary text-on-primary px-6 py-2 font-['Space_Grotesk'] uppercase tracking-wider text-sm font-bold hover:bg-primary-container transition-all duration-150 ease-linear">
        Request Quote
      </Link>
    </nav>
  );
}
