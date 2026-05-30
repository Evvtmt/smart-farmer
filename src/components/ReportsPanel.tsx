/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  FileText, 
  Download, 
  Check, 
  ShieldCheck, 
  Activity, 
  AlertCircle, 
  Table,
  Cpu
} from "lucide-react";

interface ReportsProps {
  userGovernorate: string;
  userName: string;
  farmSize: number;
}

export default function ReportsPanel({ userGovernorate, userName, farmSize }: ReportsProps) {
  const [activeReportType, setActiveReportType] = useState<"daily" | "water" | "financial" | "crop">("daily");
  const [showExportModal, setShowExportModal] = useState(false);
  const [exportFormat, setExportFormat] = useState<"pdf" | "excel">("pdf");
  
  // Handlers
  const handleExportTrigger = (format: "pdf" | "excel") => {
    setExportFormat(format);
    setShowExportModal(true);
    // Simulate closure
    setTimeout(() => {
      setShowExportModal(false);
    }, 3800);
  };

  return (
    <div className="space-y-6 text-right" dir="rtl">
      
      {/* 2026 MINISTRY BANNER COMPONENT */}
      <div className="bg-white border border-gray-100 rounded-3xl p-5 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-xs bg-[#064E3B]/10 text-[#064E3B] px-3 py-1 rounded-full font-bold">
              مصلحة الإحصاء والائتمان الزراعي بمصر
            </span>
            <h3 className="text-lg font-black text-[#064E3B] mt-2 mb-1">وحدة المراقبة وتقييم حيوية التربة والميزانية</h3>
            <p className="text-xs text-gray-400">
              تقرير فحص معتمد رقمى للقطاع الزراعي في محافظة {userGovernorate} صمم وطور بواسطة المهندس {userName}.
            </p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => handleExportTrigger("pdf")}
              className="py-2.5 px-4 bg-[#064E3B] hover:bg-[#059669] text-white font-bold rounded-xl text-xs transition-colors cursor-pointer flex items-center gap-1.5 shadow-sm"
            >
              <FileText className="w-4 h-4 text-[#F59E0B]" />
              <span>تصدير مسودة PDF</span>
            </button>
            <button
              onClick={() => handleExportTrigger("excel")}
              className="py-2.5 px-4 bg-[#F59E0B] hover:bg-amber-600 text-slate-900 font-bold rounded-xl text-xs transition-colors cursor-pointer flex items-center gap-1.5 shadow-sm"
            >
              <Table className="w-4 h-4" />
              <span>تصدير ورقة Excel</span>
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

        {/* 1/4 COLUMN: Template Selector Tabs */}
        <div className="lg:col-span-1 space-y-3">
          {[
            { id: "daily", name: "التقرير الإرشادى اليومى الشامل", desc: "نبذة عن الطقس والموقع والموجات الحارة الفورية" },
            { id: "water", name: "جدول الموارد وموازنات مياه الري", desc: "مستويات المياه بالترع ونسب التبخر والتشبع" },
            { id: "financial", name: "تقرير حساب الـ ROI والتدفق المالي", desc: "أجور عمالة، مبيدات، أسمدة وعائد التوريد للصومعة" },
            { id: "crop", name: "تقرير NDVI وصحة القياس الأحيائي", desc: "خلو من البقع، تطور سنابل القمح، نمو البطاطس" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveReportType(item.id as any)}
              className={`w-full text-right p-4 rounded-2xl border transition-all cursor-pointer ${
                activeReportType === item.id 
                  ? "bg-[#064E3B] border-[#064E3B] text-white shadow-md shadow-emerald-950/10" 
                  : "bg-white border-gray-100 text-gray-700 hover:bg-slate-50"
              }`}
            >
              <span className={`text-xs font-black block ${activeReportType === item.id ? "text-white" : "text-[#064E3B]"}`}>
                {item.name}
              </span>
              <p className={`text-[10px] mt-1.5 ${activeReportType === item.id ? "text-emerald-100/80" : "text-gray-400"}`}>
                {item.desc}
              </p>
            </button>
          ))}
        </div>

        {/* 3/4 COLUMN: Document Worksheet View */}
        <div className="lg:col-span-3 bg-white border border-gray-150 rounded-3xl p-6 shadow-sm space-y-6">
          
          {/* Certificate Header Stamp */}
          <div className="flex justify-between items-center pb-4 border-b border-gray-100">
            <div>
              <div className="text-xs text-gray-400 font-bold">المنصة الذكية الموحدة للمزارع المصري</div>
              <div className="text-sm font-extrabold text-[#064E3B] mt-0.5">مؤشرات ربع سنوية لإدارة المنشآت الزراعية</div>
            </div>
            <div className="text-[10px] bg-slate-100 text-[#064E3B] rounded-lg px-2.5 py-1 font-bold">
              تاريخ إصدار المستند: ٣٠ مايو ٢٠٢٦
            </div>
          </div>

          {/* Render Daily Report */}
          {activeReportType === "daily" && (
            <div className="space-y-4">
              <h4 className="font-extrabold text-sm text-[#064E3B] flex items-center gap-1.5">
                <Activity className="w-4 h-4 text-[#F59E0B]" />
                <span>الجريدة اليومية التفصيلية لقطاع دمنهور والبحيرة</span>
              </h4>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="bg-slate-50 p-3.5 rounded-2xl border border-gray-100 text-right">
                  <span className="text-[10px] text-gray-450 text-gray-400 font-bold block">مجموع فدان المزرعة:</span>
                  <span className="text-base font-extrabold text-[#064E3B] block mt-1">{farmSize} فدان</span>
                </div>
                <div className="bg-slate-50 p-3.5 rounded-2xl border border-gray-100 text-right">
                  <span className="text-[10px] text-gray-400 font-bold block">متوسط كفاءة التربة اليوم:</span>
                  <span className="text-base font-extrabold text-emerald-600 block mt-1">94 %</span>
                </div>
                <div className="bg-slate-50 p-3.5 rounded-2xl border border-gray-100 text-right">
                  <span className="text-[10px] text-gray-400 font-bold block">مجموع الجرارات النشطة بالـ GPS:</span>
                  <span className="text-base font-extrabold text-amber-600 block mt-1">٣ معدات ثقيلة</span>
                </div>
              </div>

              {/* Data Table */}
              <div className="border border-gray-150 rounded-2xl overflow-hidden shadow-inner">
                <table className="w-full text-xs text-right">
                  <thead className="bg-gray-100 text-gray-700 font-bold">
                    <tr>
                      <th className="p-3">نوع المحصول التابع لـ {userGovernorate}</th>
                      <th className="p-3">المساحة المزروعة لغاية اليوم</th>
                      <th className="p-3">الرطوبة الوسطية المقاسة</th>
                      <th className="p-3">مرحلة تطور السنابل والأفرع</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-150">
                    <tr className="hover:bg-slate-50">
                      <td className="p-3 font-bold text-[#064E3B]">قمح سدس ١٤ بلدي</td>
                      <td className="p-3">٥٠ فدان جاري استيراد الحصاد له</td>
                      <td className="p-3 font-mono text-blue-600">72 %</td>
                      <td className="p-3">مرحلة طرد السنابل (متقدم)</td>
                    </tr>
                    <tr className="hover:bg-slate-50">
                      <td className="p-3 font-bold text-[#064E3B]">بطاطس سبونتا مستوردة</td>
                      <td className="p-3">٣٠ فدان خنادق مبطنة بالصوبة</td>
                      <td className="p-3 font-mono text-blue-600">58 %</td>
                      <td className="p-3">مرحلة حجم الدرنات الأوجية</td>
                    </tr>
                    <tr className="hover:bg-slate-50">
                      <td className="p-3 font-bold text-[#064E3B]">طماطم هجين بحثي مصري</td>
                      <td className="p-3">١٥ فدان ري تنقيط زراعي</td>
                      <td className="p-3 font-mono text-amber-600">42 % (منخفض)</td>
                      <td className="p-3">مرحلة العقد والتزهير وتتبع اللفحة</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Render Water Report */}
          {activeReportType === "water" && (
            <div className="space-y-4">
              <h4 className="font-extrabold text-sm text-blue-800 flex items-center gap-1.5">
                <Check className="w-4 h-4 text-blue-600" />
                <span>تدفقات المياه وحجم الصرف والري المحايد</span>
              </h4>

              <div className="p-4 bg-blue-50/40 rounded-2xl border border-blue-200 text-xs text-blue-900 leading-relaxed font-medium">
                توصية المهندس إبراهيم: لقد حفظ نظام الكارت المائي للفلاح ما يقارب <strong>٢٨٪ من مياه النيل</strong> المهدرة بالمقارنة مع أساليب الغمر التقليدية الجائرة، بفضل مصفوفة الاستشعار الرقمية والري الموجه.
              </div>

              {/* Data Table */}
              <div className="border border-gray-150 rounded-2xl overflow-hidden">
                <table className="w-full text-xs text-right">
                  <thead className="bg-blue-100/50 text-blue-950 font-bold">
                    <tr>
                      <th className="p-3">البحر الترعي / المنبع المائي</th>
                      <th className="p-3">سعة السحب الحركى بالترعة</th>
                      <th className="p-3">نوع تقنية التوزيع الأرضي</th>
                      <th className="p-3">مستويات الوفر الاقتصادي المترصد</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-150 text-gray-700">
                    <tr className="hover:bg-slate-50">
                      <td className="p-3 font-bold text-[#064E3B]">ترعة المحمودية بالدلتا</td>
                      <td className="p-3">٣٤،٠٠٠ لتر مكعب لليوم</td>
                      <td className="p-3">ري بالتنقيط قطر ١٦ مم الحديث</td>
                      <td className="p-3 font-bold text-emerald-600">تحسين +٣٢٪ وفر مائي</td>
                    </tr>
                    <tr className="hover:bg-slate-50">
                      <td className="p-3 font-bold text-[#064E3B]">بئر جوفي عمومي بالفيوم</td>
                      <td className="p-3">١٢،٠٠٠ لتر للتبريد اليومي</td>
                      <td className="p-3">ري محوري pivot فالي ٩٥٠٠</td>
                      <td className="p-3 font-bold text-emerald-600">وفر مستمر ومجرب +١٥٪</td>
                    </tr>
                    <tr className="hover:bg-slate-50">
                      <td className="p-3 font-bold text-[#064E3B]">ترعة الشيخ زايد بتوشكى</td>
                      <td className="p-3">٨5،٠٠٠ لتر مكعب بالجنوب الصحراوي</td>
                      <td className="p-3">ري كهرومغناطيسي لزيادة التخزين</td>
                      <td className="p-3 font-bold text-emerald-600">تنميط مثالي +٢٠٪ وفر</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Render Financial ROI */}
          {activeReportType === "financial" && (
            <div className="space-y-4">
              <h4 className="font-extrabold text-sm text-[#064E3B] flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-[#F59E0B]" />
                <span>إجمالي المصاريف والمردود المالي المائي والاستصلاح</span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-emerald-50/50 border border-emerald-100 p-4 rounded-xl">
                  <span className="text-[10px] text-gray-500 block font-bold">إجمالي التدفق الوارد (الإيرادات والأرباح):</span>
                  <span className="text-xl font-black text-emerald-700 mt-1 block">٤٧٤,٠٠٠ جنيه مصري</span>
                </div>
                <div className="bg-red-50/50 border border-red-100 p-4 rounded-xl">
                  <span className="text-[10px] text-gray-500 block font-bold">إجمالي المصروفات التشغيلية والعمالة:</span>
                  <span className="text-xl font-black text-red-700 mt-1 block">٨٣,٠٠٠ جنيه مصري</span>
                </div>
              </div>

              <div className="border border-gray-150 rounded-2xl overflow-hidden mt-4">
                <table className="w-full text-xs text-right">
                  <thead className="bg-[#064E3B]/5 font-bold text-[#064E3B]">
                    <tr>
                      <th className="p-3">البند المالي المنصرف والمستلم</th>
                      <th className="p-3">الفئة والتصنيف الداخلي المالي</th>
                      <th className="p-3">المبلغ الصافي الحقيقي للعملية</th>
                      <th className="p-3">الترتيب والحالة الاقتصادية</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-150 text-gray-700">
                    <tr>
                      <td className="p-3 font-bold">وزارة التموين (توريد قمح مالي)</td>
                      <td className="p-3">إيرادات توريد الصومعة الرئيسية</td>
                      <td className="p-3 text-emerald-600 font-bold">+٣٢٠،٠٠٠ ج.م</td>
                      <td className="p-3 font-bold text-emerald-600">مقبول ومودع تام</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold">أجور وربح فحص لبطاطس سبونتا</td>
                      <td className="p-3">مصروفات تشغيلية والفرز اليدوي</td>
                      <td className="p-3 text-red-600 font-bold">-١٨،٠٠٠ ج.م</td>
                      <td className="p-3 text-red-650 text-red-600">منصرف رواتب</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold">شراء أسمدة ومخصبات عملاقة</td>
                      <td className="p-3">مصروف شراء مبيد فوسفاتي وبوتاسي</td>
                      <td className="p-3 text-red-650 text-red-600 font-bold">-٦٥،٠٠٠ ج.م</td>
                      <td className="p-3">مشتريات مستدامة رئيسية</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Render Crop biometrics */}
          {activeReportType === "crop" && (
            <div className="space-y-4">
              <h4 className="font-extrabold text-sm text-[#064E3B] flex items-center gap-1.5">
                <Cpu className="w-4 h-4 text-[#F59E0B]" />
                <span>القياس الأحيائي ومؤشر الكثافة الخضرية الفضائية</span>
              </h4>

              <div className="p-4 bg-orange-50/50 rounded-2xl border border-orange-200 text-xs text-orange-950 leading-relaxed">
                أنموذج تتبع البثور: بناء على قياسات NDVI ومصفوفات الأشعة تحت الحمراء، ترتفع مؤشر الخضرة لقمح سدس ١٤ بمدينة الزقازيق ودمنهور لتصل ذروتها التاريخية لنسبة <strong>٩٤٪ هذا العام</strong> بفضل انتظام الري.
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 p-4 rounded-xl text-center border">
                  <span className="text-[10px] text-gray-400 font-bold block">معدل خلو الحقل من الآفات:</span>
                  <span className="text-xl font-bold text-emerald-600 mt-1 block">٩٦ % مبارك بغير حشرات</span>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl text-center border">
                  <span className="text-[10px] text-gray-400 font-bold block">العائد الإنتاجي الإجمالي المتوقع:</span>
                  <span className="text-xl font-bold text-[#064E3B] mt-1 block">٢٤ أردب لكل فدان</span>
                </div>
              </div>
            </div>
          )}

          {/* Verification stamp by Engineer Ebrahim */}
          <div className="flex justify-between items-center border-t border-gray-150 pt-5 text-xs text-gray-400 font-bold flex-col sm:flex-row gap-3">
            <div>
              تمت معالجة والتحقق من صحة الجداول الرقمية زراعياً بواسطة المهندس <strong className="text-gray-600">{userName}</strong>
            </div>

            <div className="text-[10px] border border-emerald-300 rounded-xl px-3 py-1 bg-emerald-50 text-[#064E3B] font-extrabold">
              أمن وطني مشدد ومؤكد
            </div>
          </div>

        </div>

      </div>

      {/* EXPORTING PROGRESS POPUP MODAL */}
      {showExportModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="w-full max-w-sm bg-white rounded-3xl p-6 text-center shadow-2xl border border-emerald-50 relative overflow-hidden">
            <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-emerald-500 through-amber-500 to-emerald-500" />
            
            <div className="w-16 h-16 rounded-full bg-emerald-550 bg-[#059669]/10 text-[#064E3B] flex items-center justify-center mx-auto mb-4 animate-bounce">
              <ShieldCheck className="w-8 h-8 text-[#059669]" />
            </div>

            <h3 className="font-extrabold text-[#064E3B] text-sm mb-1.5">جارٍ معالجة وتصدير المستند الزراعي</h3>
            <p className="text-[11px] text-gray-400 mb-4 leading-relaxed">
              يقوم مخدم المنصة الوطنية بتطوير وتشفير الجدول الزراعي وتوقيع المهندس إبراهيم بصيغة الكرت الذكي للفلاح المصري.
            </p>

            <div className="w-full bg-gray-100 h-1 rounded-full overflow-hidden mb-3">
              <div className="h-full bg-gradient-to-r from-[#059669] to-[#F59E0B] rounded-full animate-pulse-slow w-[88%]" />
            </div>

            <span className="text-[10px] text-gray-400 flex items-center justify-center gap-1 font-mono font-bold">
              <AlertCircle className="w-3.5 h-3.5 text-amber-500 shrink-0" />
              <span>جاري تحميل {exportFormat === "pdf" ? ".pdf" : ".xlsx"} في الخلفية...</span>
            </span>
          </div>
        </div>
      )}

    </div>
  );
}
