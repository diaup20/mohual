import React, { useState } from 'react';
import { Shield, Award, Users, CheckCircle2, Navigation, Target, Eye, Compass } from 'lucide-react';
import { ABOUT_TEXT, COMPANY_INFO } from '../data/companyData';
import fleetImg from '../assets/images/about_fleet_cranes_1787849698720.jpg';

export const AboutSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'about' | 'vision' | 'mission' | 'safety'>('about');

  return (
    <section id="about" className="py-20 bg-slate-900 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 text-amber-400 px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold mb-4">
            <Award className="w-4 h-4" />
            <span>خبرة عريقة وريادة</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-4">
            {ABOUT_TEXT.title}
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            رائدون في حلول النقل الثقيل واللوجستي والتجهيزات الميدانية بالمملكة العربية السعودية ودول الخليج
          </p>
        </div>

        {/* Grid Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Image Column */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-800 group">
              <img
                src={fleetImg}
                alt="أسطول شركة المهل للنقليات والكرينات"
                className="w-full h-[400px] sm:h-[480px] object-cover object-center group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
              
              {/* Overlaid Badge */}
              <div className="absolute bottom-6 right-6 left-6 p-4 glass-panel rounded-2xl border-amber-500/30">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-amber-400 text-xs font-bold">المقر الرئيسي</p>
                    <p className="text-white text-sm font-bold">{COMPANY_INFO.address}</p>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center font-bold">
                    <Navigation className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </div>

            {/* Experience Floating Badge */}
            <div className="absolute -top-6 -right-6 bg-gradient-to-br from-amber-500 to-amber-600 text-slate-950 p-5 rounded-2xl shadow-xl hidden sm:block border border-amber-300/30">
              <span className="text-3xl sm:text-4xl font-black block leading-none">15+</span>
              <span className="text-xs font-extrabold block mt-1">عاما من الريادة</span>
            </div>
          </div>

          {/* Text & Tabs Column */}
          <div className="lg:col-span-7">
            {/* Interactive Tab Headers */}
            <div className="flex flex-wrap gap-2 mb-8 bg-slate-950 p-1.5 rounded-2xl border border-slate-800">
              <button
                onClick={() => setActiveTab('about')}
                className={`flex-1 min-w-[120px] py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  activeTab === 'about'
                    ? 'bg-amber-500 text-slate-950 shadow-md'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900'
                }`}
              >
                عن الشركة
              </button>
              <button
                onClick={() => setActiveTab('vision')}
                className={`flex-1 min-w-[120px] py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  activeTab === 'vision'
                    ? 'bg-amber-500 text-slate-950 shadow-md'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900'
                }`}
              >
                رؤيتنا
              </button>
              <button
                onClick={() => setActiveTab('mission')}
                className={`flex-1 min-w-[120px] py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  activeTab === 'mission'
                    ? 'bg-amber-500 text-slate-950 shadow-md'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900'
                }`}
              >
                رسالتنا
              </button>
              <button
                onClick={() => setActiveTab('safety')}
                className={`flex-1 min-w-[120px] py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  activeTab === 'safety'
                    ? 'bg-amber-500 text-slate-950 shadow-md'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900'
                }`}
              >
                السلامة والأمان
              </button>
            </div>

            {/* Tab Contents */}
            <div className="bg-slate-950/80 p-6 sm:p-8 rounded-3xl border border-slate-800 min-h-[280px]">
              {activeTab === 'about' && (
                <div className="space-y-4 animate-in fade-in duration-300">
                  <p className="text-slate-300 text-base leading-relaxed">
                    {ABOUT_TEXT.p1}
                  </p>
                  <p className="text-slate-300 text-base leading-relaxed">
                    {ABOUT_TEXT.p2}
                  </p>
                  <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {ABOUT_TEXT.highlights.map((item, index) => (
                      <div key={index} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                        <span className="text-slate-200 text-xs sm:text-sm font-semibold">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'vision' && (
                <div className="space-y-4 animate-in fade-in duration-300">
                  <div className="flex items-center gap-3 text-amber-400">
                    <Eye className="w-8 h-8" />
                    <h3 className="text-xl font-bold text-white">رؤية الشركة 2030</h3>
                  </div>
                  <p className="text-slate-300 text-base leading-relaxed">
                    أن نكون الخيار الأول والأكثر موثوقية لمشروعات البنية التحتية والإنشائية واللوجستية بالمملكة العربية السعودية ودول الخليج، من خلال تطبيق أعلى التقنيات الحديثة في التتبع والرفع الهيدروليكي وإدارة الأحمال الفائقة.
                  </p>
                  <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 text-sm text-slate-300">
                    نواكب رؤية المملكة 2030 بالارتقاء بالخدمات اللوجستية وتأمين حركة النقل لمشروعات النهضة العمرانية والتطويرية الكبرى.
                  </div>
                </div>
              )}

              {activeTab === 'mission' && (
                <div className="space-y-4 animate-in fade-in duration-300">
                  <div className="flex items-center gap-3 text-amber-400">
                    <Target className="w-8 h-8" />
                    <h3 className="text-xl font-bold text-white">رسالتنا المقترنة بالجودة</h3>
                  </div>
                  <p className="text-slate-300 text-base leading-relaxed">
                    تقديم خدمات نقل شاملة وآمنة للبركسات، الحاويات، الصبيات، والمعدات الثقيلة بأعلى درجات الانضباط والسرعة، والاعتماد على فريق لوجستي محترف يضع أمان المنقولات وراحة العملاء في مقدمة الأولويات.
                  </p>
                </div>
              )}

              {activeTab === 'safety' && (
                <div className="space-y-4 animate-in fade-in duration-300">
                  <div className="flex items-center gap-3 text-emerald-400">
                    <Shield className="w-8 h-8" />
                    <h3 className="text-xl font-bold text-white">منظومة السلامة والأمان 100%</h3>
                  </div>
                  <p className="text-slate-300 text-base leading-relaxed">
                    تطبق شركة المهل للنقليات بروتوكولات حازمة لفحص جميع الشاحنات والكرينات والأحزمة الفولاذية قبل تحرك الشحنة. نستخدم أجهزة تتبع أوتوماتيكية وتقارير سرعة لحظية لضمان سلامة الطريق.
                  </p>
                  <div className="grid grid-cols-2 gap-3 text-xs sm:text-sm font-semibold text-slate-200">
                    <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">✓ تفقد يومي لكل شاحنة ومعدة</div>
                    <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">✓ ربط وتثبيت بمعايير عالمية</div>
                    <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">✓ سائقون مرخصون للنقل الثقيل</div>
                    <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">✓ تتبع مباشر بالأقمار الصناعية</div>
                  </div>
                </div>
              )}
            </div>

            {/* Stats Counter Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8">
              {COMPANY_INFO.stats.map((stat, idx) => (
                <div key={idx} className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-center">
                  <p className="text-2xl sm:text-3xl font-black text-amber-400">{stat.value}</p>
                  <p className="text-xs text-slate-400 font-medium mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
