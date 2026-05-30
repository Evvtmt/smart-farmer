/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { User } from "../types";
import { EgyptGovernorates } from "../data";
import { Sprout, Phone, ShieldCheck, Mail, ArrowRight, Check, AlertCircle } from "lucide-react";

interface AuthProps {
  onSuccess: (user: User) => void;
  onGoBack: () => void;
}

export default function Auth({ onSuccess, onGoBack }: AuthProps) {
  const [tab, setTab] = useState<"login" | "register" | "forgot">("login");
  const [role, setRole] = useState<"farmer" | "engineer" | "investor" | "manager">("farmer");
  
  // Input fields state
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [gov, setGov] = useState("الشرقية");
  const [size, setSize] = useState("25");
  const [password, setPassword] = useState("");
  
  // OTP Verification state
  const [showOtp, setShowOtp] = useState(false);
  const [otpCode, setOtpCode] = useState("");
  const [otpError, setOtpError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone) {
      setOtpError("يرجى إدخال رقم الهاتف المسجل في بنك الزراعة أو نقابة المهندسين");
      return;
    }
    // Launch simulated OTP verification screen
    setOtpError("");
    setShowOtp(true);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpCode === "2026") {
      // Create user details
      const userPayload: User = {
        name: name || (tab === "login" ? "المهندس إبراهيم" : "مزارع الدلتا الجديد"),
        email: email || "ebrahim@farmer.gov.eg",
        phone: phone || "01012345678",
        role: role,
        governorate: gov,
        farmSize: parseFloat(size) || 15,
      };
      onSuccess(userPayload);
    } else {
      setOtpError("رمز التحقق غير صحيح! (استخدم الرمز التجريبي 2026)");
    }
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMsg(`تم إرسال رابط إعادة تعيين كلمة المرور إلى هاتفك ${phone} والبريد الإلكتروني المذكور بنجاح.`);
    setTimeout(() => {
      setSuccessMsg("");
      setTab("login");
    }, 4500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-tr from-[#F0F4F0] via-white to-[#E6EFEA] flex items-center justify-center p-4 sm:p-6" dir="rtl">
      <div className="w-full max-w-xl bg-white rounded-3xl shadow-xl shadow-emerald-950/5 border border-emerald-50 overflow-hidden relative">
        {/* Visual ribbon header */}
        <div className="bg-[#064E3B] px-6 py-6 text-white text-center flex flex-col items-center select-none">
          <button 
            type="button" 
            onClick={onGoBack} 
            className="absolute top-4 right-4 text-white/70 hover:text-white flex items-center gap-1 text-xs bg-white/10 px-2.5 py-1 rounded-full cursor-pointer transition-colors"
          >
            <ArrowRight className="w-3.5 h-3.5" />
            <span>الرئيسية</span>
          </button>
          
          <div className="w-12 h-12 bg-[#059669] rounded-2xl flex items-center justify-center border-2 border-[#F59E0B] mb-2 shadow-md">
            <Sprout className="w-6 h-6 text-[#F59E0B]" />
          </div>
          <span className="text-[#F59E0B] font-bold text-lg tracking-wide uppercase">مُنصة المزارع الذكي</span>
          <p className="text-white/70 text-xs mt-1">المنصة القومية الموحدة لوزارة الزراعة واستصلاح الأراضي بمصر</p>
        </div>

        {/* Success alert message */}
        {successMsg && (
          <div className="m-4 p-3 bg-emerald-50 text-emerald-800 rounded-xl border border-emerald-200 text-xs flex gap-2 items-start">
            <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* OTP VERIFICATION VIEW (Active state overlay) */}
        {showOtp ? (
          <div className="p-6 sm:p-8">
            <h3 className="text-lg font-bold text-[#064E3B] mb-2 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#F59E0B]" />
              <span>التحقق الثنائي المشدد (OTP)</span>
            </h3>
            <p className="text-xs text-gray-500 mb-6 leading-relaxed">
              لائحة الأمن الزراعي السيبراني: قمنا بإرسال رسالة قصيرة SMS تحوي كود التحقق السري المؤقت المكون من 4 أرقام لهاتفك المتصل برابط الحماية الوطني.
            </p>

            <div className="bg-amber-50 rounded-2xl p-4 border border-amber-200 text-xs text-[#92400E] mb-6 shadow-sm flex flex-col gap-1">
              <div className="font-bold flex items-center gap-1.5 mb-1 text-amber-900">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>بروتوكول محاكاة النظام:</span>
              </div>
              <p>رمز المرور السري التجريبي المخصص لك للدخول الفوري هو: <strong className="text-lg font-mono text-[#064E3B] underline select-all">2026</strong></p>
              <p className="text-[10px] text-amber-800/80">يرجى كتابة هذا الرقم في المربع أدناه لإتمام تسجيل دخولك بدون هاتف فعلي.</p>
            </div>

            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5 text-right">أدخل كود التحقق المكون من 4 أرقام:</label>
                <input
                  type="text"
                  maxLength={4}
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value)}
                  placeholder="xxxx"
                  required
                  className="w-full text-center tracking-[1rem] font-mono font-extrabold text-2xl text-[#064E3B] py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#059669] focus:bg-white"
                />
              </div>

              {otpError && (
                <p className="text-xs text-red-600 font-semibold text-right flex items-center gap-1">
                  <span>⚠️</span> {otpError}
                </p>
              )}

              <div className="flex gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowOtp(false)}
                  className="flex-1 py-3 text-xs bg-gray-100 text-gray-700 font-bold rounded-xl hover:bg-gray-200 transition-colors cursor-pointer"
                >
                  تعديل البيانات
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 text-xs bg-gradient-to-r from-[#064E3B] to-[#059669] text-white font-bold rounded-xl hover:opacity-90 transition-all cursor-pointer shadow-md shadow-emerald-950/10"
                >
                  تأكيد الدخول الآمن
                </button>
              </div>
            </form>
          </div>
        ) : (
          /* REGULAR FORMS (TAB CONTROLLER) */
          <div className="p-6 sm:p-8">
            <div className="flex border-b border-gray-100 mb-6">
              <button
                onClick={() => { setTab("login"); setOtpError(""); }}
                className={`flex-1 pb-3 text-xs font-bold transition-all ${
                  tab === "login"
                    ? "text-[#064E3B] border-b-2 border-[#064E3B]"
                    : "text-gray-400 hover:text-gray-600"
                }`}
              >
                تسجيل الدخول
              </button>
              <button
                onClick={() => { setTab("register"); setOtpError(""); }}
                className={`flex-1 pb-3 text-xs font-bold transition-all ${
                  tab === "register"
                    ? "text-[#064E3B] border-b-2 border-[#064E3B]"
                    : "text-gray-400 hover:text-gray-600"
                }`}
              >
                إنشاء حساب مزارع/مستفيد
              </button>
            </div>

            {tab === "forgot" ? (
              /* FORGOT PASSWORD FORM */
              <form onSubmit={handleForgotSubmit} className="space-y-4">
                <h4 className="text-sm font-bold text-[#064E3B] text-right mb-1">استعادة كلمة المرور القومية</h4>
                <p className="text-xs text-gray-500 mb-4 text-right">أدخل رقم هاتفك المحمول، وسيقوم المخدم المركزي بمقاطعتك وإرسال الكود.</p>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1.5 text-right">رقم الهاتف المرتبط بالكارت الذكي:</label>
                  <div className="relative">
                    <Phone className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="010xxxxxxx"
                      required
                      className="w-full pl-3 pr-10 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#059669]"
                    />
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    type="submit"
                    className="flex-1 py-3 text-xs bg-[#064E3B] text-white font-bold rounded-xl hover:opacity-90 transition-colors cursor-pointer"
                  >
                    إرسال كود الاسترداد
                  </button>
                  <button
                    type="button"
                    onClick={() => setTab("login")}
                    className="flex-1 py-3 text-xs bg-gray-100 text-gray-700 font-bold rounded-xl hover:bg-gray-200 transition-colors cursor-pointer"
                  >
                    إلغاء
                  </button>
                </div>
              </form>
            ) : (
              /* LOGIN & REGISTER FORMS */
              <form onSubmit={handleAuthSubmit} className="space-y-4">
                {/* ROLE PICKER */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-2 text-right">صفتك الزراعية / دورك بالمنصة:</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {[
                      { id: "farmer", name: "مزارع مستقل" },
                      { id: "engineer", name: "مهندس استشاري" },
                      { id: "investor", name: "مستثمر زراعي" },
                      { id: "manager", name: "رئيس تعاونية" },
                    ].map((r) => (
                      <button
                        type="button"
                        key={r.id}
                        onClick={() => setRole(r.id as any)}
                        className={`py-2 px-1.5 text-xs rounded-xl border font-medium text-center transition-all cursor-pointer ${
                          role === r.id
                            ? "bg-[#064E3B]/5 border-[#064E3B] text-[#064E3B] font-bold ring-1 ring-[#064E3B]/10"
                            : "bg-white border-gray-200 text-gray-500 hover:bg-gray-50"
                        }`}
                      >
                        {r.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* NAME FIELD (only for Registration) */}
                {tab === "register" && (
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1 text-right">الاسم الثلاثي بالكامل (كما في كارت الفلاح):</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="الاسم الحقيقي باللغة العربية"
                      required
                      className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#059669]"
                    />
                  </div>
                )}

                {/* PHONE & EMAIL GRID */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1 text-right">رقم الهاتف المحمول:</label>
                    <div className="relative">
                      <Phone className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="01xxxxxxxxx"
                        required
                        className="w-full pl-3 pr-10 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#059669]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1 text-right">البريد الإلكتروني (اختياري):</label>
                    <div className="relative">
                      <Mail className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="username@example.com"
                        className="w-full pl-3 pr-10 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#059669]"
                      />
                    </div>
                  </div>
                </div>

                {/* GOVERNORATE & FARM SIZE GRID (only for Registration) */}
                {tab === "register" && (
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1 text-right">المحافظة التابع لها:</label>
                      <select
                        value={gov}
                        onChange={(e) => setGov(e.target.value)}
                        className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#059669]"
                      >
                        {EgyptGovernorates.map((g) => (
                          <option key={g} value={g}>{g}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1 text-right">مساحة الأرض (بالفدان):</label>
                      <input
                        type="number"
                        min={1}
                        value={size}
                        onChange={(e) => setSize(e.target.value)}
                        placeholder="مثال: 12"
                        className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#059669]"
                      />
                    </div>
                  </div>
                )}

                {/* PASSWORD FIELD */}
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="block text-xs font-bold text-gray-700 mb-0">كلمة المرور المشفرة:</label>
                    {tab === "login" && (
                      <button
                        type="button"
                        onClick={() => setTab("forgot")}
                        className="text-[10px] text-[#059669] hover:underline font-semibold"
                      >
                        نسيت كلمة المرور؟
                      </button>
                    )}
                  </div>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                    className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#059669]"
                  />
                </div>

                {/* SUBMIT BUTTON */}
                <button
                  type="submit"
                  className="w-full py-3 bg-[#064E3B] text-white font-bold rounded-xl hover:bg-emerald-900 transition-colors shadow-md shadow-emerald-900/15 cursor-pointer text-xs mt-2"
                >
                  {tab === "login" ? "تسجيل الدخول وإرسال OTP" : "تسجيل الحساب وتفعيل OTP"}
                </button>
              </form>
            )}
          </div>
        )}

        {/* Bottom micro branding message */}
        <div className="bg-gray-50/80 p-4 border-t border-gray-100 text-center text-[10px] text-gray-400">
          تصميم البنية التحتية البرمجية للمهندس <strong className="text-gray-500">إبراهيم</strong> • نقابة المهندسين ومطوري مصر الرقمية
        </div>
      </div>
    </div>
  );
}
