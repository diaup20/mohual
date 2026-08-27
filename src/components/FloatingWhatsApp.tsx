import React from 'react';
import { MessageSquare, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

export const FloatingWhatsApp: React.FC = () => {
  const whatsappMsg = encodeURIComponent('السلام عليكم شركة المهل للنقليات، استفسار بخصوص خدمة نقل.');

  return (
    <div className="fixed bottom-6 left-6 z-40 flex flex-col gap-3">
      {/* Phone Floating Button */}
      <a
        href={`tel:${COMPANY_INFO.phoneRaw}`}
        aria-label="اتصال مباشر"
        className="w-13 h-13 rounded-full bg-slate-900 text-amber-400 border border-amber-500/40 flex items-center justify-center shadow-2xl hover:scale-110 transition-transform group relative"
      >
        <Phone className="w-6 h-6" />
        <span className="absolute right-14 bg-slate-900 text-amber-400 text-xs font-bold py-1 px-3 rounded-xl border border-slate-800 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-md">
          اتصال مباشر
        </span>
      </a>

      {/* WhatsApp Floating Button */}
      <a
        href={`https://wa.me/${COMPANY_INFO.phoneRaw}?text=${whatsappMsg}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="تواصل عبر الواتساب"
        className="w-14 h-14 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-2xl shadow-emerald-500/40 hover:scale-110 transition-transform group relative animate-bounce-slow"
      >
        <MessageSquare className="w-7 h-7 fill-current" />
        <span className="absolute right-16 bg-emerald-950 text-emerald-300 text-xs font-bold py-1.5 px-3 rounded-xl border border-emerald-800/80 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg">
          تواصل مباشر عبر الواتساب
        </span>
      </a>
    </div>
  );
};
