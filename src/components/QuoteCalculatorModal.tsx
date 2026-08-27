import React, { useState, useEffect } from 'react';
import { X, Calculator, Send, Truck, MapPin, Shield, CheckCircle2, Phone, MessageSquare } from 'lucide-react';
import { SAUDI_CITIES, COMPANY_INFO } from '../data/companyData';
import { QuoteRequest } from '../types';

interface QuoteCalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedService?: string;
}

export const QuoteCalculatorModal: React.FC<QuoteCalculatorModalProps> = ({
  isOpen,
  onClose,
  preselectedService
}) => {
  const [formData, setFormData] = useState<QuoteRequest>({
    serviceType: preselectedService || 'نقل البركسات والمباني الجاهزة',
    cargoDescription: '',
    estimatedWeight: '10 - 20 طن',
    fromCity: 'مكة المكرمة',
    toCity: 'جدة',
    needsCrane: true,
    clientName: '',
    clientPhone: '',
    notes: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setFormData(prev => ({ ...prev, serviceType: preselectedService }));
    }
  }, [preselectedService]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.clientPhone || !formData.clientName) {
      alert('الرجاء إدخال الاسم ورقم الجوال للتواصل.');
      return;
    }
    setIsSubmitted(true);
  };

  const generateWhatsAppUrl = () => {
    const text = `*طلب عرض سعر من موقع المهل للنقليات*
*الاسم:* ${formData.clientName}
*رقم الجوال:* ${formData.clientPhone}
*نوع الخدمة:* ${formData.serviceType}
*من مدينة:* ${formData.fromCity}
*إلى مدينة:* ${formData.toCity}
*الوزن/الحجم التقديري:* ${formData.estimatedWeight}
*طلب كرين تنزيل/رفع:* ${formData.needsCrane ? 'نعم مطلوب' : 'غير مطلوب'}
*تفاصيل إضافية:* ${formData.cargoDescription || 'لا يوجد'}
*الملاحظات:* ${formData.notes || 'لا يوجد'}`;

    return `https://wa.me/${COMPANY_INFO.phoneRaw}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-amber-500/30 rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-y-auto p-6 sm:p-8 relative shadow-2xl">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-6 left-6 p-2 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-800">
          <div className="w-12 h-12 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center font-bold">
            <Calculator className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl sm:text-2xl font-black text-white">حاسبة وطلب عرض سعر سريع</h3>
            <p className="text-xs sm:text-sm text-slate-400">حدد تفاصيل شحنتك وسيصلك تسعير فوري ومباشر</p>
          </div>
        </div>

        {isSubmitted ? (
          <div className="text-center py-8 space-y-6">
            <div className="w-20 h-20 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center border border-emerald-500/30">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h4 className="text-2xl font-black text-white">تم استلام طلبك بنجاح!</h4>
            <p className="text-slate-300 text-sm max-w-md mx-auto">
              شكراً لك {formData.clientName}. تم تجهيز بيانات طلبك لنقل ({formData.serviceType}) من {formData.fromCity} إلى {formData.toCity}.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
              <a
                href={generateWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 px-6 rounded-xl shadow-lg transition-all text-sm"
              >
                <MessageSquare className="w-5 h-5" />
                <span>متابعة الطلب فوراً عبر الواتساب</span>
              </a>

              <a
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-amber-400 font-bold py-3.5 px-6 rounded-xl border border-slate-700 transition-all text-sm dir-ltr"
              >
                <Phone className="w-5 h-5" />
                <span>اتصال مباشر: {COMPANY_INFO.phone}</span>
              </a>
            </div>

            <button
              onClick={() => {
                setIsSubmitted(false);
                onClose();
              }}
              className="text-xs text-slate-400 hover:text-slate-200 underline mt-4 block mx-auto"
            >
              إغلاق النافذة
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Service Selection */}
            <div>
              <label className="block text-xs font-bold text-amber-400 mb-2">نوع المادة المنقولة / الخدمة المطلوبة</label>
              <select
                value={formData.serviceType}
                onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white text-sm focus:border-amber-500 focus:outline-none"
              >
                <option value="نقل البركسات والمباني الجاهزة">نقل البركسات والكرفانات الجاهزة</option>
                <option value="نقل الحاويات 20 و 40 قدم">نقل الحاويات (20 قدم / 40 قدم)</option>
                <option value="نقل الصبيات الخرسانية وحواجز الطرق">نقل الصبيات الخرسانية وحواجز الطرق</option>
                <option value="نقل الحديد والهياكل المعدنية">نقل الحديد وكمرات الفولاذ</option>
                <option value="نقل المولدات الكهربائية والمحولات">نقل المولدات والمحولات الكهربائية</option>
                <option value="نقل المكيفات الكبيرة وحدات الشيلر">نقل المكيفات الكبيرة وحدات الشيلر</option>
                <option value="نقل المعدات الثقيلة والآليات (لوبد)">نقل المعدات الثقيلة والآليات (لوبد)</option>
                <option value="خدمات الرفع والكرينات فقط">خدمات الرفع والكرينات الهيدروليكية</option>
              </select>
            </div>

            {/* Route Selection */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-amber-400 mb-2">من مدينة (التحميل)</label>
                <select
                  value={formData.fromCity}
                  onChange={(e) => setFormData({ ...formData, fromCity: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white text-sm focus:border-amber-500 focus:outline-none"
                >
                  {SAUDI_CITIES.map((city) => (
                    <option key={`from-${city}`} value={city}>{city}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-amber-400 mb-2">إلى مدينة (التنزيل)</label>
                <select
                  value={formData.toCity}
                  onChange={(e) => setFormData({ ...formData, toCity: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white text-sm focus:border-amber-500 focus:outline-none"
                >
                  {SAUDI_CITIES.map((city) => (
                    <option key={`to-${city}`} value={city}>{city}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Weight & Crane */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-amber-400 mb-2">الوزن / الحجم التقديري</label>
                <select
                  value={formData.estimatedWeight}
                  onChange={(e) => setFormData({ ...formData, estimatedWeight: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white text-sm focus:border-amber-500 focus:outline-none"
                >
                  <option value="أقل من 5 طن">أقل من 5 طن</option>
                  <option value="5 - 15 طن">5 - 15 طن</option>
                  <option value="15 - 30 طن">15 - 30 طن</option>
                  <option value="30 - 50 طن">30 - 50 طن</option>
                  <option value="أحمال ثقيلة جداً أكثر من 50 طن">أحمال استثنائية فوق 50 طن</option>
                </select>
              </div>

              <div className="flex items-center pt-6">
                <label className="flex items-center gap-3 bg-slate-950 p-3 rounded-xl border border-slate-800 w-full cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.needsCrane}
                    onChange={(e) => setFormData({ ...formData, needsCrane: e.target.checked })}
                    className="w-4 h-4 accent-amber-500 rounded"
                  />
                  <span className="text-xs font-bold text-slate-200">مطلوب كرين للرفع والتنزيل؟</span>
                </label>
              </div>
            </div>

            {/* Client Contact Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-800">
              <div>
                <label className="block text-xs font-bold text-amber-400 mb-1">اسم العميل / اسم الشركة *</label>
                <input
                  type="text"
                  required
                  placeholder="مثال: شركة الإنشاءات الحديثة / أحمد"
                  value={formData.clientName}
                  onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white text-sm focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-amber-400 mb-1">رقم الجوال للتواصل *</label>
                <input
                  type="tel"
                  required
                  placeholder="0557501998"
                  value={formData.clientPhone}
                  onChange={(e) => setFormData({ ...formData, clientPhone: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white text-sm focus:border-amber-500 focus:outline-none dir-ltr"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 mb-1">تفاصيل إضافية / أبعاد المنقولات (اختياري)</label>
              <textarea
                rows={2}
                placeholder="مثال: بركس بمقاس 4×12 متر أو عدد 2 حاوية 40 قدم..."
                value={formData.cargoDescription}
                onChange={(e) => setFormData({ ...formData, cargoDescription: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white text-sm focus:border-amber-500 focus:outline-none"
              />
            </div>

            {/* Submit Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row gap-3">
              <button
                type="submit"
                className="flex-1 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black py-3.5 px-6 rounded-xl shadow-lg transition-all text-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>إرسال طلب التسعير</span>
              </button>

              <a
                href={generateWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 px-6 rounded-xl transition-all text-sm flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4" />
                <span>واتساب مباشر</span>
              </a>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
