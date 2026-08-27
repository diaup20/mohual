import React, { useState } from 'react';
import { COMPANY_INFO } from '../data/companyData';
import { MapPin, Phone, Mail, Clock, MessageSquare, Send, CheckCircle2, ShieldCheck, Navigation } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    service: 'نقل البركسات',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.phone) return;
    setSubmitted(true);
  };

  const whatsappMsg = encodeURIComponent(
    `السلام عليكم شركة المهل للنقليات، أنا ${formState.name || 'عميل'}، أود الاستفسار عن ${formState.service}. ${formState.message}`
  );

  return (
    <section id="contact" className="py-20 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 text-amber-400 px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold mb-4">
            <Phone className="w-4 h-4" />
            <span>تواصل مع المهل للنقليات</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-4">
            التواصل والمقر
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            نرحب باتصالاتكم واستفساراتكم على مدار 24 ساعة يومياً. فريق العمل والخدمة اللوجستية في خدمتكم
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Info & Map Column */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800 space-y-6">
              <h3 className="text-xl font-bold text-white pb-4 border-b border-slate-800 flex items-center gap-2">
                <Navigation className="w-5 h-5 text-amber-400" />
                <span>بيانات التواصل المباشرة</span>
              </h3>

              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-bold text-amber-400 uppercase tracking-wider">العنوان والمقر</p>
                  <p className="text-white font-bold text-base mt-1">{COMPANY_INFO.address}</p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-bold text-amber-400 uppercase tracking-wider">رقم الهاتف المباشر</p>
                  <a
                    href={`tel:${COMPANY_INFO.phoneRaw}`}
                    className="text-white hover:text-amber-400 font-bold text-lg mt-1 block dir-ltr text-right transition-colors"
                  >
                    {COMPANY_INFO.phone}
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-bold text-amber-400 uppercase tracking-wider">البريد الإلكتروني الرسمي</p>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="text-white hover:text-amber-400 font-bold text-base mt-1 block transition-colors"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </div>

              {/* Working Hours */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-bold text-amber-400 uppercase tracking-wider">ساعات العمل والتنفيذ</p>
                  <p className="text-white font-bold text-base mt-1">{COMPANY_INFO.workingHours}</p>
                </div>
              </div>
            </div>

            {/* Simulated Interactive Map Display */}
            <div className="bg-slate-900 rounded-3xl overflow-hidden border border-slate-800 p-6 relative">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
                  <MapPin className="w-4 h-4" />
                  <span>موقعنا في مكة المكرمة</span>
                </div>
                <span className="text-xs text-slate-400">شارع حسين سرحان</span>
              </div>

              <div className="h-48 rounded-2xl bg-slate-950 relative overflow-hidden flex items-center justify-center border border-slate-800">
                <div className="absolute inset-0 opacity-30 bg-[radial-gradient(#f59e0b_1px,transparent_1px)] [background-size:16px_16px]" />
                <div className="relative text-center p-4">
                  <div className="w-12 h-12 rounded-full bg-amber-500 text-slate-950 mx-auto mb-2 flex items-center justify-center shadow-lg shadow-amber-500/30 animate-bounce">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <p className="text-white font-bold text-sm">شركة المهل للنقليات</p>
                  <p className="text-xs text-slate-400">مكة المكرمة - المملكة العربية السعودية</p>
                </div>
              </div>
            </div>
          </div>

          {/* Direct Message Form Column */}
          <div className="lg:col-span-7">
            <div className="bg-slate-900 p-8 sm:p-10 rounded-3xl border border-slate-800 shadow-2xl relative">
              <h3 className="text-2xl font-black text-white mb-2">أرسل استفسارك مباشرة</h3>
              <p className="text-slate-400 text-sm mb-8">
                قم بتعبئة النموذج أدناه وسيقوم ممثل خدمة العملاء بالتواصل معك خلال دقائق.
              </p>

              {submitted ? (
                <div className="text-center py-10 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-bold text-white">تم إرسال رسالتك بنجاح!</h4>
                  <p className="text-slate-300 text-sm">
                    شكراً لتواصلك مع شركة المهل للنقليات. سنتصل بك قريباً عبر الجوال {formState.phone}.
                  </p>
                  <a
                    href={`https://wa.me/${COMPANY_INFO.phoneRaw}?text=${whatsappMsg}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-6 py-3 rounded-xl transition-all text-sm mt-4"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>مراسلة سريعة على الواتساب</span>
                  </a>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-amber-400 mb-2">الاسم الكامل *</label>
                      <input
                        type="text"
                        required
                        placeholder="أدخل اسمك الكريم"
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3.5 text-white text-sm focus:border-amber-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-amber-400 mb-2">رقم الجوال *</label>
                      <input
                        type="tel"
                        required
                        placeholder="0557501998"
                        value={formState.phone}
                        onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3.5 text-white text-sm focus:border-amber-500 focus:outline-none dir-ltr"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-amber-400 mb-2">نوع الخدمة المستفسر عنها</label>
                    <select
                      value={formState.service}
                      onChange={(e) => setFormState({ ...formState, service: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3.5 text-white text-sm focus:border-amber-500 focus:outline-none"
                    >
                      <option value="نقل البركسات">نقل البركسات والمباني الجاهزة</option>
                      <option value="نقل الحاويات">نقل الحاويات البحرية والتجارية</option>
                      <option value="نقل الصبيات الخرسانية">نقل الصبيات الخرسانية وحواجز الطرق</option>
                      <option value="نقل الحديد">نقل حديد التسليح والجسور</option>
                      <option value="نقل المولدات">نقل المولدات الكهربائية والمحولات</option>
                      <option value="نقل المكيفات الكبيرة">نقل المكيفات الكبيرة وحدات الشيلر</option>
                      <option value="تأجير وتشغيل الكرينات">تأجير وتشغيل الكرينات الهيدروليكية</option>
                      <option value="نقل المعدات الثقيلة">نقل المعدات الثقيلة والآليات (لوبد)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-amber-400 mb-2">تفاصيل الرسالة أو الطلب</label>
                    <textarea
                      rows={4}
                      placeholder="اكتب هنا التفاصيل كالموقع، الأبعاد، أو التاريخ المطلوب..."
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3.5 text-white text-sm focus:border-amber-500 focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 pt-2">
                    <button
                      type="submit"
                      className="flex-1 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black py-4 px-6 rounded-xl shadow-lg shadow-amber-500/25 transition-all text-sm flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>إرسال الطلب الآن</span>
                    </button>

                    <a
                      href={`https://wa.me/${COMPANY_INFO.phoneRaw}?text=${whatsappMsg}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-4 px-6 rounded-xl transition-all text-sm flex items-center justify-center gap-2"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>واتساب مباشر</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
