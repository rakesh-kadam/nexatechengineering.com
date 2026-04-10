import { Activity, Layers, Crosshair } from 'lucide-react';

const specs = [
  {
    icon: Activity,
    title: "Continuous Analysis",
    detail: "TOLERANCE: +/- 0.001mm",
    desc: "Real-time substrate scanning and defect detection through integrated sensor layers."
  },
  {
    icon: Layers,
    title: "Tonal Layering",
    detail: "ELEVATION: Level 2",
    desc: "Achieve dimensional separation without artificial borders. Use brightness shifts."
  },
  {
    icon: Crosshair,
    title: "Spatial Precision",
    detail: "GRID: 8px/4px Aligned",
    desc: "Intentional asymmetry guided by a strict modular grid. Geometric structuring."
  }
];

export default function Features() {
  return (
    <div className="bg-background py-32 border-b border-outline/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-24 md:flex justify-between items-end">
          <div>
            <h2 className="font-display text-3xl font-bold mb-4">SYSTEM PROTOCOLS</h2>
            <p className="text-secondary font-mono text-sm uppercase tracking-widest max-w-lg">
              Defined parameters for the digital blueprint architecture. All components must adhere strictly to specified geometric constraints.
            </p>
          </div>
          <div className="mt-8 md:mt-0 font-mono text-xs text-outline/50 tracking-widest text-right">
            [ DATA LAYER. 01 / 03 ]
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {specs.map((spec, i) => (
            <div key={i} className="group bg-surface-low p-8 border border-transparent hover:border-outline/15 hover:bg-surface-high transition-all duration-150 ease-linear relative">
              <div className="absolute top-0 left-0 w-full h-[2px] bg-outline/10 group-hover:bg-primary transition-colors duration-150 ease-linear"></div>
              
              <spec.icon size={28} className="text-primary mb-8" />
              
              <h3 className="font-display text-xl font-bold mb-2">{spec.title}</h3>
              <p className="font-mono text-xs text-primary mb-6">{spec.detail}</p>
              
              <p className="text-secondary text-sm leading-relaxed">
                {spec.desc}
              </p>
            </div>
          ))}
        </div>
        
      </div>
    </div>
  );
}
