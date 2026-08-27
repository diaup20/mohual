import React, { useState } from 'react';
import { FLEET_CATALOG } from '../data/companyData';
import { FleetItem } from '../types';
import { Truck, ShieldCheck, CheckCircle, ArrowLeft, Fuel, Activity } from 'lucide-react';

interface FleetShowcaseProps {
  onOpenQuoteModal: () => void;
}

export const FleetShowcase: React.FC<FleetShowcaseProps> = ({ onOpenQuoteModal }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', name: 'جميع معدات الأسطول' },
    { id: 'سطحات عادية وممتدة', name: 'تريلات وسطحات' },
    { id: 'المعدات الثقيلة والآليات', name: 'مقطورات Lowbed' },
    { id: 'الرافعات والرفع الثقيل', name: 'كرينات متحركة' },
  ];

  const filteredFleet = activeCategory === 'all' 
    ? FLEET_CATALOG 
    : FLEET_CATALOG.filter(item => item.category === activeCategory);

  return (
    <section id="fleet" className="py-20 bg-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 text-amber-400 px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold mb-4">
            <Truck className="w-4 h-4" />
            <span>أسطول المهل المجهز بالكامل</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-4">
            أحدث الشاحنات والكرينات بالمملكة
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            نمتلك أسطولاً كبيراً ومجهزاً بالكامل بالمقطورات الثقيلة، الكرينات الهيدروليكية، وأنظمة التتبع المباشر لضمان النقل الآمن والسريع
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`py-2.5 px-5 rounded-2xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20'
                  : 'bg-slate-950 text-slate-300 hover:bg-slate-800 border border-slate-800'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Fleet Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredFleet.map((vehicle) => (
            <div
              key={vehicle.id}
              className="bg-slate-950 rounded-3xl overflow-hidden border border-slate-800 hover:border-amber-500/40 transition-all duration-300 flex flex-col sm:flex-row group shadow-xl"
            >
              {/* Image */}
              <div className="sm:w-1/2 relative h-56 sm:h-auto overflow-hidden">
                <img
                  src={vehicle.imageUrl}
                  alt={vehicle.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-r from-slate-950 via-transparent to-transparent opacity-80" />
                <span className="absolute top-4 right-4 bg-amber-500/90 text-slate-950 text-xs font-black px-3 py-1 rounded-full shadow-md">
                  {vehicle.capacity}
                </span>
              </div>

              {/* Specs Content */}
              <div className="sm:w-1/2 p-6 flex flex-col justify-between">
                <div>
                  <span className="text-amber-400 text-xs font-bold uppercase tracking-wider block mb-1">
                    {vehicle.category}
                  </span>
                  <h3 className="text-xl font-bold text-white mb-2">{vehicle.name}</h3>
                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-4">
                    {vehicle.description}
                  </p>

                  <div className="space-y-2 mb-6">
                    {vehicle.features.map((feat, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-slate-200">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={onOpenQuoteModal}
                  className="w-full bg-slate-900 hover:bg-slate-800 text-amber-400 font-bold py-2.5 px-4 rounded-xl border border-amber-500/30 text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <span>طلب حجز معدة أسطول</span>
                  <ArrowLeft className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
