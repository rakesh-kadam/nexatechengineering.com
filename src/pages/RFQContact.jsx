import React from 'react';

export default function RFQContact() {
  return (
    <>
      

<section className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20 md:mb-32">
<div className="md:col-span-12 lg:col-span-7">
<p className="font-label text-[10px] md:text-xs tracking-[0.3em] text-primary mb-6 uppercase">System Phase: Engagement</p>
<h1 className="font-headline text-5xl md:text-8xl font-bold leading-[0.9] tracking-tighter mb-8 text-on-surface">
                    PRECISION <br/> PROCUREMENT.
                </h1>
<p className="font-body text-lg md:text-xl text-on-surface-variant max-w-xl leading-relaxed">
                    Initiate the manufacturing protocol. Our engineers review all technical schematics within 24 hours of submission.
                </p>
</div>
<div className="md:col-span-12 lg:col-span-5 flex flex-col justify-end">
<div className="p-8 bg-surface-container-low border-l-4 border-primary">
<p className="font-label text-[10px] text-outline mb-2 uppercase">Current Tolerance Standard</p>
<p className="font-headline text-2xl md:text-3xl font-medium text-on-surface">±0.001MM</p>
<div className="mt-4 flex flex-wrap gap-4 text-[9px] md:text-[10px] font-label text-outline uppercase tracking-widest">
<span>ISO 9001</span>
<span>AS9100D</span>
<span>ITAR REGISTERED</span>
</div>
</div>
</div>
</section>

<div className="grid grid-cols-1 lg:grid-cols-12 gap-16">

<section className="lg:col-span-7 bg-surface-container-low p-1 bg-gradient-to-br from-outline-variant/20 to-transparent">
<div className="bg-surface-container-lowest p-12">
<h2 className="font-headline text-3xl font-bold mb-12 flex items-center gap-4">
<span className="w-8 h-[2px] bg-primary"/>
                        REQUEST FOR QUOTE
                    </h2>
<form className="space-y-12">

<div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
<div className="flex flex-col">
<label className="font-label text-[10px] text-outline uppercase tracking-widest mb-2">Project Reference</label>
<input className="bg-surface-container-high border-0 border-b-2 border-outline-variant focus:border-primary focus:ring-0 text-on-surface p-4 placeholder:text-outline-variant transition-colors" placeholder="E.G. AER-099-TX" type="text"/>
</div>
<div className="flex flex-col">
<label className="font-label text-[10px] text-outline uppercase tracking-widest mb-2">Material Specification</label>
<select className="bg-surface-container-high border-0 border-b-2 border-outline-variant focus:border-primary focus:ring-0 text-on-surface p-4 transition-colors">
<option>TITANIUM GRADE 5 (6AL-4V)</option>
<option>ALUMINUM 7075-T6</option>
<option>STAINLESS STEEL 316L</option>
<option>INCONEL 718</option>
<option>PEEK (ENGINEERING POLYMER)</option>
</select>
</div>
</div>

<div className="relative group">
<label className="font-label text-[10px] text-outline uppercase tracking-widest mb-4 block">CAD / PDF Documentation Upload</label>
<div className="border-2 border-dashed border-outline-variant bg-surface-container-low p-12 text-center group-hover:border-primary transition-colors cursor-pointer">
<span className="material-symbols-outlined text-4xl text-outline mb-4 group-hover:text-primary" data-icon="cloud_upload">cloud_upload</span>
<p className="text-sm font-label text-on-surface-variant">DRAG &amp; DROP TECHNICAL DRAWINGS (.STEP, .IGES, .PDF)</p>
<p className="text-[10px] text-outline mt-2 tracking-widest uppercase">Max file size: 500MB</p>
</div>
</div>

<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
<div className="flex flex-col">
<label className="font-label text-[10px] text-outline uppercase tracking-widest mb-2">Quantity</label>
<input className="bg-surface-container-high border-0 border-b-2 border-outline-variant focus:border-primary focus:ring-0 text-on-surface p-4 transition-colors" type="number" value="1"/>
</div>
<div className="flex flex-col md:col-span-2">
<label className="font-label text-[10px] text-outline uppercase tracking-widest mb-2">Surface Finish Required</label>
<input className="bg-surface-container-high border-0 border-b-2 border-outline-variant focus:border-primary focus:ring-0 text-on-surface p-4 transition-colors" placeholder="E.G. ANODIZED TYPE II CLEAR" type="text"/>
</div>
</div>
<div className="flex flex-col">
<label className="font-label text-[10px] text-outline uppercase tracking-widest mb-2">Technical Notes / Special Requirements</label>
<textarea className="bg-surface-container-high border-0 border-b-2 border-outline-variant focus:border-primary focus:ring-0 text-on-surface p-4 transition-colors" placeholder="ADDITIONAL TOLERANCE DATA OR COMPLIANCE NOTES..." rows="4"/>
</div>
<button className="w-full bg-primary text-on-primary font-headline font-bold py-6 tracking-[0.2em] hover:bg-primary-container transition-all flex justify-center items-center gap-3 active:scale-[0.98]" type="submit">
                            TRANSMIT SPECIFICATIONS
                            <span className="material-symbols-outlined text-lg" data-icon="send">send</span>
</button>
</form>
</div>
</section>

<section className="lg:col-span-5 space-y-16">

<div className="relative bg-surface-container-low overflow-hidden">
<div className="absolute top-4 left-4 z-10 technical-overlay px-3 py-1 flex items-center gap-2">
<div className="w-2 h-2 rounded-full bg-tertiary animate-pulse"/>
<span className="font-label text-[10px] tracking-widest text-on-surface">LIVE GLOBAL NETWORK</span>
</div>
<img className="w-full h-[400px] object-cover grayscale opacity-50 mix-blend-screen" data-alt="monochrome satellite view map of the world with highlighted tech hubs and connecting nodes in glowing blue" data-location="Global Offices" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBkHtAL_3M7fFhzXmL71L2NJR9xJE5Tx_ckd_5Q-VbjTtLpdPV03DU_-c2UvKLEto_pmrj0fO0fVqUpUnJb01eyXIWpr0fN6jlReQCcDcLUb3P-4vgp63mfKfKiJSUBg4qK9k7LPelt7oeebMPGGoMCbFbnmcN7CQOgXV0lgvLW_pn2NGLBGF7aoOWlv8J7ag4B_eQR1BobzpmqegpNp_SlLihCEHm8Kia7fBj-7CzjctCIrWAy2NXBDnrO-qRiLO8j9r-8RR5adDcy"/>
<div className="absolute bottom-4 right-4 z-10 flex gap-2">
<div className="technical-overlay p-4 border-l-2 border-primary">
<p className="font-label text-[10px] text-outline mb-1">X: 142.99</p>
<p className="font-label text-[10px] text-outline">Y: 28.001</p>
</div>
</div>
</div>

<div className="space-y-8">
<h3 className="font-headline text-xl font-bold tracking-wider text-primary">STRATEGIC OPERATIONS</h3>
<div className="group border-b border-outline-variant/30 pb-8 hover:border-primary transition-colors">
<div className="flex justify-between items-start mb-4">
<div>
<h4 className="font-headline text-lg font-bold">ZURICH HQ</h4>
<p className="font-label text-[10px] text-tertiary tracking-widest mb-4">CENTRAL COMMAND</p>
</div>
<span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors" data-icon="north_east">north_east</span>
</div>
<div className="font-body text-sm text-on-surface-variant space-y-1">
<p>Schaffhauserstrasse 550, 8052 Zürich, Switzerland</p>
<p>+41 44 317 21 11</p>
</div>
</div>
<div className="group border-b border-outline-variant/30 pb-8 hover:border-primary transition-colors">
<div className="flex justify-between items-start mb-4">
<div>
<h4 className="font-headline text-lg font-bold">SINGAPORE HUB</h4>
<p className="font-label text-[10px] text-outline tracking-widest mb-4">APAC MANUFACTURING</p>
</div>
<span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors" data-icon="north_east">north_east</span>
</div>
<div className="font-body text-sm text-on-surface-variant space-y-1">
<p>12 Marina Blvd, MBFC Tower 3, Singapore 018982</p>
<p>+65 6833 3333</p>
</div>
</div>
<div className="group border-b border-outline-variant/30 pb-8 hover:border-primary transition-colors">
<div className="flex justify-between items-start mb-4">
<div>
<h4 className="font-headline text-lg font-bold">DETROIT LAB</h4>
<p className="font-label text-[10px] text-outline tracking-widest mb-4">R&amp;D / PROTOTYPING</p>
</div>
<span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors" data-icon="north_east">north_east</span>
</div>
<div className="font-body text-sm text-on-surface-variant space-y-1">
<p>440 Burroughs St, Detroit, MI 48202, USA</p>
<p>+1 313 555 0199</p>
</div>
</div>
</div>

<div className="bg-surface-container-highest p-8 border-t-2 border-tertiary">
<p className="font-label text-[10px] text-tertiary tracking-[0.3em] mb-4 uppercase">Critical Failure Support</p>
<h4 className="font-headline text-xl font-bold mb-4">24/7 TECHNICAL HOTLINE</h4>
<p className="text-on-surface-variant text-sm mb-6">For immediate aerospace or medical component contingencies.</p>
<a className="text-2xl font-headline font-bold text-on-surface hover:text-tertiary transition-colors" href="tel:0000">0800-NEXA-TECH</a>
</div>
</section>
</div>

    </>
  );
}
