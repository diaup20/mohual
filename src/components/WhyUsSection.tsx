import React from 'react';
import { WHY_CHOOSE_US } from '../data/companyData';
import { ShieldCheck, UserCheck, Truck, Clock, Globe, BadgePercent, CheckCircle2 } from 'lucide-react';

export const WhyUsSection: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShieldCheck': return <ShieldCheck className="w-8 h-8 text-amber-400" />;
      case 'UserCheck': return <UserCheck className="w-8 h-8 text-amber-400" />;
      case 'Truck': return <Truck className="w-8 h-8 text-amber-400" />;
      case 'Clock': return <Clock className="w-8 h-8 text-amber-400" />;
      case 'Globe': return <Globe className="w-8 h-8 text-amber-400" />;
      case 'BadgePercent': return <BadgePercent className="w-8 h-8 text-amber-400" />;
      default: return <CheckCircle2 className="w-8 h-8 text-amber-400" />;
    }
  };

  return (
    <section id="why-us" className="py-20 bg-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 text-amber-400 px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold mb-4">
            <CheckCircle2 className="w-4 h-4" />
            <span>مميزات شركة المهل للنقليات</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-4">
            لماذا يختار العملاء المهل للنقليات؟
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            نجمع بين الخبرة العريقة والتكنولوجيا الحديثة لتقديم تجربة نقل سلسة، آمنة وسريعة تلبي تطلعات كبرى الشركات والمؤسسات.
          </p>
        </div>

        {/* 6 Grid Advantage Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {WHY_CHOOSE_US.map((item, index) => (
            <div
              key={index}
              className="bg-slate-950 p-8 rounded-3xl border border-slate-800 hover:border-amber-500/40 transition-all duration-300 group hover:shadow-2xl hover:shadow-amber-500/10 hover:-translate-y-1 relative"
            >
              <div className="w-16 h-16 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-amber-500/10 transition-all">
                {getIcon(item.icon)}
              </div>
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-amber-400 transition-colors">
                {item.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
