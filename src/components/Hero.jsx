import { ChevronRight, Cpu } from 'lucide-react';

export default function Hero() {
  return (
    <div className="relative overflow-hidden bg-background pt-24 pb-32 border-b border-outline/15">
      {/* Subtle linear gradient for sheen */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <div className="inline-flex items-center space-x-2 bg-surface-low px-3 py-1 border border-outline/15">
            <span className="w-2 h-2 bg-tertiary rounded-none animate-pulse"></span>
            <span className="font-mono text-xs text-secondary uppercase tracking-widest">System Online - V.10.4.2</span>
          </div>
          
          <h1 className="font-display text-5xl md:text-[3.5rem] leading-[1.1] tracking-tight font-bold">
            <span className="block text-primary">MICRON-LEVEL</span>
            <span className="block">ACCURACY.</span>
          </h1>
          
          <p className="text-lg text-secondary max-w-xl font-medium leading-relaxed">
            The high-precision instrument for advanced manufacturing. Move beyond standard infrastructure towards a master-engineered machine environment.
          </p>
          
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6 pt-4">
            <button className="bg-primary text-on-primary px-8 py-3 text-sm font-bold uppercase tracking-widest hover:bg-primary-container transition-colors duration-150 ease-linear flex items-center justify-center space-x-2">
              <span>View Blueprints</span>
              <ChevronRight size={18} />
            </button>
            <button className="border border-outline/15 text-primary px-8 py-3 text-sm font-bold uppercase tracking-widest hover:bg-surface-low transition-colors duration-150 ease-linear flex items-center justify-center">
              System Specs
            </button>
          </div>
        </div>

        {/* Technical abstract representation */}
        <div className="relative h-96 lg:h-full min-h-[400px] bg-surface-low border border-outline/15 p-1 group flex items-center justify-center">
            {/* The "Technical Overlay" */}
            <div className="absolute w-64 p-4 bg-surface-highest/60 backdrop-blur-[20px] border border-outline/15 shadow-[0_24px_48px_rgba(0,0,0,0.6)] z-20 bottom-8 left-8 transition-transform duration-150 ease-linear group-hover:-translate-y-2">
              <div className="flex justify-between mb-4">
                <Cpu size={20} className="text-primary" />
                <span className="font-mono text-[10px] text-tertiary uppercase tracking-widest">Action Req</span>
              </div>
              <p className="font-mono text-xs text-secondary mb-2 whitespace-nowrap">COORD: X.1042 Y.9841</p>
              <div className="w-full bg-surface h-1 relative">
                <div className="absolute top-0 left-0 h-full w-[78%] bg-primary"></div>
              </div>
            </div>
            
            {/* Crosshairs & Details */}
            <div className="absolute top-4 left-4 w-4 h-4 border-t border-l border-outline"></div>
            <div className="absolute top-4 right-4 w-4 h-4 border-t border-r border-outline"></div>
            <div className="absolute bottom-4 left-4 w-4 h-4 border-b border-l border-outline"></div>
            <div className="absolute bottom-4 right-4 w-4 h-4 border-b border-r border-outline"></div>

            {/* Central component representation */}
            <div className="w-48 h-48 sm:w-64 sm:h-64 border-2 border-primary/20 rotate-45 flex items-center justify-center bg-surface-highest shadow-[0_0_80px_rgba(163,201,255,0.05)]">
              <div className="w-32 h-32 sm:w-48 sm:h-48 border border-primary/40 -rotate-45 flex items-center justify-center">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary-container rounded-none shadow-[0_0_40px_rgba(163,201,255,0.2)]"></div>
              </div>
            </div>
        </div>
      </div>
    </div>
  );
}
