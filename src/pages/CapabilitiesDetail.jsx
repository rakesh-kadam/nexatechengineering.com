import React from 'react';

export default function CapabilitiesDetail() {
  return (
    <>
      

<aside className="w-80 bg-surface-container-low hidden lg:block border-r border-outline-variant/10 fixed h-full">
<div className="p-8 space-y-12">
<div className="space-y-4">
<span className="font-label text-[10px] tracking-[0.2em] text-outline uppercase">Operational Divisions</span>

</div>
<div className="p-6 bg-surface-container-lowest border-l-2 border-primary">
<span className="font-label text-[10px] tracking-widest text-primary block mb-2 uppercase">System Status</span>
<div className="flex items-center gap-2">
<div className="w-1.5 h-1.5 bg-primary animate-pulse"/>
<span className="font-label text-[11px] text-on-surface uppercase">All Facilities Active</span>
</div>
<div className="mt-4 space-y-1">
<div className="flex justify-between font-label text-[9px] text-outline uppercase">
<span>Efficiency</span>
<span>98.4%</span>
</div>
<div className="w-full bg-surface-variant h-0.5">
<div className="bg-primary h-full w-[98.4%]"/>
</div>
</div>
</div>
</div>
</aside>

<section className="flex-1 lg:ml-80">

<div className="relative min-h-[500px] md:h-[614px] overflow-hidden">
<img alt="Precision Casting" className="w-full h-full object-cover grayscale opacity-40" data-alt="Macro shot of high-precision liquid aluminum being poured into a complex mold, dramatic industrial lighting with golden sparks and cool blue shadows" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAj9JfoAJjyBuHax4GpGk2psyECZ2xTsFkImyt0KyIcw1kHN49Si0-c_atbR6JLX3rRjed_i4G5feOdQ8F05BXp_UheJirNQoDPMEq9l9NTPzLXtELz18JbXfEr-EJLBgg3A27bEsjwj_msrzClCavwbNU-JtIKwZ_rVw5ktY_sCdhDcCwwKF1Dgf4361D2aDGTHWZ6pFG4WnRcvey3kuMsln9F6cCWlD2g_3VtJeLp-DLllsB9rO9-FFusKzEYUWvB4sZywfPRH04h"/>
<div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent"/>
<div className="absolute bottom-6 md:bottom-12 left-6 md:left-12 right-6 md:right-12 flex flex-col md:flex-row md:items-end justify-between gap-8">
<div className="max-w-2xl">
<span className="font-label text-xs md:text-sm tracking-[0.4em] text-primary uppercase mb-4 block">Division 01 // Metallurgy</span>
<h1 className="font-headline text-4xl md:text-8xl font-black uppercase tracking-tighter leading-none mb-6">Aluminium<br/>Castings</h1>
<p className="font-body text-sm md:text-base text-on-surface-variant max-w-lg leading-relaxed">
                            Pioneering high-pressure and gravity die casting solutions with micron-level tolerances for aerospace and automotive prime contractors.
                        </p>
</div>
<div className="technical-overlay p-4 md:p-6 border border-outline-variant/20 flex flex-col gap-4 relative">
<span className="material-symbols-outlined absolute -top-2 -left-2 text-primary text-lg">add</span>
<span className="material-symbols-outlined absolute -top-2 -right-2 text-primary text-lg">add</span>
<span className="material-symbols-outlined absolute -bottom-2 -left-2 text-primary text-lg">add</span>
<span className="material-symbols-outlined absolute -bottom-2 -right-2 text-primary text-lg">add</span>
<div className="flex flex-col">
<span className="font-label text-[9px] md:text-[10px] text-outline uppercase tracking-widest">Active Tolerance</span>
<span className="font-headline text-xl md:text-2xl text-on-surface font-bold">&#xb1; 0.001 MM</span>
</div>
<div className="h-px bg-outline-variant/30 w-full"/>
<div className="flex flex-col">
<span className="font-label text-[9px] md:text-[10px] text-outline uppercase tracking-widest">Global Capacity</span>
<span className="font-headline text-xl md:text-2xl text-on-surface font-bold">450K UNITS/PA</span>
</div>
</div>
</div>
</div>

<div className="p-12 space-y-24">

<div className="grid grid-cols-1 md:grid-cols-12 gap-8">
<div className="md:col-span-8 bg-surface-container-low p-10 flex flex-col justify-between group hover:bg-surface-container transition-all duration-300">
<div>
<span className="material-symbols-outlined text-primary mb-6 text-4xl" data-weight="fill">settings_suggest</span>
<h3 className="font-headline text-3xl font-bold uppercase mb-4">Precision CNC Finishing</h3>
<p className="text-on-surface-variant leading-relaxed mb-8">Integrated 5-axis machining centers ensure every casting meets exact architectural requirements post-moulding.</p>
</div>
<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-4 border-t border-outline-variant/20 pt-8">
<div>
<span className="block font-label text-[9px] md:text-[10px] text-outline uppercase">Axis Velocity</span>
<span className="font-headline text-lg md:text-xl">120 M/MIN</span>
</div>
<div>
<span className="block font-label text-[9px] md:text-[10px] text-outline uppercase">Tool Slots</span>
<span className="font-headline text-lg md:text-xl">48+ CAR</span>
</div>
<div>
<span className="block font-label text-[9px] md:text-[10px] text-outline uppercase">Spindle RPM</span>
<span className="font-headline text-lg md:text-xl">18,000</span>
</div>
</div>
</div>
<div className="md:col-span-4 bg-surface-container-highest p-10 flex flex-col justify-center border-l-4 border-tertiary">
<span className="font-label text-[10px] text-tertiary uppercase tracking-widest mb-4">High Alert Tolerance</span>
<h3 className="font-headline text-2xl font-bold uppercase mb-4">Thermal Stability Control</h3>
<p className="text-sm text-on-surface-variant leading-relaxed">Active cooling systems maintain substrate integrity within 0.05% variance during high-velocity pours.</p>
<div className="mt-8">
<div className="flex justify-between mb-2">
<span className="font-label text-[10px] text-outline uppercase">Temperature Matrix</span>
<span className="font-label text-[10px] text-on-surface">660&#xb0;C NOMINAL</span>
</div>
<div className="w-full bg-surface-variant h-1 overflow-hidden">
<div className="bg-tertiary h-full w-[85%]"/>
</div>
</div>
</div>
<div className="md:col-span-4 h-[400px] relative overflow-hidden">
<img alt="Technical Detail" className="w-full h-full object-cover grayscale brightness-50" data-alt="Extreme close-up of a brushed aluminum engine component showing microscopic precision textures and sharp geometric edges" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDnduiv1HhJTBlQOkjU45XzOeS0riJTTarTb4lXB87mBScQTrYkhmJTXK81ZpqSRxeTeBLBtdP55jDwXzR-ah5ltHBqbcraBTgaa8Hr5-TuO9Zmq1ryQry4cAc5g0KOYVTUTc3IVmFJIZOoz9kkdXSIC8S6UQNEV-rgLhBhpg4HOEnDEo0c9CLnq_bW0ELp--g-Fat_CORvUUl3Fsuml-fLcxVbWMR972nOlkMOp01dW745CuKjWiPL48auuBIX9stEaOCD7tL6S2XB"/>
<div className="absolute top-4 left-4 bg-surface/80 p-3">
<span className="font-label text-[9px] uppercase tracking-widest text-primary">Capture: X-RAY DIFFRACTION</span>
</div>
</div>
<div className="md:col-span-8 bg-surface-container-low p-10">
<div className="flex justify-between items-start mb-12">
<h3 className="font-headline text-3xl font-bold uppercase">Material Composition</h3>
<span className="font-label text-xs text-outline">REPORT #NX-992-B</span>
</div>
<div className="space-y-6">
<div className="flex items-center justify-between group cursor-default">
<div className="flex items-center gap-4">
<span className="w-2 h-2 bg-primary"/>
<span className="font-headline text-lg tracking-widest uppercase">A356.0 Aerospace Grade</span>
</div>
<span className="font-label text-on-surface">94.2% PURITY</span>
</div>
<div className="h-px bg-outline-variant/10"/>
<div className="flex items-center justify-between group cursor-default">
<div className="flex items-center gap-4">
<span className="w-2 h-2 bg-outline-variant"/>
<span className="font-headline text-lg tracking-widest uppercase">6061 Hardened Alloy</span>
</div>
<span className="font-label text-on-surface">SPEC 88-A</span>
</div>
<div className="h-px bg-outline-variant/10"/>
<div className="flex items-center justify-between group cursor-default">
<div className="flex items-center gap-4">
<span className="w-2 h-2 bg-outline-variant"/>
<span className="font-headline text-lg tracking-widest uppercase">ADC12 Die-Casting</span>
</div>
<span className="font-label text-on-surface">JIS H5302</span>
</div>
</div>
</div>
</div>

<div className="space-y-12">
<div className="flex items-center justify-between border-b border-outline-variant/20 pb-4">
<h2 className="font-headline text-4xl font-black uppercase tracking-tighter">Process Visualization</h2>
<div className="flex gap-4">
<button className="w-12 h-12 border border-outline-variant/30 flex items-center justify-center hover:bg-primary hover:text-on-primary transition-all">
<span className="material-symbols-outlined">arrow_back</span>
</button>
<button className="w-12 h-12 border border-outline-variant/30 flex items-center justify-center hover:bg-primary hover:text-on-primary transition-all">
<span className="material-symbols-outlined">arrow_forward</span>
</button>
</div>
</div>
<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
<div className="relative group aspect-square overflow-hidden bg-surface-container-high">
<img alt="Robotic Arm" className="w-full h-full object-cover grayscale opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700" data-alt="Industrial robotic arm precisely assembling a metallic component in a clean, modern manufacturing facility with blue and orange accents" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCfwA8hskt978QQqHulN3PPvxbeC7-jYwG_u47ZDycPWb9gDFifw8MSiB6O787MFcIC7BHhJUN_ivI7RD3V8rXCid-GxnxE327lQZ2snjSHN1sq_QGvsPMCkeMuskZQDoq4hD1eYoXbGyDZAGZ1eSfly5GpB2Quq02yMyWQaAsNxUHfnS1hoKRP1IUDnAzTXy_SMh7sFCiaWSKUqPaSO46YIIoHewDz5GOSBQNXe3B6n7_nyLkTrkz5uC6wLsU_D-p0wsDCer6lI9SI"/>
<div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
<span className="font-label text-[10px] text-primary uppercase">Step 01</span>
<p className="font-headline text-lg uppercase font-bold">Automated Pouring</p>
</div>
</div>
<div className="relative group aspect-square overflow-hidden bg-surface-container-high">
<img alt="QC Check" className="w-full h-full object-cover grayscale opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700" data-alt="A technician examining a metallic part under a bright focused light using professional measurement tools in a dark industrial lab" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBxjXikK1YnrGc_h3E3XyjHRciCaq6MsaaPVgudmgW5qDcwsyAlXYi1nAL5XIhQ07EFlVIWGIjqIwyYi841il_d2ZebTOqlA1XtPr0VFDtuUpVU3VktEb8vH06f_-W_0Pz7HD03IRbsi-7J6xW4XH0shr9Q_ZP5Lkm4ZCg6iQKse5s4y3puzB2bCV6egDr8ulVtPYWW1UeEhHEKNYkD6nQaSi5jKIXrIHR4gIqh_JLM7aQXrrPO5R4e1VdfT_uJrWfTEFVpXqjzBZCJ"/>
<div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
<span className="font-label text-[10px] text-primary uppercase">Step 02</span>
<p className="font-headline text-lg uppercase font-bold">Structural Testing</p>
</div>
</div>
<div className="relative group aspect-square overflow-hidden bg-surface-container-high">
<img alt="Laser Scribing" className="w-full h-full object-cover grayscale opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700" data-alt="Highly detailed close-up of a blue laser beam engraving serial numbers on a sleek aluminum surface, sparks flying in a dark setting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDsTV9Yg2YcYqqoFFXxHpsqAqdJaJJzkxqxeTS_a8vx5ARJiHsBiuyutIFOpfDxR7SUuPhjsrSl-QYtIKC6bG7h1kQ9Z2W6DGLw0Iix1nm2VQNc2OkiazQLSgLkPklatnZwloRIR9EynQcuj6MTgY4LQ0O8mOpjpzWQFeunA3gZnso8iisakopr33k4nYvEVwKA5L1dRcAgYZOw8vWNf_ZK34JU1lZJy-aF2nE21Y2g8C_bLTW9PU9vOYqd9E2fKwc91bR_FB5FjDPM"/>
<div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
<span className="font-label text-[10px] text-primary uppercase">Step 03</span>
<p className="font-headline text-lg uppercase font-bold">Laser Serialization</p>
</div>
</div>
</div>
</div>

<div className="bg-surface-container-highest p-16 border-l-8 border-primary relative overflow-hidden">
<div className="absolute right-0 top-0 opacity-10 pointer-events-none">
<span className="material-symbols-outlined text-[20rem]" >architecture</span>
</div>
<div className="relative z-10 max-w-2xl">
<h2 className="font-headline text-5xl font-black uppercase tracking-tighter mb-6">Engineered for your exact specifications.</h2>
<p className="text-on-surface-variant text-lg mb-10 leading-relaxed">Download our full division technical catalog or speak with a lead engineer regarding your assembly requirements.</p>
<div className="flex flex-wrap gap-4">
<button className="bg-primary text-on-primary px-8 py-4 font-headline uppercase font-black tracking-widest hover:bg-white transition-colors">
                                Consult Engineer
                            </button>
<button className="border border-outline px-8 py-4 font-headline uppercase font-black tracking-widest text-on-surface hover:bg-surface-container transition-colors">
                                Technical Specs (PDF)
                            </button>
</div>
</div>
</div>
</div>

<footer className="w-full border-t border-[#333537]/20 bg-[#121416] grid grid-cols-1 md:grid-cols-3 gap-12 px-6 md:px-12 py-16 max-w-full">
<div className="space-y-6">
<div className="text-lg font-black text-white font-['Space_Grotesk'] uppercase tracking-widest">NEXATECH</div>
<p className="font-['Inter'] text-[12px] tracking-widest uppercase text-slate-500">© 2024 NEXATECH ENGINEERING. PRECISION ASSURED.</p>
</div>
<div className="flex flex-col space-y-4">
<a className="font-['Inter'] text-[12px] tracking-widest uppercase text-slate-500 hover:text-[#ffb693] transition-colors" href="#">ISO 9001 Certified</a>
<a className="font-['Inter'] text-[12px] tracking-widest uppercase text-slate-500 hover:text-[#ffb693] transition-colors" href="#">AS9100D</a>
<a className="font-['Inter'] text-[12px] tracking-widest uppercase text-slate-500 hover:text-[#ffb693] transition-colors" href="#">Global Offices</a>
</div>
<div className="flex flex-col space-y-4">
<a className="font-['Inter'] text-[12px] tracking-widest uppercase text-slate-500 hover:text-[#ffb693] transition-colors" href="#">Privacy Protocol</a>
<a className="font-['Inter'] text-[12px] tracking-widest uppercase text-slate-500 hover:text-[#ffb693] transition-colors" href="#">Technical Specs</a>
</div>
</footer>
</section>

    </>
  );
}
