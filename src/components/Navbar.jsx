import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#121416] border-b border-outline/10 text-on-surface">
      <div className="flex justify-between items-center px-6 md:px-12 h-20">
        <Link to="/" className="text-xl md:text-2xl font-bold tracking-widest text-primary font-['Space_Grotesk'] uppercase tracking-tighter">
          NEXATECH
        </Link>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex gap-10 items-center">
          <Link to="/" className="font-['Space_Grotesk'] uppercase tracking-tighter hover:text-primary transition-colors">Home</Link>
          <Link to="/capabilities" className="font-['Space_Grotesk'] uppercase tracking-tighter hover:text-primary transition-colors">Capabilities</Link>
          <Link to="/solutions" className="font-['Space_Grotesk'] uppercase tracking-tighter hover:text-primary transition-colors">Solutions</Link>
          <Link to="/about" className="font-['Space_Grotesk'] uppercase tracking-tighter hover:text-primary transition-colors">About</Link>
        </div>

        <div className="flex items-center gap-4">
          <Link to="/contact" className="hidden sm:block bg-primary text-on-primary px-6 py-2 font-['Space_Grotesk'] uppercase tracking-wider text-sm font-bold hover:bg-primary-container transition-all duration-150 ease-linear">
            Request Quote
          </Link>
          
          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-primary p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-[#121416] border-b border-outline/10 flex flex-col p-6 gap-6 z-50">
          <Link to="/" onClick={() => setIsOpen(false)} className="font-['Space_Grotesk'] uppercase tracking-tighter text-lg border-b border-outline/5 pb-2">Home</Link>
          <Link to="/capabilities" onClick={() => setIsOpen(false)} className="font-['Space_Grotesk'] uppercase tracking-tighter text-lg border-b border-outline/5 pb-2">Capabilities</Link>
          <Link to="/solutions" onClick={() => setIsOpen(false)} className="font-['Space_Grotesk'] uppercase tracking-tighter text-lg border-b border-outline/5 pb-2">Solutions</Link>
          <Link to="/about" onClick={() => setIsOpen(false)} className="font-['Space_Grotesk'] uppercase tracking-tighter text-lg border-b border-outline/5 pb-2">About</Link>
          <Link to="/contact" onClick={() => setIsOpen(false)} className="bg-primary text-on-primary px-6 py-3 font-['Space_Grotesk'] uppercase tracking-wider text-sm font-bold text-center">
            Request Quote
          </Link>
        </div>
      )}
    </nav>
  );
}
