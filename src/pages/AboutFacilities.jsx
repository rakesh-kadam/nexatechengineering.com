import React from 'react';
import { motion } from 'framer-motion';

export default function AboutFacilities() {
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
      className="bg-surface text-on-surface"
    >
      <section className="relative min-h-[500px] md:h-[921px] flex items-end px-6 md:px-12 pb-16 md:pb-24 overflow-hidden bg-surface-dim py-24 md:py-0">
        <div className="scanline" />
        <div className="absolute inset-0 z-0">
          <img alt="Engineering Heritage" className="w-full h-full object-cover opacity-50 grayscale transition-transform duration-10000 hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBekvCfLEyBUb0nCDgFzRnVsulS_AtRlfRaWASiT-9geFbHLJisVeEzp3Ei9Q8_ijnlLTg-FK1Tfg7WEy3dkSrRnsrPe2wcsQb9EbI9_eVw1gCY0COBWHNwk4DbO1xqwsGI753GrfrpgC-sgIfD0ayHrD0iVr8P2RsJpOsIZR8cJoFM1SkH-dMF9MDxDJkneddggagKTk6Ya5JeOML6YvHYSdM6XsJ181urq_Bi4MdLe4D9RUj-vv05DywnAvdBjcbHZrusjYS_hXbj"/>
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent"/>
        </div>
        
        <div className="relative z-10 max-w-5xl">
          <motion.div variants={itemVariants} className="flex items-center gap-4 mb-6">
            <div className="h-[1px] w-8 md:w-12 bg-primary"/>
            <span className="text-primary font-label text-[10px] md:text-xs uppercase tracking-[0.3em]">EST. 1984 | LEGACY OF RIGOR</span>
          </motion.div>
          <motion.h1 variants={itemVariants} className="font-headline text-5xl md:text-7xl lg:text-9xl font-bold leading-[0.9] uppercase tracking-tighter mb-8">
            Defining the <br/><span className="text-primary">New Standard</span>
          </motion.h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-start">
            <motion.p variants={itemVariants} className="text-on-surface-variant text-lg md:text-xl font-light leading-relaxed">
              Four decades of uncompromising precision. Nexatech Engineering transforms complex mechanical challenges into streamlined manufacturing realities through high-precision machining and automated assembly.
            </motion.p>
            <motion.div 
              variants={itemVariants}
              whileHover={{ x: 10 }}
              className="technical-overlay p-6 border-l-2 border-primary transition-transform cursor-default"
            >
              <p className="text-[10px] text-primary mb-2 uppercase tracking-widest font-label">Global Operations Metric</p>
              <div className="flex justify-between items-end">
                <span className="font-headline text-4xl md:text-5xl font-bold">120K</span>
                <span className="text-[10px] text-slate-500 uppercase tracking-widest pb-2 text-right">Sq. Ft. Dedicated <br/>Precision Surface</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="bg-surface-container-low py-32 px-12 relative overflow-hidden">
        <div className="blueprint-grid absolute inset-0 opacity-5 pointer-events-none" />
        <div className="mb-20 flex flex-col md:flex-row justify-between items-end gap-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <h2 className="font-headline text-5xl font-bold uppercase tracking-tight mb-4 text-on-surface">Digital Twin <br/>Manufacturing</h2>
            <p className="text-on-surface-variant italic">Every component is simulated, tracked, and verified to the micron.</p>
          </motion.div>
          <div className="text-right">
            <span className="text-xs text-outline tracking-[0.5em] uppercase font-label">Phase 01: Core Facilities</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 relative z-10">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="md:col-span-8 group relative overflow-hidden h-[500px] border border-outline-variant/10 perspective-1000"
          >
            <img alt="Main Production Floor" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBlsd3ooI-NA2TdNf22tFUKvdf7w9U5_PJyE8TJSjsSzmVeyASNOtlbVrxzLqeOdXKjo27Jp_O42xWOjO6H-WcRoy3FKbhlmSni0QetPir3tn8C83gJGz2ZL8erENIp0zNXTfEvnFJblKmWJCQbsCWPMxklYY-BVk8rAlyBPXvROPIobx-Tic6lCVn14cYuosWOC83n0fQCRTn02i1nbvMLSMlvG3EU2i35olPU2NZW5-h__GrGT-uDBO53Y87rc6ceynEqqt5q_bbS"/>
            <div className="absolute top-6 left-6 glass-overlay p-4 flex flex-col gap-1 border border-primary/20">
              <span className="material-symbols-outlined text-primary text-sm animate-spin-slow">settings_input_component</span>
              <span className="text-[10px] uppercase text-primary font-bold">Floor_Main_04</span>
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-12 bg-gradient-to-t from-surface to-transparent translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
              <h3 className="font-headline text-3xl font-bold uppercase mb-2">Automated CNC Suite</h3>
              <p className="text-sm text-on-surface-variant max-w-md font-light leading-relaxed">24/7 dark-factory capabilities utilizing multi-axis synchronized robotics for complex geometries.</p>
            </div>
          </motion.div>

          <div className="md:col-span-4 grid grid-rows-2 gap-6">
            {[
              { t: 'Metrology Lab', desc: '±0.0001mm Tolerance', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA9-UPs5uJlyU0IjwNqk9bbwA-ErNQt_oUFjt_84ACtlTFatxLrRoFNevSAbSuRkqHcSS3_RwrfGLUh3fu-tnkLfB-B5VM_NvX9gMJ8eaUS6hHOm9TTZcAnvFfEPiVb7xelXvGVPi1mPqMW2z9M0GFqZneGxk92TOtiSfOfdFS7HmDOdIKwcBlsFNXdfY-BNnV48z9nf_L_j1fFkD5YocPZMRmUYYap8FLlpYE-osa2Nm-lD6a-uop_umNhGWWtR2xA534-ni9sfe9I', color: 'primary' },
              { t: 'Class 1000 Cleanroom', desc: 'ISO 6 Standard', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDSJgsbP0os-oKvO8y0caxSyhxs7_gXjwcqlPqx84IakwqizwqyayOAALYh2x63tyuCaDRjI9pWSpywdgzeBKMRikvhLS67vv6u75yAArFPv4mZGbwpC_sZBK7_5dg0u0ii17KiZxN31-wDt_LRkj4szHrkFuKGx1HlWdsM8ncLaWZFp0CoN9SxEjbgq_agCq3T0w3x59dEH4UEb8H7D0FmZd48wkWWkQrf4YRnMCXyIvfc1u4XN6Bll1A48BoWtzCrOsBdP25q6zcF', color: 'tertiary' }
            ].map((facility, idx) => (
              <motion.div 
                key={facility.t}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + idx * 0.1 }}
                viewport={{ once: true }}
                className="relative overflow-hidden group border border-outline-variant/10 perspective-1000"
              >
                <img alt={facility.t} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-60" src={facility.img}/>
                <div className="absolute inset-0 flex items-center justify-center bg-surface/20 group-hover:bg-transparent transition-all">
                  <div className="text-center p-6 bg-surface/40 backdrop-blur-sm border border-white/5 w-full mx-6 transition-transform group-hover:scale-105">
                    <h4 className="font-headline text-lg font-bold uppercase mb-1">{facility.t}</h4>
                    <span className={`text-[10px] text-${facility.color} font-bold uppercase tracking-[0.2em]`}>{facility.desc}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface py-32 px-12 border-t border-outline-variant/10 relative">
        <div className="flex flex-col md:flex-row gap-20">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:w-1/3"
          >
            <h2 className="font-headline text-4xl font-bold uppercase tracking-tighter mb-6">Unwavering <br/><span className="text-primary italic">Assurance</span></h2>
            <p className="text-on-surface-variant leading-relaxed mb-10 font-light">
              Our quality management system is the backbone of our operation. We don't just meet standards; we define the technical frontier for aerospace, medical, and defense sectors.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-8 bg-surface-container-high border border-outline-variant/10">
                <span className="text-4xl font-bold font-headline block mb-2 text-primary">100%</span>
                <span className="text-[10px] uppercase text-outline font-bold tracking-widest">Traceability</span>
              </div>
              <div className="p-8 bg-surface-container-high border-t-2 border-primary border-x border-b border-outline-variant/10">
                <span className="text-4xl font-bold font-headline block mb-2 text-white">ZERO</span>
                <span className="text-[10px] uppercase text-outline font-bold tracking-widest">Defect Target</span>
              </div>
            </div>
          </motion.div>
          
          <div className="md:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-px bg-outline-variant/10 border border-outline-variant/10">
            {[
              { t: 'ISO 9001:2015', desc: 'Global benchmark for quality management systems ensuring consistent high-quality output.', ref: 'QMS-9001', icon: 'verified', status: 'Valid Thru 2026', color: 'primary' },
              { t: 'AS9100D', desc: 'Aerospace-specific quality standard reflecting our commitment to the highest levels of safety and reliability.', ref: 'AS-9100', icon: 'rocket_launch', status: 'Certified Tier 1', color: 'tertiary' },
              { t: 'IATF 16949', desc: 'Automotive quality management standard for the development of high-performance components.', ref: 'IATF-16949', icon: 'precision_manufacturing', status: 'Global Compliant', color: 'primary' },
              { t: 'ITAR Registered', desc: 'Full compliance with International Traffic in Arms Regulations for defense-related manufacturing.', ref: 'ITAR', icon: 'shield', status: 'Security Clearances', color: 'tertiary' }
            ].map((cert, idx) => (
              <motion.div 
                key={cert.t} 
                initial={{ opacity: 0 }} 
                whileInView={{ opacity: 1 }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ backgroundColor: 'rgba(255,255,255,0.02)' }}
                className="bg-surface p-10 flex flex-col justify-between group transition-colors"
              >
                <div>
                  <div className="flex justify-between items-start mb-12">
                    <span className={`material-symbols-outlined text-${cert.color} text-4xl group-hover:scale-110 transition-transform`} data-icon={cert.icon}>{cert.icon}</span>
                    <span className="text-[10px] font-bold text-outline opacity-50">REF: {cert.ref}</span>
                  </div>
                  <h3 className="font-headline text-2xl font-bold uppercase mb-4 leading-tight">{cert.t}</h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed font-light">{cert.desc}</p>
                </div>
                <div className="mt-8 pt-6 border-t border-outline-variant/30 flex justify-between items-center">
                  <span className={`text-[10px] uppercase tracking-widest text-${cert.color} font-bold`}>{cert.status}</span>
                  <span className="material-symbols-outlined text-sm group-hover:translate-x-2 transition-transform">arrow_forward</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 px-12 bg-surface-container-low overflow-hidden relative">
        <div className="absolute bottom-0 right-0 opacity-5 pointer-events-none select-none translate-y-1/2">
          <span className="text-[400px] font-headline font-black leading-none tracking-tighter text-outline/20">TECH</span>
        </div>
        <div className="relative z-10">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-headline text-6xl md:text-8xl font-bold uppercase tracking-tighter mb-24 text-surface-bright"
          >
            The Machine <br/>Portfolio
          </motion.h2>
          
          <div className="space-y-0">
            {[
              { id: '01', t: '5-AXIS SIMULTANEOUS MILLING', v: 'Tolerances to ± 3μm' },
              { id: '02', t: 'EDM WIRE & SINKER PRECISION', v: 'Surface Finish < 0.1 Ra' },
              { id: '03', t: 'ROBOTIC LASER WELDING', v: 'Automated inspection' }
            ].map((item, idx) => (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="grid grid-cols-1 md:grid-cols-4 items-center group py-12 border-t border-outline-variant/10 cursor-default"
              >
                <span className="text-xs text-primary uppercase font-bold tracking-widest font-label">CAPABILITY_{item.id}</span>
                <span className="font-headline text-3xl md:text-4xl font-bold uppercase md:col-span-2 group-hover:text-primary group-hover:translate-x-4 transition-all duration-500">{item.t}</span>
                <div className="text-right">
                  <span className="text-xs text-outline uppercase tracking-widest font-label font-bold">{item.v}</span>
                </div>
              </motion.div>
            ))}
            <div className="h-px bg-outline-variant/10 w-full" />
          </div>
        </div>
      </section>

      <footer className="w-full border-t border-outline-variant/10 bg-background px-6 md:px-12 py-20">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12 opacity-40">
          <div className="font-headline text-2xl font-black uppercase tracking-widest">NEXATECH</div>
          <div className="font-label text-[10px] uppercase tracking-widest">PRECISION ASSURANCE // UNIT 04</div>
          <div className="flex gap-8 font-label text-[10px] uppercase tracking-widest">
             <a href="#" className="hover:text-white transition-colors">Compliance</a>
             <a href="#" className="hover:text-white transition-colors">Privacy</a>
             <a href="#" className="hover:text-white transition-colors">Archive</a>
          </div>
        </div>
      </footer>
    </motion.div>
  );
}
