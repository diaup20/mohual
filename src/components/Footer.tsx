import React from 'react';
import { COMPANY_INFO } from '../data/companyData';
import { Truck, MapPin, Phone, Mail, ArrowUp, ShieldCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-400 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800/80">
          {/* Brand Col */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center font-black">
                <Truck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-black text-white">{COMPANY_INFO.name}</h3>
                <p className="text-xs text-amber-400 font-bold">الخبرة، الأمان، والسرعة الفائقة</p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-md">
              {COMPANY_INFO.tagline}
            </p>

            <div className="flex items-center gap-2 text-xs text-emerald-400 font-bold bg-slate-900 p-3 rounded-xl border border-slate-800 w-fit">
              <ShieldCheck className="w-4 h-4" />
              <span>مؤسسة مرخصة رسمياً بوزارة النقل والهيئة العامة للنقل</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-extrabold text-white uppercase tracking-wider">روابط سريعة</h4>
            <ul className="space-y-2 text-xs sm:text-sm font-medium">
              <li><a href="#hero" className="hover:text-amber-400 transition-colors">الرئيسية</a></li>
              <li><a href="#about" className="hover:text-amber-400 transition-colors">من نحن - المهل للنقليات</a></li>
              <li><a href="#services" className="hover:text-amber-400 transition-colors">خدمات النقل الشاملة</a></li>
              <li><a href="#fleet" className="hover:text-amber-400 transition-colors">أسطول التريلات والكرينات</a></li>
              <li><a href="#gallery" className="hover:text-amber-400 transition-colors">معرض الأعمال بالنقل</a></li>
              <li><a href="#why-us" className="hover:text-amber-400 transition-colors">لماذا المهل للنقليات؟</a></li>
              <li><a href="#contact" className="hover:text-amber-400 transition-colors">التواصل والمقر</a></li>
            </ul>
          </div>

          {/* Contact Summary */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-sm font-extrabold text-white uppercase tracking-wider">التواصل المباشر</h4>
            <div className="space-y-2.5 text-xs sm:text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span className="text-slate-300">{COMPANY_INFO.address}</span>
              </div>
              <div className="flex items-center gap-2.5 dir-ltr justify-end">
                <span className="text-white font-bold">{COMPANY_INFO.phone}</span>
                <Phone className="w-4 h-4 text-amber-400" />
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="text-slate-300">{COMPANY_INFO.email}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} شركة المهل للنقليات وخدمات النقل الشاملة. جميع الحقوق محفوظة.</p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-slate-300 p-2.5 rounded-xl border border-slate-800 transition-all cursor-pointer font-bold"
          >
            <span>أعلى الصفحة</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};
