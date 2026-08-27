import React from 'react';
import { ShieldCheck, Users, Truck, Clock, Phone, ArrowLeft, MessageSquare, Award } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';
import heroImg from '../assets/images/hero_heavy_transport_1787849682590.jpg';

interface HeroProps {
  onOpenQuoteModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenQuoteModal }) => {
  const whatsappMsg = encodeURIComponent('السلام عليكم شركة المهل للنقليات، أرغب في الاستفسار عن خدمة نقل.');

  return (
    <section id="hero" className="relative min-h-screen pt-28 pb-16 lg:pt-36 lg:pb-24 flex items-center justify-center overflow-hidden bg-slate-950">
      {/* Background Image with Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImg}
          alt="المهل للنقليات - نقل المعدات الثقيلة والبركسات"
          className="w-full h-full object-cover object-center opacity-30 scale-105 transform animate-pulse-slow"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-slate-950/60" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(245,158,11,0.12)_0,transparent_70%)]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Main Hero Content Column */}
          <div className="lg:col-span-7 text-right">
            {/* Experience Tagline */}
            <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 text-amber-400 px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold mb-6">
              <Award className="w-4 h-4 text-amber-400" />
              <span>15+ عاماً من الخبرة العريقة والريادة في النقل اللوجستي والأحمال الثقيلة</span>
            </div>

            {/* Main Title */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-6">
              المهل للنقليات وخدمات <br />
              <span className="amber-gradient-text">النقل الشاملة بالمملكة</span>
            </h1>

            {/* Tagline Paragraph from Prompt */}
            <p className="text-base sm:text-xl text-slate-300 leading-relaxed font-medium mb-8 max-w-3xl">
              الشريك الموثوق في نقل البركسات، الحاويات، الصبيات الخرسانية، الحديد والمعدات الثقيلة بأعلى معايير الأمان والسرعة في جميع أنحاء المملكة العربية السعودية ودول الخليج.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-10">
              <button
                onClick={onOpenQuoteModal}
                className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-extrabold px-6 py-4 rounded-xl shadow-xl shadow-amber-500/30 hover:scale-[1.02] transition-all cursor-pointer text-base sm:text-lg"
              >
                <span>طلب عرض سعر سريع</span>
                <ArrowLeft className="w-5 h-5" />
              </button>

              <a
                href={`https://wa.me/${COMPANY_INFO.phoneRaw}?text=${whatsappMsg}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-6 py-4 rounded-xl shadow-lg shadow-emerald-600/20 hover:scale-[1.02] transition-all text-base sm:text-lg"
              >
                <MessageSquare className="w-5 h-5" />
                <span>واتساب مباشر</span>
              </a>

              <a
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold px-5 py-4 rounded-xl transition-all text-base sm:text-lg dir-ltr"
              >
                <Phone className="w-5 h-5 text-amber-400" />
                <span>{COMPANY_INFO.phone}</span>
              </a>
            </div>

            {/* Quick Guarantees Pill Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-6 border-t border-slate-800/80">
              <div className="flex items-center gap-2.5 text-slate-300 bg-slate-900/60 p-3 rounded-xl border border-slate-800">
                <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-400">معايير الجودة</p>
                  <p className="text-sm font-bold text-white">سلامة وأمان 100%</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 text-slate-300 bg-slate-900/60 p-3 rounded-xl border border-slate-800">
                <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-400">الكادر البشري</p>
                  <p className="text-sm font-bold text-white">سائقون محترفون</p>
                </div>
              </div>

              <div className="col-span-2 sm:col-span-1 flex items-center gap-2.5 text-slate-300 bg-slate-900/60 p-3 rounded-xl border border-slate-800">
                <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400">
                  <Truck className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-400">تجهيزات الأسطول</p>
                  <p className="text-sm font-bold text-white">أسطول حديث ومجهز</p>
                </div>
              </div>
            </div>
          </div>

          {/* Side Feature Showcase Card */}
          <div className="lg:col-span-5">
            <div className="glass-panel p-6 sm:p-8 rounded-3xl relative overflow-hidden shadow-2xl border-amber-500/20">
              <div className="absolute top-0 left-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />

              <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
                    <Truck className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">حلول النقل المباشر</h3>
                    <p className="text-xs text-slate-400">أحدث المقطورات والكرينات الثقيلة</p>
                  </div>
                </div>
                <span className="bg-emerald-500/20 text-emerald-400 text-xs font-bold px-3 py-1 rounded-full border border-emerald-500/30">
                  جاهز للخدمة
                </span>
              </div>

              <p className="text-slate-300 text-sm leading-relaxed mb-6">
                نحن في شركة المهل للنقليات نقدم حلول نقل متكاملة وآمنة تعتمد على أحدث أساطيل المقطورات والكرينات مع فريق من أفضل الكوادر والسائقين المحترفين.
              </p>

              {/* Core Specialized Transport Badges */}
              <div className="space-y-3 mb-6">
                {[
                  'نقل البركسات والمباني الجاهزة الكبيرة',
                  'نقل الحاويات والصبيات الخرسانية',
                  'نقل الحديد والمولدات والمكيفات المركزية',
                  'خدمات الرفع والتنزيل بالكرينات الثقيلة'
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 bg-slate-900/80 p-3 rounded-xl border border-slate-800">
                    <div className="w-2 h-2 rounded-full bg-amber-400" />
                    <span className="text-sm font-semibold text-slate-200">{item}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={onOpenQuoteModal}
                className="w-full bg-slate-800 hover:bg-slate-700 text-amber-400 hover:text-amber-300 font-bold py-3.5 rounded-xl border border-amber-500/30 transition-colors flex items-center justify-center gap-2"
              >
                <Clock className="w-4 h-4" />
                <span>احسب تكلفة شحنتك الآن</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
