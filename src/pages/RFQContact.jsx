import React from 'react';
import { motion } from 'framer-motion';

export default function RFQContact() {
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
      <section className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20 md:mb-32 pt-24 md:pt-0">
        <div className="md:col-span-12 lg:col-span-7">
          <motion.p variants={itemVariants} className="font-label text-[10px] md:text-xs tracking-[0.3em] text-primary mb-6 uppercase">System Phase: Engagement</motion.p>
          <motion.h1 variants={itemVariants} className="font-headline text-5xl md:text-8xl font-bold leading-[0.9] tracking-tighter mb-8 text-on-surface">
            PRECISION <br/> PROCUREMENT.
          </motion.h1>
          <motion.p variants={itemVariants} className="font-body text-lg md:text-xl text-on-surface-variant max-w-xl leading-relaxed">
            Initiate the manufacturing protocol. Our engineers review all technical schematics within 24 hours of submission.
          </motion.p>
        </div>
        <motion.div variants={itemVariants} className="md:col-span-12 lg:col-span-5 flex flex-col justify-end">
          <div className="p-8 bg-surface-container-low border-l-4 border-primary technical-overlay">
            <p className="font-label text-[10px] text-outline mb-2 uppercase tracking-widest">Current Tolerance Standard</p>
            <p className="font-headline text-3xl md:text-4xl font-medium text-white italic">±0.001MM</p>
            <div className="mt-6 flex flex-wrap gap-4 text-[9px] md:text-[10px] font-label text-outline uppercase tracking-[0.2em] font-bold">
              <span className="border border-outline-variant/30 px-2 py-1">ISO 9001</span>
              <span className="border border-outline-variant/30 px-2 py-1">AS9100D</span>
              <span className="border border-outline-variant/30 px-2 py-1">ITAR REGISTERED</span>
            </div>
          </div>
        </motion.div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        <motion.section 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-7 bg-surface-container-low p-1 bg-gradient-to-br from-outline-variant/20 to-transparent relative overflow-hidden"
        >
          <div className="scanline opacity-10" />
          <div className="bg-surface-container-lowest p-12 relative z-10">
            <h2 className="font-headline text-3xl font-bold mb-12 flex items-center gap-4 uppercase tracking-tighter">
              <span className="w-8 h-[2px] bg-primary animate-pulse-slow"/>
              REQUEST FOR QUOTE
            </h2>
            <form className="space-y-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                <div className="flex flex-col">
                  <label className="font-label text-[10px] text-outline uppercase tracking-widest mb-3 font-bold">Project Reference</label>
                  <input className="bg-surface-container-high border-0 border-b-2 border-outline-variant focus:border-primary focus:ring-0 text-on-surface p-4 placeholder:text-outline-variant transition-all font-body" placeholder="E.G. AER-099-TX" type="text"/>
                </div>
                <div className="flex flex-col">
                  <label className="font-label text-[10px] text-outline uppercase tracking-widest mb-3 font-bold">Material Specification</label>
                  <select className="bg-surface-container-high border-0 border-b-2 border-outline-variant focus:border-primary focus:ring-0 text-on-surface p-4 transition-all font-body appearance-none">
                    <option>TITANIUM GRADE 5 (6AL-4V)</option>
                    <option>ALUMINUM 7075-T6</option>
                    <option>STAINLESS STEEL 316L</option>
                    <option>INCONEL 718</option>
                    <option>PEEK (ENGINEERING POLYMER)</option>
                  </select>
                </div>
              </div>

              <div className="relative group">
                <label className="font-label text-[10px] text-outline uppercase tracking-widest mb-4 block font-bold">CAD / PDF Documentation Upload</label>
                <div className="border-2 border-dashed border-outline-variant bg-surface-container-low p-16 text-center group-hover:border-primary transition-all cursor-pointer relative overflow-hidden">
                  <span className="material-symbols-outlined text-5xl text-outline mb-6 group-hover:text-primary transition-transform group-hover:-translate-y-2">cloud_upload</span>
                  <p className="text-sm font-label text-on-surface font-bold tracking-tight">DRAG & DROP TECHNICAL DRAWINGS</p>
                  <p className="text-[10px] text-outline mt-3 tracking-[0.2em] uppercase">.STEP, .IGES, .PDF (Max 500MB)</p>
                  <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="flex flex-col">
                  <label className="font-label text-[10px] text-outline uppercase tracking-widest mb-3 font-bold">Quantity</label>
                  <input className="bg-surface-container-high border-0 border-b-2 border-outline-variant focus:border-primary focus:ring-0 text-on-surface p-4 transition-all" type="number" defaultValue="1"/>
                </div>
                <div className="flex flex-col md:col-span-2">
                  <label className="font-label text-[10px] text-outline uppercase tracking-widest mb-3 font-bold">Surface Finish Required</label>
                  <input className="bg-surface-container-high border-0 border-b-2 border-outline-variant focus:border-primary focus:ring-0 text-on-surface p-4 transition-all" placeholder="E.G. ANODIZED TYPE II CLEAR" type="text"/>
                </div>
              </div>
              <div className="flex flex-col">
                <label className="font-label text-[10px] text-outline uppercase tracking-widest mb-3 font-bold">Technical Notes</label>
                <textarea className="bg-surface-container-high border-0 border-b-2 border-outline-variant focus:border-primary focus:ring-0 text-on-surface p-4 transition-all resize-none" placeholder="ADDITIONAL TOLERANCE DATA OR COMPLIANCE NOTES..." rows="4"/>
              </div>
              <button className="w-full bg-primary text-on-primary font-headline font-bold py-8 tracking-[0.3em] hover:bg-white hover:text-black transition-all flex justify-center items-center gap-4 active:scale-[0.98] uppercase group" type="submit">
                TRANSMIT SPECIFICATIONS
                <span className="material-symbols-outlined text-xl group-hover:translate-x-2 transition-transform">send</span>
              </button>
            </form>
          </div>
        </motion.section>

        <section className="lg:col-span-5 space-y-16">
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative bg-surface-container-low overflow-hidden border border-outline-variant/10 group h-fit"
          >
            <div className="absolute top-4 left-4 z-10 technical-overlay px-4 py-2 flex items-center gap-2 border border-primary/20">
              <div className="w-2 h-2 rounded-full bg-tertiary animate-pulse"/>
              <span className="font-label text-[10px] tracking-[0.2em] text-on-surface font-bold uppercase">LIVE GLOBAL NETWORK</span>
            </div>
            <img className="w-full h-[400px] object-cover grayscale opacity-40 mix-blend-screen transition-transform duration-1000 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBkHtAL_3M7fFhzXmL71L2NJR9xJE5Tx_ckd_5Q-VbjTtLpdPV03DU_-c2UvKLEto_pmrj0fO0fVqUpUnJb01eyXIWpr0fN6jlReQCcDcLUb3P-4vgp63mfKfKiJSUBg4qK9k7LPelt7oeebMPGGoMCbFbnmcN7CQOgXV0lgvLW_pn2NGLBGF7aoOWlv8J7ag4B_eQR1BobzpmqegpNp_SlLihCEHm8Kia7fBj-7CzjctCIrWAy2NXBDnrO-qRiLO8j9r-8RR5adDcy"/>
            <div className="absolute bottom-6 right-6 z-10 flex gap-2">
              <div className="technical-overlay p-4 border-l-2 border-primary bg-surface/80 backdrop-blur-sm">
                <p className="font-label text-[10px] text-outline mb-1 font-bold">X: 142.99</p>
                <p className="font-label text-[10px] text-outline font-bold">Y: 28.001</p>
              </div>
            </div>
          </motion.div>

          <div className="space-y-10">
            <h3 className="font-headline text-xl font-bold tracking-[0.3em] text-primary uppercase">STRATEGIC OPERATIONS</h3>
            {[
              { t: 'ZURICH HQ', subtitle: 'CENTRAL COMMAND', addr: 'Schaffhauserstrasse 550, 8052 Zürich, Switzerland', tel: '+41 44 317 21 11' },
              { t: 'SINGAPORE HUB', subtitle: 'APAC MANUFACTURING', addr: '12 Marina Blvd, MBFC Tower 3, Singapore 018982', tel: '+65 6833 3333' },
              { t: 'DETROIT LAB', subtitle: 'R&D / PROTOTYPING', addr: '440 Burroughs St, Detroit, MI 48202, USA', tel: '+1 313 555 0199' }
            ].map((loc, idx) => (
              <motion.div 
                key={loc.t}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="group border-b border-outline-variant/30 pb-10 hover:border-primary transition-all cursor-default"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="font-headline text-2xl font-bold group-hover:text-white transition-colors uppercase tracking-tight">{loc.t}</h4>
                    <p className="font-label text-[10px] text-tertiary tracking-[0.3em] mt-1 font-bold">{loc.subtitle}</p>
                  </div>
                  <span className="material-symbols-outlined text-outline group-hover:text-primary transition-all group-hover:rotate-45">north_east</span>
                </div>
                <div className="font-body text-sm text-on-surface-variant space-y-1 leading-relaxed">
                  <p>{loc.addr}</p>
                  <p className="font-bold text-outline">{loc.tel}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="bg-surface-container-highest p-10 border-t-4 border-tertiary technical-grid relative overflow-hidden"
          >
            <div className="scanline opacity-5" />
            <div className="relative z-10">
              <p className="font-label text-[10px] text-tertiary tracking-[0.4em] mb-4 uppercase font-bold">Critical Failure Support</p>
              <h4 className="font-headline text-2xl font-bold mb-4 uppercase tracking-tighter">24/7 TECHNICAL HOTLINE</h4>
              <p className="text-on-surface-variant text-sm mb-8 leading-relaxed font-light">For immediate aerospace or medical component contingencies. Deployment ready.</p>
              <a className="text-3xl font-headline font-bold text-white hover:text-tertiary transition-colors italic tracking-tighter" href="tel:0800NEXATECH">0800-NEXA-TECH</a>
            </div>
          </motion.div>
        </section>
      </div>

      <footer className="mt-32 w-full border-t border-outline-variant/10 bg-background py-20">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12 opacity-40">
          <div className="font-headline text-2xl font-black uppercase tracking-widest">NEXATECH</div>
          <div className="font-label text-[10px] uppercase tracking-widest border border-outline-variant/30 px-4 py-2">COMM COMMUNICATION HUB // 01</div>
          <div className="flex gap-8 font-label text-[10px] uppercase tracking-widest">
             <a href="#" className="hover:text-white transition-colors underline underline-offset-4">Security Protocol</a>
             <a href="#" className="hover:text-white transition-colors underline underline-offset-4">Legal</a>
          </div>
        </div>
      </footer>
    </motion.div>
  );
}
