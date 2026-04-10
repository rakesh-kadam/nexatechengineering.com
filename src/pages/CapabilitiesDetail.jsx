import React from 'react';
import { motion } from 'framer-motion';

export default function CapabilitiesDetail() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="flex flex-col lg:flex-row min-h-screen bg-surface"
    >
      <aside className="w-80 bg-surface-container-low hidden lg:block border-r border-outline-variant/10 fixed h-full z-20">
        <div className="p-8 space-y-12">
          <div className="space-y-4">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="font-label text-[10px] tracking-[0.2em] text-outline uppercase block"
            >
              Operational Divisions
            </motion.span>
            <div className="space-y-2">
               {['Metallurgy', 'Precision CNC', 'Material Science', 'Assembly Units'].map((division, idx) => (
                  <motion.div 
                    key={division}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + idx * 0.1 }}
                    className={`p-3 text-[11px] font-label uppercase tracking-widest cursor-pointer transition-all ${idx === 0 ? 'text-primary border-l-2 border-primary bg-primary/5' : 'text-on-surface-variant hover:text-white'}`}
                  >
                    {division}
                  </motion.div>
               ))}
            </div>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8 }}
            className="p-6 bg-surface-container-lowest border-l-2 border-primary relative overflow-hidden group"
          >
            <div className="absolute inset-0 blueprint-grid opacity-5" />
            <span className="font-label text-[10px] tracking-widest text-primary block mb-2 uppercase relative z-10">System Status</span>
            <div className="flex items-center gap-2 relative z-10">
              <div className="w-1.5 h-1.5 bg-primary animate-pulse"/>
              <span className="font-label text-[11px] text-on-surface uppercase font-bold">All Facilities Active</span>
            </div>
            <div className="mt-4 space-y-1 relative z-10">
              <div className="flex justify-between font-label text-[9px] text-outline uppercase">
                <span>Efficiency</span>
                <span>98.4%</span>
              </div>
              <div className="w-full bg-surface-variant h-0.5 overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: "98.4%" }}
                  transition={{ duration: 1.5, delay: 1 }}
                  className="bg-primary h-full"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </aside>

      <section className="flex-1 lg:ml-80 relative">
        <div className="relative min-h-[500px] md:h-[614px] overflow-hidden perspective-1000">
          <div className="scanline" />
          <motion.div
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 10, ease: "linear" }}
            className="absolute inset-0"
          >
            <img alt="Precision Casting" className="w-full h-full object-cover grayscale opacity-40 mix-blend-luminosity" data-alt="Macro shot of high-precision liquid aluminum being poured into a complex mold, dramatic industrial lighting with golden sparks and cool blue shadows" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAj9JfoAJjyBuHax4GpGk2psyECZ2xTsFkImyt0KyIcw1kHN49Si0-c_atbR6JLX3rRjed_i4G5feOdQ8F05BXp_UheJirNQoDPMEq9l9NTPzLXtELz18JbXfEr-EJLBgg3A27bEsjwj_msrzClCavwbNU-JtIKwZ_rVw5ktY_sCdhDcCwwKF1Dgf4361D2aDGTHWZ6pFG4WnRcvey3kuMsln9F6cCWlD2g_3VtJeLp-DLllsB9rO9-FFusKzEYUWvB4sZywfPRH04h"/>
          </motion.div>
          
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent"/>
          
          <div className="absolute bottom-6 md:bottom-12 left-6 md:left-12 right-6 md:right-12 flex flex-col md:flex-row md:items-end justify-between gap-8 z-10 preserve-3d">
            <motion.div variants={itemVariants} className="max-w-2xl">
              <span className="font-label text-xs md:text-sm tracking-[0.4em] text-primary uppercase mb-4 block">Division 01 // Metallurgy</span>
              <h1 className="font-headline text-4xl md:text-8xl font-black uppercase tracking-tighter leading-[0.85] mb-6">Aluminium<br/>Castings</h1>
              <p className="font-body text-sm md:text-base text-on-surface-variant max-w-lg leading-relaxed">
                Pioneering high-pressure and gravity die casting solutions with micron-level tolerances for aerospace and automotive prime contractors.
              </p>
            </motion.div>
            
            <motion.div 
              variants={itemVariants} 
              whileHover={{ rotateY: -10, rotateX: 5 }}
              className="technical-overlay p-4 md:p-6 border border-outline-variant/20 flex flex-col gap-4 relative preserve-3d transition-transform"
            >
              <div className="font-label text-[9px] md:text-[10px] text-outline uppercase tracking-widest">Active Tolerance</div>
              <div className="font-headline text-xl md:text-2xl text-on-surface font-bold">± 0.001 MM</div>
              <div className="h-px bg-outline-variant/30 w-full"/>
              <div className="font-label text-[9px] md:text-[10px] text-outline uppercase tracking-widest">Global Capacity</div>
              <div className="font-headline text-xl md:text-2xl text-on-surface font-bold">450K UNITS/PA</div>
            </motion.div>
          </div>
        </div>

        <div className="p-12 space-y-24">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="md:col-span-8 bg-surface-container-low p-10 flex flex-col justify-between group hover:bg-surface-container transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                <span className="material-symbols-outlined text-8xl" data-icon="precision_manufacturing">precision_manufacturing</span>
              </div>
              <div className="relative z-10">
                <span className="material-symbols-outlined text-primary mb-6 text-4xl group-hover:rotate-45 transition-transform duration-500" data-weight="fill">settings_suggest</span>
                <h3 className="font-headline text-3xl font-bold uppercase mb-4">Precision CNC Finishing</h3>
                <p className="text-on-surface-variant leading-relaxed mb-8">Integrated 5-axis machining centers ensure every casting meets exact architectural requirements post-moulding.</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-4 border-t border-outline-variant/20 pt-8 relative z-10">
                {[{l: 'Axis Velocity', v: '120 M/MIN'}, {l: 'Tool Slots', v: '48+ CAR'}, {l: 'Spindle RPM', v: '18,000'}].map(s => (
                   <div key={s.l}>
                      <span className="block font-label text-[9px] md:text-[10px] text-outline uppercase">{s.l}</span>
                      <span className="font-headline text-lg md:text-xl font-bold">{s.v}</span>
                   </div>
                ))}
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="md:col-span-4 bg-surface-container-highest p-10 flex flex-col justify-center border-l-4 border-primary relative overflow-hidden"
            >
              <div className="scanline opacity-10" />
              <span className="font-label text-[10px] text-primary uppercase tracking-widest mb-4">High Alert Tolerance</span>
              <h3 className="font-headline text-2xl font-bold uppercase mb-4">Thermal Stability Control</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed mb-8">Active cooling systems maintain substrate integrity within 0.05% variance during high-velocity pours.</p>
              <div className="space-y-2">
                <div className="flex justify-between font-label text-[10px] text-outline uppercase">
                  <span>Temperature Matrix</span>
                  <span>660°C NOMINAL</span>
                </div>
                <div className="w-full bg-surface-variant h-1 overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: "85%" }}
                    transition={{ duration: 1.5 }}
                    viewport={{ once: true }}
                    className="bg-primary h-full"
                  />
                </div>
              </div>
            </motion.div>
          </div>

          <div className="space-y-12">
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="flex items-center justify-between border-b border-outline-variant/20 pb-4"
            >
              <h2 className="font-headline text-4xl font-black uppercase tracking-tighter">Process Visualization</h2>
              <div className="flex gap-4">
                <button className="w-12 h-12 border border-outline-variant/30 flex items-center justify-center hover:bg-primary hover:text-on-primary transition-all group">
                  <span className="material-symbols-outlined group-hover:-translate-x-1 transition-transform">arrow_back</span>
                </button>
                <button className="w-12 h-12 border border-outline-variant/30 flex items-center justify-center hover:bg-primary hover:text-on-primary transition-all group">
                  <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
                </button>
              </div>
            </motion.div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { s: '01', t: 'Automated Pouring', i: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCfwA8hskt978QQqHulN3PPvxbeC7-jYwG_u47ZDycPWb9gDFifw8MSiB6O787MFcIC7BHhJUN_ivI7RD3V8rXCid-GxnxE327lQZ2snjSHN1sq_QGvsPMCkeMuskZQDoq4hD1eYoXbGyDZAGZ1eSfly5GpB2Quq02yMyWQaAsNxUHfnS1hoKRP1IUDnAzTXy_SMh7sFCiaWSKUqPaSO46YIIoHewDz5GOSBQNXe3B6n7_nyLkTrkz5uC6wLsU_D-p0wsDCer6lI9SI' },
                { s: '02', t: 'Structural Testing', i: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBxjXikK1YnrGc_h3E3XyjHRciCaq6MsaaPVgudmgW5qDcwsyAlXYi1nAL5XIhQ07EFlVIWGIjqIwyYi841il_d2ZebTOqlA1XtPr0VFDtuUpVU3VktEb8vH06f_-W_0Pz7HD03IRbsi-7J6xW4XH0shr9Q_ZP5Lkm4ZCg6iQKse5s4y3puzB2bCV6egDr8ulVtPYWW1UeEhHEKNYkD6nQaSi5jKIXrIHR4gIqh_JLM7aQXrrPO5R4e1VdfT_uJrWfTEFVpXqjzBZCJ' },
                { s: '03', t: 'Laser Serialization', i: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDsTV9Yg2YcYqqoFFXxHpsqAqdJaJJzkxqxeTS_a8vx5ARJiHsBiuyutIFOpfDxR7SUuPhjsrSl-QYtIKC6bG7h1kQ9Z2W6DGLw0Iix1nm2VQNc2OkiazQLSgLkPklatnZwloRIR9EynQcuj6MTgY4LQ0O8mOpjpzWQFeunA3gZnso8iisakopr33k4nYvEVwKA5L1dRcAgYZOw8vWNf_ZK34JU1lZJy-aF2nE21Y2g8C_bLTW9PU9vOYqd9E2fKwc91bR_FB5FjDPM' }
              ].map((step, idx) => (
                <motion.div 
                  key={step.s}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="relative group aspect-square overflow-hidden bg-surface-container-high border border-outline-variant/10 perspective-1000"
                >
                  <img alt={step.t} className="w-full h-full object-cover grayscale opacity-60 group-hover:opacity-100 group-hover:scale-110 group-hover:mix-blend-normal transition-all duration-700" src={step.i} />
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-40 transition-opacity" />
                  <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-surface to-transparent translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <span className="font-label text-xs text-primary uppercase block mb-1">Step {step.s}</span>
                    <p className="font-headline text-xl uppercase font-bold text-white">{step.t}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-surface-container-highest p-16 border-l-8 border-primary relative overflow-hidden group"
          >
            <div className="absolute right-0 top-0 opacity-5 group-hover:opacity-10 pointer-events-none transition-opacity duration-1000">
              <span className="material-symbols-outlined text-[20rem] group-hover:scale-110 transition-transform duration-1000">architecture</span>
            </div>
            <div className="relative z-10 max-w-2xl">
              <h2 className="font-headline text-5xl font-black uppercase tracking-tighter mb-6 leading-[0.9]">Engineered for your exact specifications.</h2>
              <p className="text-on-surface-variant text-lg mb-10 leading-relaxed font-light">Download our full division technical catalog or speak with a lead engineer regarding your assembly requirements.</p>
              <div className="flex flex-wrap gap-4">
                <button className="bg-primary text-on-primary px-10 py-5 font-headline uppercase font-black tracking-widest hover:bg-white hover:text-primary transition-all duration-300 glow-blue">
                  Consult Engineer
                </button>
                <button className="border border-outline px-10 py-5 font-headline uppercase font-black tracking-widest text-on-surface hover:bg-surface-variant transition-all duration-300">
                  Technical Specs (PDF)
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        <footer className="w-full border-t border-outline-variant/10 bg-background px-6 md:px-12 py-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 opacity-60">
            <div className="space-y-6">
              <div className="text-2xl font-black text-white font-headline tracking-widest uppercase">NEXATECH</div>
              <p className="font-label text-[10px] tracking-[0.3em] uppercase text-outline">© 1984–2024 NEXATECH ENGINEERING. GLOBAL RIGHTS SECURED.</p>
            </div>
            <div className="flex flex-col space-y-4 font-label text-[10px] tracking-widest uppercase text-outline">
              <a href="#" className="hover:text-primary transition-colors">ISO 9001 Certified</a>
              <a href="#" className="hover:text-primary transition-colors">AS9100D Compliance</a>
              <a href="#" className="hover:text-primary transition-colors">Global Operations</a>
            </div>
            <div className="flex flex-col space-y-4 font-label text-[10px] tracking-widest uppercase text-outline">
              <a href="#" className="hover:text-primary transition-colors">Privacy Protocol</a>
              <a href="#" className="hover:text-primary transition-colors">Technical Repository</a>
              <a href="#" className="hover:text-primary transition-colors">Terminal Access</a>
            </div>
          </div>
        </footer>
      </section>
    </motion.div>
  );
}
