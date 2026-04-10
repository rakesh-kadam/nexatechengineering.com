import React from 'react';
import { motion } from 'framer-motion';

export default function NexatechHomeScreen() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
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
      className="overflow-x-hidden"
    >
      
      <section className="relative min-h-screen md:h-[921px] overflow-hidden flex items-center px-6 md:px-12 blueprint-grid perspective-1000">
        <div className="scanline" />
        <motion.div 
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.4 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="absolute inset-0 z-0"
        >
          <img className="w-full h-full object-cover mix-blend-luminosity" data-alt="Macro close-up of high-precision CNC machining head with cooling fluid spray and metallic debris in a dark industrial setting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_Y11Yh08eJxI9GHqsL4vb9yYqkkyblLvKqCMAAMtMQEo0i7FggiWxQLqpUsPwXf2WkWfChuR0vU-JMS77yROm4UQc6ZkAMoMqIfK3H6l9Syt3VHu09nwEL8oKm4Tbj3J6T9ZCQqyv3ca-LapZwSwASugXc26PdJ0JXuzBPPriyCOCNngwHjsUYBEIVITCWu3t3dGpFv8Ivb-EAPKslhXtqHU95vu1_ZJ1b8fIMbQ-5NfhdCZNqQdMIspix5K8P6qoF62bdGwqZd--"/>
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent"/>
        </motion.div>

        <motion.div 
          className="relative z-10 max-w-5xl preserve-3d"
          style={{ transform: "translateZ(50px)" }}
        >
          <motion.div 
            variants={itemVariants}
            className="inline-flex items-center gap-4 mb-6"
          >
            <span className="w-8 md:w-12 h-[1px] bg-primary shadow-[0_0_10px_rgba(163,201,255,0.5)]"/>
            <span className="font-label text-[10px] md:text-xs tracking-[0.3em] text-primary uppercase">Precision Engineering Standard v4.2</span>
          </motion.div>
          
          <motion.h1 
            variants={itemVariants}
            className="font-headline text-5xl md:text-7xl lg:text-9xl font-bold uppercase tracking-tighter leading-[0.8] mb-8 text-white"
          >
            Precision-as-a-Service
          </motion.h1>
          
          <motion.p 
            variants={itemVariants}
            className="font-body text-lg md:text-xl text-on-surface-variant max-w-2xl mb-12 leading-relaxed"
          >
            Advanced manufacturing for high-stakes industries. Delivering micron-level tolerances across specialized components for automotive, aerospace, and energy sectors.
          </motion.p>
          
          <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
            <button className="bg-primary text-on-primary px-10 py-4 font-headline font-bold uppercase tracking-widest hover:bg-white hover:text-primary transition-all duration-300 glow-blue">
              Technical Specs
            </button>
            <button className="border border-outline-variant text-white px-10 py-4 font-headline font-bold uppercase tracking-widest hover:bg-surface-variant transition-all duration-300">
              View Portfolio
            </button>
          </motion.div>
        </motion.div>

        {/* Floating Technical HUD */}
        <motion.div 
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-12 right-12 hidden lg:block bg-surface-variant/40 backdrop-blur-xl border border-outline-variant/30 p-6 w-80 preserve-3d"
          style={{ transform: "rotateX(10deg) rotateY(-10deg)" }}
        >
          <div className="flex justify-between items-start mb-4">
            <span className="material-symbols-outlined text-primary" data-icon="settings_input_component">settings_input_component</span>
            <span className="font-label text-[10px] text-primary">REF: NX-9011</span>
          </div>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between font-label text-[10px] text-on-surface-variant mb-1 uppercase">Tolerance Level</div>
              <div className="h-1 bg-surface-container-low w-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: "98%" }}
                  transition={{ duration: 1.5, delay: 1 }}
                  className="h-full bg-primary"
                />
              </div>
              <div className="text-right font-label text-[10px] mt-1 text-primary">+/- 0.001mm</div>
            </div>
            <div className="text-[12px] font-body leading-tight text-on-surface-variant opacity-70">
              SYSTEM STATUS: OPTIMIZED<br/>
              LATENCY: 1.2ms<br/>
              OUTPUT: ISO 9001 COMPLIANT
            </div>
          </div>
        </motion.div>
      </section>

      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="bg-surface-container-lowest py-16 border-y border-outline-variant/10"
      >
        <div className="px-6 md:px-12 flex flex-wrap justify-center md:justify-between items-center gap-8 md:gap-12 opacity-40 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-700 text-center md:text-left">
          {['BMW GROUP', 'TESLA ENERGY', 'AIRBUS DEFENSE', 'SIEMENS', 'BOEING AEROSPACE'].map((client) => (
            <span key={client} className="font-headline text-base md:text-lg font-black tracking-widest text-on-surface-variant">
              {client}
            </span>
          ))}
        </div>
      </motion.section>

      <section className="px-6 md:px-12 py-32 bg-surface">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8"
        >
          <div className="max-w-2xl">
            <h2 className="font-headline text-5xl md:text-6xl font-bold uppercase tracking-tighter mb-6">Core Capabilities</h2>
            <p className="text-on-surface-variant font-body text-lg">Integrated manufacturing solutions spanning from rapid prototyping to mass-scale assembly. Our facility houses 500+ specialized machines operating on a 24/7 autonomous cycle.</p>
          </div>
          <div className="font-label text-sm text-primary tracking-widest border-b border-primary/30 pb-2">
            01 / 07 SPECIALIZATIONS
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-8 h-auto md:h-[1200px]">
          {/* Card Component could be abstracted, but keeping it inline for impact */}
          <motion.div 
            whileHover={{ scale: 1.02, rotateX: 2, rotateY: -2 }}
            className="md:col-span-2 md:row-span-1 bg-surface-container-low border border-outline-variant/15 p-8 flex flex-col justify-between hover:bg-surface-container-high transition-all duration-300 group perspective-1000"
          >
            <div className="flex justify-between items-start">
              <h3 className="font-headline text-3xl font-bold uppercase">Aluminum Castings</h3>
              <span className="material-symbols-outlined text-primary group-hover:rotate-45 transition-transform duration-500" data-icon="precision_manufacturing">precision_manufacturing</span>
            </div>
            <div className="relative overflow-hidden my-6">
              <img className="w-full h-64 object-cover opacity-80 group-hover:scale-110 group-hover:opacity-100 transition-all duration-700" data-alt="High-detail shot of molten aluminum being poured into a precision mold with sparks and intense orange heat" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC4pZcF9NiDxiqjPGO0P-67-0o0laoy0U6oXWHEmL5Gh7ax_zTDHMOPO27okM_55zrB2ZQLrEFpDV7P91PQa2I-uHPlJIODfqU13xJjzH6RdTSq0b_5sClwPOSGNOt2njIEK-ohWLR5LehjcpoLhVEZTVGdbMm181zau9-Hy9wbakFNEEGTbvXEnOlFRvrSvSxBjM7aab_ztvXXtOo6qjCixBgo6eYE7qs3mndd5v3L5ZpPbe4oUxogqZwHjU_MKQX3w8w0NZIQuyB3"/>
              <div className="absolute inset-0 bg-gradient-to-t from-surface-container-low to-transparent opacity-60" />
            </div>
            <div className="font-label text-[10px] text-on-surface-variant tracking-widest uppercase">High-pressure die casting / sand casting</div>
          </motion.div>

          <motion.div 
            whileHover={{ scale: 1.02, rotateX: -2, rotateY: 2 }}
            className="md:col-span-1 md:row-span-1 bg-surface-container-low border border-outline-variant/15 p-8 flex flex-col justify-between hover:bg-surface-container-high transition-all duration-300 group"
          >
            <div>
              <span className="material-symbols-outlined text-primary mb-6" data-icon="layers">layers</span>
              <h3 className="font-headline text-2xl font-bold uppercase mb-4">Plastic Moulding</h3>
              <p className="text-sm text-on-surface-variant mb-6 leading-relaxed">Precision injection for automotive polymers.</p>
            </div>
            <div className="font-label text-[10px] text-tertiary tracking-widest">UP TO 2000T CLAMPING FORCE</div>
          </motion.div>

          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="md:col-span-1 md:row-span-2 bg-surface-container-highest border border-outline-variant/15 p-8 flex flex-col justify-between hover:bg-surface-variant transition-all duration-300 group relative overflow-hidden"
          >
            <div className="relative z-10">
              <h3 className="font-headline text-3xl font-bold uppercase mb-8 leading-tight">Sheet<br/>Metal</h3>
              <ul className="space-y-4 font-body text-sm text-on-surface-variant">
                {['CNC Laser Cutting', 'TIG/MIG Welding', 'Bending & Rolling', 'Hydraulic Pressing'].map((item) => (
                  <li key={item} className="flex items-center gap-2 group/item">
                    <span className="w-0 h-px bg-primary group-hover/item:w-4 transition-all duration-300" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="font-label text-4xl text-outline-variant/20 font-black relative z-10 uppercase">FAB-UNIT-04</div>
            <div className="absolute -right-20 -bottom-20 w-64 h-64 border border-outline-variant/20 rotate-45 group-hover:rotate-90 transition-transform duration-1000" />
          </motion.div>

          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="md:col-span-1 md:row-span-1 bg-surface-container-low border border-outline-variant/15 p-8 hover:bg-surface-container-high transition-all duration-300"
          >
            <h3 className="font-headline text-2xl font-bold uppercase mb-4">Fabricated Assemblies</h3>
            <p className="text-sm text-on-surface-variant mb-8 leading-relaxed">Full-cycle integration of complex structural units.</p>
            <div className="flex gap-2">
              <div className="w-2 h-2 bg-primary" />
              <div className="w-2 h-2 bg-primary/40" />
              <div className="w-2 h-2 bg-primary/10" />
            </div>
          </motion.div>

          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="md:col-span-2 md:row-span-1 bg-surface-container-low border border-outline-variant/15 p-8 flex flex-col md:flex-row gap-8 items-center hover:bg-surface-container-high transition-all duration-300"
          >
            <div className="flex-1">
              <h3 className="font-headline text-3xl font-bold uppercase mb-4">Automotive Components</h3>
              <p className="text-sm text-on-surface-variant mb-6 leading-relaxed">Specialized powertrain and chassis components for EV architectures.</p>
              <button className="text-primary font-label text-xs uppercase tracking-widest flex items-center gap-2 group">
                Explore Catalog <span className="material-symbols-outlined text-sm group-hover:translate-x-2 transition-transform" data-icon="arrow_forward">arrow_forward</span>
              </button>
            </div>
            <div className="w-full md:w-1/3 h-48 md:h-full bg-surface-container-highest flex items-center justify-center relative overflow-hidden">
               <span className="material-symbols-outlined text-6xl text-outline-variant/30 z-10" data-icon="directions_car">directions_car</span>
               <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent" />
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-32 px-6 md:px-12 bg-surface-container-lowest relative overflow-hidden">
        <div className="absolute top-0 right-0 w-full md:w-1/2 h-full opacity-5 md:opacity-10 pointer-events-none">
          <svg className="w-full h-full stroke-primary fill-none" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
            <path d="M 50,50 L 350,50 L 350,350 L 50,350 Z" strokeWidth="0.5"/>
            <circle cx="200" cy="200" r="150" strokeDasharray="10,10" strokeWidth="0.5"/>
            <path d="M 200,20 L 200,380 M 20,200 L 380,200" strokeWidth="0.5"/>
          </svg>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="font-headline text-5xl md:text-7xl font-bold uppercase tracking-tighter mb-16 md:mb-24"
          >
            Technical Excellence
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {[
              { label: 'Calibration', title: 'Micron-Level Accuracy', desc: 'Our CMM laboratories maintain ambient temperature control to within 0.1°C to ensure zero thermal expansion interference during inspection.' },
              { label: 'Compliance', title: 'IATF 16949 Standards', desc: 'Certified automotive quality management system ensuring continuous improvement and defect prevention across our global supply chain.' },
              { label: 'Future-Proof', title: 'EV-Ready Facility', desc: 'Optimized production lines for high-voltage battery enclosures, motor housings, and lightweight structural components for electric fleets.' }
            ].map((feature, idx) => (
              <motion.div 
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                <div className="text-primary font-label text-sm tracking-[0.4em] uppercase">{feature.label}</div>
                <h3 className="font-headline text-3xl font-bold uppercase">{feature.title}</h3>
                <p className="font-body text-on-surface-variant leading-relaxed text-lg italic">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
          <div className="mt-24 pt-24 border-t border-outline-variant/20 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {[
              { val: '99.9%', label: 'Yield Rate' },
              { val: '12k+', label: 'Annual Units' },
              { val: '0.02s', label: 'Inspection Lag' },
              { val: 'ISO', label: '14001 Certified' }
            ].map((stat) => (
              <div key={stat.label}>
                <motion.div 
                  initial={{ scale: 0.5, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  className="font-headline text-5xl font-bold text-white mb-2"
                >
                  {stat.val}
                </motion.div>
                <div className="font-label text-[10px] md:text-xs uppercase text-on-surface-variant tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <motion.section 
        whileInView={{ backgroundColor: "var(--primary)" }}
        className="py-32 px-6 md:px-12 bg-surface transition-colors duration-1000"
      >
        <div className="flex flex-col md:flex-row justify-between items-center gap-12 max-w-7xl mx-auto">
          <h2 className="font-headline text-4xl md:text-6xl font-bold uppercase tracking-tighter text-on-primary">
            Start Your Technical Build Today.
          </h2>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-on-primary text-white px-12 py-6 font-headline font-bold uppercase tracking-[0.2em] shadow-2xl"
          >
            Consult Engineering Team
          </motion.button>
        </div>
      </motion.section>
    </motion.div>
  );
}
