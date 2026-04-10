import React from 'react';
import { motion } from 'framer-motion';

export default function SpecializedSolutions() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="bg-surface"
    >
      <section className="relative min-h-[500px] md:h-[716px] flex items-end px-6 md:px-12 pb-16 md:pb-24 overflow-hidden py-24 md:py-0">
        <div className="scanline" />
        <div className="absolute inset-0 z-0">
          <motion.img 
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.5 }}
            transition={{ duration: 1.2 }}
            className="w-full h-full object-cover grayscale" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCNzlxyn5Jmz67zSruzgN8aaonchMjNQH7QOz3orDJpyfwJE9qXLdXNPbxncrS68kDk5PZqGy1xvYe2NfuMdAnqQOgnCvX8DL97-hOn6avl3j7NTEUTnQsACpvdfsFpDWKlVVSYAqPAwid0nlbXycMs_yHBAz1esrvyxi7Df5jsq9IyMuZLnP9XVgdWdg6-tOFpbMtXO8GW2PbJnoF31zrnMOoVp4_6II4YooSsz9ujK7gP2T89seDHBIAel96ARTabYCZbK0fPLhbF"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent"/>
        </div>
        
        <div className="relative z-10 max-w-4xl">
          <motion.div variants={itemVariants} className="flex items-center gap-4 mb-6">
            <div className="w-8 md:w-12 h-[2px] bg-primary"/>
            <span className="font-label text-xs tracking-[0.3em] text-primary uppercase">Sector: Advanced Manufacturing</span>
          </motion.div>
          <motion.h1 variants={itemVariants} className="font-headline text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.9] tracking-tighter uppercase mb-8">
            Specialized<br/>Solutions
          </motion.h1>
          <motion.p variants={itemVariants} className="font-body text-lg md:text-xl text-on-surface-variant max-w-2xl leading-relaxed">
            Custom-engineered tooling and advanced material science for high-stakes environments. From micron-accurate fixtures to flame-retardant masterbatches.
          </motion.p>
        </div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1 }}
          className="absolute bottom-12 right-12 glass-overlay p-6 border border-outline-variant/30 hidden lg:block perspective-1000"
        >
          <div className="preserve-3d transition-transform hover:rotate-Y-12">
            <div className="flex justify-between items-start mb-12">
              <span className="material-symbols-outlined text-primary animate-pulse">filter_center_focus</span>
              <span className="font-label text-[10px] text-outline uppercase tracking-widest">System_ID: NT-882-SPEC</span>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between gap-12 border-b border-outline-variant/20 pb-1">
                <span className="font-label text-[10px] text-outline uppercase">Coordinate_X</span>
                <span className="font-label text-[10px] text-on-surface">40.7128° N</span>
              </div>
              <div className="flex justify-between gap-12 border-b border-outline-variant/20 pb-1">
                <span className="font-label text-[10px] text-outline uppercase">Coordinate_Y</span>
                <span className="font-label text-[10px] text-on-surface">74.0060° W</span>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      <section className="px-12 py-32 bg-surface-container-low technical-grid relative overflow-hidden">
        <div className="mb-20 relative z-10">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="font-headline text-4xl font-bold uppercase tracking-tighter mb-4"
          >
            Precision Tooling & Fixturing
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            viewport={{ once: true }}
            className="h-1 bg-tertiary"
          />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-8 group relative bg-surface-container-highest overflow-hidden border border-outline-variant/10 perspective-1000"
          >
            <div className="p-12 relative z-10 flex flex-col h-full bg-gradient-to-r from-surface-container-highest via-transparent to-transparent">
              <span className="font-label text-xs text-primary mb-4 tracking-widest uppercase">Precision Assembly</span>
              <h3 className="font-headline text-5xl font-bold uppercase tracking-tighter mb-6">Custom Jigs & Fixtures</h3>
              <p className="text-on-surface-variant max-w-md mb-auto leading-relaxed">
                Engineered for zero-fail assembly lines. Our jigs maintain tolerances within +/- 0.005mm, utilizing aerospace-grade alloys and integrated sensory feedback.
              </p>
              <div className="mt-12 flex gap-8">
                <div>
                  <span className="block font-headline text-3xl font-bold text-white">0.005mm</span>
                  <span className="font-label text-[10px] text-outline uppercase tracking-widest">Tolerance Level</span>
                </div>
                <div>
                  <span className="block font-headline text-3xl font-bold text-white">Grade 5</span>
                  <span className="font-label text-[10px] text-outline uppercase tracking-widest">Titanium Substrate</span>
                </div>
              </div>
            </div>
            <motion.img 
              whileHover={{ scale: 1.05 }}
              className="absolute inset-0 w-full h-full object-cover opacity-20 transition-transform duration-700" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCNEBnbuTpOa5_W-RamsT2PAm7BUFNzW34VlrqgZfjXf-IpgZZ1F1H1sJvFKcH0VakXMg9BLE4B-CQC6vfs4QcX1nIm-wleWV1cvNUizjggBSKCgslT2isoh6rNChF1yermxXPZF-1QIBfKIdmZHDLQaU5NPiLNPIjMv3aojhWfgNhmP_dQd0PFVygxsX6y374I0N59MWqd9qbUyq7-QUX3cMmEE1eM8DeEtONQttrhuB-MAlVVz5LGGT-yc5wWBKkgs0iaP_WTFmUT"
            />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:col-span-4 bg-surface-container-high p-8 flex flex-col justify-between border border-outline-variant/10 hover:border-primary transition-colors group"
          >
            <div>
              <span className="material-symbols-outlined text-tertiary text-4xl mb-6 group-hover:rotate-12 transition-transform">straighten</span>
              <h3 className="font-headline text-3xl font-bold uppercase tracking-tighter mb-4">Verification Gauges</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed">
                Pass/Fail go-no-go gauges calibrated to ISO 17025 standards. Hardened steel construction for high-volume inspection.
              </p>
            </div>
            <div className="pt-8 border-t border-outline-variant/30 flex justify-between items-center bg-transparent group-hover:bg-primary/5 transition-colors -mx-8 px-8 -mb-8 pb-8">
              <span className="font-label text-[10px] text-outline uppercase tracking-widest">Calibration: Annual</span>
              <span className="material-symbols-outlined text-primary group-hover:translate-x-2 transition-transform">arrow_forward</span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-32 px-12 bg-surface relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full blueprint-grid opacity-5 pointer-events-none" />
        <div className="flex flex-col md:flex-row gap-20 items-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-full md:w-1/2"
          >
            <h2 className="font-headline text-6xl font-bold uppercase tracking-tighter leading-tight mb-8">Engineering for<br/><span className="text-primary italic">A Neutral Future</span></h2>
            <p className="text-on-surface-variant text-lg leading-relaxed mb-10 font-light">
              Nexatech is committed to circular engineering. 40% of our specialized polymer solutions now utilize post-industrial recycled content without compromising structural integrity or precision.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="bg-surface-container-low p-8 border border-outline-variant/10">
                <span className="font-headline text-4xl font-bold text-primary block">40%</span>
                <span className="block font-label text-[10px] text-outline uppercase mt-2 tracking-widest">Recycled Content</span>
              </div>
              <div className="bg-surface-container-low p-8 border border-outline-variant/10">
                <span className="font-headline text-4xl font-bold text-primary block">-28%</span>
                <span className="block font-label text-[10px] text-outline uppercase mt-2 tracking-widest">Carbon Footprint</span>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            whileHover={{ y: -10 }}
            className="w-full md:w-1/2 aspect-square bg-surface-container-highest relative p-12 overflow-hidden border border-outline-variant/10 perspective-1000"
          >
            <img className="absolute inset-0 w-full h-full object-cover opacity-60" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC9l4YXJqguYcOTIGUZ46os4ynhaTpCIINPElAuTU0efpGxfJriUh8cbyWhi6HS3F113J2sAuYclBn7qdBrTdZffQxi5aReKfhx8Im2-TeNBeTF7idI3qdzVaYHSHFGO7XmAacFWiPBqpNxCsuU9AhTrc2Fh00aHk78Rd0NqJmKhclfsS5KlZl8qecGK-vqqJFe9_ya0Du0-9qmCOdciXwDLkH5PXnymGUzkuCRqRBRvyc5Txus1sma8cIc_aLXIOhC85dP8pYhdQ7Q"/>
            <div className="relative h-full flex flex-col justify-between border border-primary/20 p-8 glass-overlay preserve-3d">
              <div className="flex justify-between items-start">
                <span className="material-symbols-outlined text-primary text-5xl">eco</span>
                <span className="font-label text-xs text-primary uppercase tracking-widest">Eco-Spec 2.0</span>
              </div>
              <div className="space-y-4">
                <h4 className="font-headline text-2xl font-bold uppercase tracking-widest">Sustainable Substrate</h4>
                <div className="h-px bg-primary/20 w-12" />
                <p className="text-[10px] text-on-surface-variant uppercase tracking-widest leading-relaxed">
                  Validation: ISO 14001:2015<br/>
                  Material: Recycled PA66 + Glass Fiber<br/>
                  Status: Operational Ready
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 md:py-32 px-6 md:px-12 bg-surface-container-low border-t border-outline-variant/10 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-16 gap-6">
            <div>
              <h2 className="font-headline text-3xl md:text-4xl font-bold uppercase tracking-tighter mb-2">Technical Repository</h2>
              <p className="font-label text-xs text-outline uppercase tracking-widest">CAD Models, Whitepapers & Specifications</p>
            </div>
            <button className="font-label text-[10px] text-primary uppercase tracking-[0.3em] border-b border-primary pb-1 hover:text-white hover:border-white transition-all">
              View All Documentation
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 border border-outline-variant/10">
            {[
              { t: 'EV Battery Flame Retardant Whitepaper', d: 'Detailed analysis of thermal runaway suppression in high-density lithium cells.', s: '4.2 MB', f: 'PDF', i: 'description' },
              { t: 'Standard Jig Assembly CAD (STEP)', d: 'Universal fixture base models for modular production line integration.', s: '12.8 MB', f: 'STEP', i: 'deployed_code' },
              { t: 'Material Compatibility Matrix', d: 'Full chemical resistance data for custom masterbatch formulations.', s: '1.1 MB', f: 'XLSX', i: 'analytics' }
            ].map((doc, idx) => (
              <motion.div 
                key={doc.t}
                whileHover={{ backgroundColor: 'rgba(255,255,255,0.02)' }}
                className={`bg-surface p-12 transition-colors group cursor-pointer ${idx !== 2 ? 'md:border-r' : ''} border-outline-variant/10`}
              >
                <div className="flex justify-between items-start mb-16">
                  <span className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform" >{doc.i}</span>
                  <span className="font-label text-[10px] text-outline">{doc.f} | {doc.s}</span>
                </div>
                <h4 className="font-headline text-xl font-bold uppercase tracking-tighter mb-4 group-hover:text-primary transition-colors min-h-[3rem] leading-tight">{doc.t}</h4>
                <p className="text-on-surface-variant text-xs leading-relaxed mb-12 font-light">{doc.d}</p>
                <div className="flex items-center gap-3 font-label text-[10px] text-primary uppercase tracking-widest opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all">
                  <span className="material-symbols-outlined text-sm">download</span> Download System
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <footer className="w-full border-t border-outline-variant/10 bg-background px-6 md:px-12 py-20">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12 opacity-40">
          <div className="font-headline text-2xl font-black uppercase tracking-widest">NEXATECH</div>
          <div className="font-label text-[10px] uppercase tracking-widest border border-outline-variant/30 px-4 py-2">GLOBAL SPECIFICATION UNIT // 09</div>
          <div className="flex gap-8 font-label text-[10px] uppercase tracking-widest underline underline-offset-4">
             <a href="#" className="hover:text-white transition-colors">Terminals</a>
             <a href="#" className="hover:text-white transition-colors">Compliance</a>
          </div>
        </div>
      </footer>
    </motion.div>
  );
}
