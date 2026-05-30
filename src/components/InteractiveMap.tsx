/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  MapPin, 
  Satellite, 
  Layers, 
  Compass, 
  Eye, 
  Activity, 
  Thermometer, 
  Droplets,
  Zap,
  Sliders,
  Maximize2
} from "lucide-react";

interface InteractiveMapProps {
  governorate: string;
  farmSize: number;
}

export default function InteractiveMap({ governorate, farmSize }: InteractiveMapProps) {
  // Layers active toggles
  const [showSensors, setShowSensors] = useState(true);
  const [showMachinery, setShowMachinery] = useState(true);
  const [showProblemZones, setShowProblemZones] = useState(true);
  const [showWaterLines, setShowWaterLines] = useState(true);
  
  // Satellite and NDVI settings
  const [activeLayer, setActiveLayer] = useState<"standard" | "satellite" | "ndvi">("ndvi");
  const [ndviSliderVal, setNdviSliderVal] = useState(82); // 0 to 100 density slider
  const [selectedSector, setSelectedSector] = useState<string | null>("القطاع أ-2 (قمح مميز)");

  // Mock sectors details
  const sectors = [
    { id: "s1", name: "القطاع أ-1 (طماطم)", dichte: 85, color: "fill-emerald-800", stroke: "stroke-emerald-600", note: "صحة مثالية - ري ممتاز بالتنقيط" },
    { id: "s2", name: "القطاع أ-2 (قمح مميز)", dichte: 94, color: "fill-emerald-900/90", stroke: "stroke-emerald-500", note: "طرد السنابل - تتبع نتروجين نشط" },
    { id: "s3", name: "القطاع ب-1 (بطاطس سبونتا)", dichte: 70, color: "fill-green-700/80", stroke: "stroke-emerald-400", note: "إنضاد الدرنات - فحص دوري للآفات" },
    { id: "s4", name: "القطاع ب-2 (منطقة جافة مؤقتاً)", dichte: 35, color: "fill-amber-600/40", stroke: "stroke-amber-500", note: "تنبيه رطوبة منخفضة! ري موجه تالياً" },
    { id: "s5", name: "القطاع ج-3 (بقعة إصابة فطرية)", dichte: 18, color: "fill-red-600/30", stroke: "stroke-red-600 animate-pulse", note: "إنذار: اشتباه لفحة أوراق فطرية" },
  ];

  const getNdviColor = (val: number) => {
    if (val > 80) return "text-emerald-500 font-bold";
    if (val > 50) return "text-amber-500 font-bold";
    return "text-red-500 font-bold";
  };

  const getNdviStatusText = (val: number) => {
    if (val > 80) return "كثافة ممتازة وخضرة مستقرة (عقد ثمار كامل)";
    if (val > 50) return "إجهاد رطائي خفيف - تربة رملية عطشة";
    return "جفاف مستديم أو حصاد تام للقطاع";
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" dir="rtl">
      
      {/* 2/3 COLUMN: Interactive SVG GIS Canvas Map */}
      <div className="lg:col-span-2 bg-white rounded-3xl border border-gray-100 p-5 shadow-sm flex flex-col justify-between">
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-gray-100 pb-3 mb-4">
            <div>
              <h3 className="font-extrabold text-base text-[#064E3B] flex items-center gap-2">
                <Satellite className="w-5 h-5 text-[#059669]" />
                <span>الرصد الكهرومغناطيسي وفحص الـ NDVI الرقمي</span>
              </h3>
              <p className="text-[11px] text-gray-500">
                موقع المزرعة الذكية - محافظة {governorate} • كود المسح المصري GIS-3000
              </p>
            </div>

            {/* Render Switch standard / Satellite / NDVI layer tab */}
            <div className="flex bg-gray-100 rounded-xl p-0.5 max-sm:w-full">
              <button
                onClick={() => setActiveLayer("standard")}
                className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-bold transition-all ${
                  activeLayer === "standard" ? "bg-white text-[#064E3B] shadow-sm" : "text-gray-500 hover:text-gray-700"
                }`}
              >
                مخطط زراعي
              </button>
              <button
                onClick={() => setActiveLayer("satellite")}
                className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-bold transition-all ${
                  activeLayer === "satellite" ? "bg-white text-[#064E3B] shadow-sm" : "text-gray-500 hover:text-gray-700"
                }`}
              >
                قمر صناعي
              </button>
              <button
                onClick={() => setActiveLayer("ndvi")}
                className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-bold transition-all ${
                  activeLayer === "ndvi" ? "bg-white text-[#064E3B] shadow-sm" : "text-gray-500 hover:text-gray-700"
                }`}
              >
                NDVI الطيفي
              </button>
            </div>
          </div>

          {/* Interactive controls overlays */}
          <div className="flex flex-wrap gap-2 mb-3">
            <button
              onClick={() => setShowSensors(!showSensors)}
              className={`py-1 px-2.5 rounded-lg text-[10px] font-bold border transition-colors flex items-center gap-1 ${
                showSensors ? "bg-emerald-550 bg-[#059669]/10 text-[#064E3B] border-[#059669]" : "bg-white text-gray-400 border-gray-200"
              }`}
            >
              <Droplets className="w-3.5 h-3.5" />
              <span>مجسات الـ IoT الكهرومغناطيسية</span>
            </button>

            <button
              onClick={() => setShowMachinery(!showMachinery)}
              className={`py-1 px-2.5 rounded-lg text-[10px] font-bold border transition-colors flex items-center gap-1 ${
                showMachinery ? "bg-[#F59E0B]/10 text-amber-800 border-[#F59E0B]" : "bg-white text-gray-400 border-gray-200"
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              <span>تتبع الجرارات الزراعية الذكية</span>
            </button>

            <button
              onClick={() => setShowProblemZones(!showProblemZones)}
              className={`py-1 px-2.5 rounded-lg text-[10px] font-bold border transition-colors flex items-center gap-1 ${
                showProblemZones ? "bg-red-50 text-red-700 border-red-200" : "bg-white text-gray-400 border-gray-200"
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>بقاع الإصابة النشطة</span>
            </button>

            <button
              onClick={() => setShowWaterLines(!showWaterLines)}
              className={`py-1 px-2.5 rounded-lg text-[10px] font-bold border transition-colors flex items-center gap-1 ${
                showWaterLines ? "bg-blue-50 text-blue-700 border-blue-200" : "bg-white text-gray-400 border-gray-200"
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              <span>مسارات ترع الري الحديثة</span>
            </button>
          </div>
        </div>

        {/* MAP STAGE AND VECTOR CANVAS */}
        <div className="relative bg-gradient-to-br from-emerald-50 to-green-100 rounded-2xl h-[330px] border border-gray-100 flex items-center justify-center overflow-hidden select-none outline-none">
          {activeLayer === "satellite" && (
            <img 
              src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1000&auto=format&fit=crop" 
              alt="Satellite Farm Map"
              className="absolute inset-0 w-full h-full object-cover opacity-90 blur-[1px] mix-blend-multiply" 
            />
          )}

          {activeLayer === "ndvi" && (
            <div className="absolute inset-0 bg-gradient-to-tr from-emerald-950/20 via-green-800/10 to-transparent z-0 pointer-events-none" />
          )}

          {/* SVG Vector Drawing */}
          <svg viewBox="0 0 800 500" className="w-full h-full p-4 z-10">
            {/* Outline Grid pattern */}
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(0,100,0,0.06)" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />

            {/* Water Canal Path if active */}
            {showWaterLines && (
              <path 
                d="M 10 50 L 250 150 Q 500 200 650 100 T 790 320" 
                fill="none" 
                stroke="#2563EB" 
                strokeWidth="8" 
                strokeLinecap="round"
                className="opacity-80 animate-pulse"
              />
            )}

            {/* Sector Polygons */}
            {sectors.map((s) => {
              // Custom interactive plot bounds
              let d = "";
              if (s.id === "s1") d = "M 50,110 L 280,110 L 220,290 L 50,290 Z";
              if (s.id === "s2") d = "M 290,110 L 550,110 L 490,290 L 230,290 Z";
              if (s.id === "s3") d = "M 560,110 L 740,110 L 710,290 L 500,290 Z";
              if (s.id === "s4") d = "M 50,300 L 440,300 L 410,480 L 50,480 Z";
              if (s.id === "s5") d = "M 450,300 L 710,300 L 680,480 L 420,480 Z";

              const isActive = selectedSector === s.name;
              
              // Color calculation depending on passive NDVI slider value
              let fillColor = s.color;
              if (activeLayer === "ndvi") {
                if (s.id === "s4") {
                  fillColor = ndviSliderVal > 60 ? "fill-amber-500/50" : "fill-amber-600/80";
                } else if (s.id === "s5") {
                  fillColor = "fill-red-600/50";
                } else {
                  fillColor = ndviSliderVal > 75 ? "fill-emerald-800" : "fill-emerald-600/60";
                }
              }

              return (
                <path
                  key={s.id}
                  d={d}
                  onClick={() => setSelectedSector(s.name)}
                  className={`cursor-pointer transition-all duration-300 ${fillColor} ${s.stroke} ${
                    isActive ? "stroke-white stroke-[4px] shadow-2xl filter drop-shadow-md brightness-110" : "stroke-current stroke-2 hover:opacity-90"
                  }`}
                />
              );
            })}

            {/* IoT Sensor Blinking Hot Nodes */}
            {showSensors && (
              <g>
                {/* Node 1 */}
                <circle cx="160" cy="200" r="10" className="fill-blue-500/20 animate-ping" />
                <circle cx="160" cy="200" r="6" className="fill-blue-600 stroke-white stroke-2 cursor-pointer" />
                {/* Node 2 */}
                <circle cx="390" cy="200" r="10" className="fill-emerald-500/20 animate-ping" />
                <circle cx="390" cy="200" r="6" className="fill-emerald-600 stroke-white stroke-2 cursor-pointer" />
                {/* Node 3 */}
                <circle cx="620" cy="200" r="10" className="fill-blue-500/20 animate-ping" />
                <circle cx="620" cy="200" r="6" className="fill-blue-600 stroke-white stroke-2 cursor-pointer" />
                {/* Node 4 */}
                <circle cx="210" cy="400" r="10" className="fill-amber-500/20 animate-ping" />
                <circle cx="210" cy="400" r="6" className="fill-amber-500 stroke-white stroke-2 cursor-pointer" />
                {/* Node 5 */}
                <circle cx="580" cy="400" r="10" className="fill-red-500/20 animate-ping" />
                <circle cx="580" cy="400" r="6" className="fill-red-600 stroke-white stroke-2 cursor-pointer" />
              </g>
            )}

            {/* Smart Tractor Machinery locations */}
            {showMachinery && (
              <g>
                <circle cx="300" cy="220" r="12" className="fill-amber-500 text-amber-950 font-black cursor-pointer" />
                <path d="M 296,215 L 304,215 L 300,225 Z" fill="#064E3B" />
                <text x="315" y="224" className="fill-slate-900 font-bold text-[10px] bg-white text-right">محل الجرار #2</text>
              </g>
            )}

            {/* Sector Texts Map Overlay */}
            <text x="110" y="220" className="fill-white font-extrabold text-[11px] drop-shadow">أ-1</text>
            <text x="350" y="220" className="fill-white font-extrabold text-[11px] drop-shadow">أ-2</text>
            <text x="590" y="220" className="fill-white font-extrabold text-[11px] drop-shadow">ب-1</text>
            <text x="180" y="410" className="fill-white font-extrabold text-[11px] drop-shadow">ب-2</text>
            <text x="550" y="410" className="fill-white font-extrabold text-[11px] drop-shadow">ج-3</text>
          </svg>

          {/* Map Compass direction pointer */}
          <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-xl border border-gray-100 flex items-center gap-1.5 text-[10px] font-bold text-gray-700 shadow-sm">
            <Compass className="w-3.5 h-3.5 text-[#059669] animate-spin-slow" />
            <span>محاذاة الشمال الجغرافي</span>
          </div>

          <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-sm p-3 rounded-xl border border-gray-100 shadow-sm text-right text-[10px] leading-tight space-y-1">
            <div className="font-bold text-[#064E3B]">مفتاح اللوحة الطيفية:</div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 bg-emerald-700 rounded-sm inline-block"></span>
              <span>مساحة بالغة الخضرة (NDVI: 0.9)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 bg-amber-505 bg-amber-400 rounded-sm inline-block"></span>
              <span>رطوبة منخفضة/صخرية (NDVI: 0.4)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 bg-red-500 rounded-sm inline-block"></span>
              <span>بقع ذبول أو خمول أرضي (NDVI: 0.1)</span>
            </div>
          </div>
        </div>

        {/* BOTTOM TIMELINE AND NDVI SLIDER (only for NDVI layer) */}
        {activeLayer === "ndvi" && (
          <div className="bg-[#F0F4F0] p-4 rounded-2xl border border-gray-100 mt-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-extrabold text-[#064E3B] flex items-center gap-1.5">
                <Sliders className="w-4 h-4 text-[#059669]" />
                <span>محاكاة تغير الكثافة الخضرية (شهر مايو ٢٠٢٦)</span>
              </span>
              <span className={`text-xs ${getNdviColor(ndviSliderVal)}`}>
                معدل المحصول الإجمالي: {ndviSliderVal}%
              </span>
            </div>

            <input
              type="range"
              min="0"
              max="100"
              value={ndviSliderVal}
              onChange={(e) => setNdviSliderVal(parseInt(e.target.value))}
              className="w-full accent-[#059669] bg-gray-300 h-1.5 rounded-lg appearance-none cursor-pointer"
            />
            
            <div className="flex justify-between text-[11px] text-gray-500 mt-2 font-medium">
              <span>١ مايو (بداية النمو)</span>
              <span className="font-bold text-gray-700">{getNdviStatusText(ndviSliderVal)}</span>
              <span>٣٠ مايو (عشية الحصاد)</span>
            </div>
          </div>
        )}
      </div>

      {/* 1/3 COLUMN: Detailed Sector Analysis Card */}
      <div className="bg-white rounded-3xl border border-gray-100 p-5 shadow-sm flex flex-col justify-between">
        <div>
          <h3 className="font-extrabold text-base text-[#064E3B] border-b border-gray-100 pb-3 mb-4 flex items-center gap-2">
            <Activity className="w-5 h-5 text-[#F59E0B]" />
            <span>تحليلات القطاع الكهرومغناطيسية الزراعية</span>
          </h3>

          {selectedSector ? (
            <div className="space-y-4">
              <div className="bg-[#064E3B] text-white p-4 rounded-2xl relative overflow-hidden">
                <div className="absolute top-2 left-2 text-[#F59E0B]">
                  <Satellite className="w-4 h-4" />
                </div>
                <div className="text-[10px] text-emerald-300 font-bold">الاسم القومي للقطاع النشط:</div>
                <div className="text-sm font-extrabold mt-1">{selectedSector}</div>
                <p className="text-[10px] text-white/70 mt-3 leading-relaxed">
                  يتم سحب إشارات التربة اللاسلكية بشكل دوري كل دقيقتين بواسطة الأقمار الصناعية لوزارة الزراعة.
                </p>
              </div>

              {/* Status and metadata lists */}
              <div className="space-y-3">
                <div className="flex justify-between items-center p-2.5 bg-gray-550 bg-slate-50 rounded-xl">
                  <span className="text-xs text-gray-500 font-bold">الحالة الإرشادية الحالية:</span>
                  <span className="text-xs font-bold text-[#064E3B]">
                    {sectors.find(s => s.name === selectedSector)?.note || "مثالية ومستقرة"}
                  </span>
                </div>

                <div className="flex justify-between items-center p-2.5 bg-slate-50 rounded-xl">
                  <span className="text-xs text-gray-500 font-bold">مؤشر NDVI الطيفي الفعلي:</span>
                  <span className="text-xs font-mono font-bold text-[#059669]">
                    0.{sectors.find(s => s.name === selectedSector)?.dichte || 80} μm
                  </span>
                </div>

                <div className="flex justify-between items-center p-2.5 bg-slate-50 rounded-xl">
                  <span className="text-xs text-gray-500 font-bold">مساحة القطاع التقريبية:</span>
                  <span className="text-xs font-bold text-gray-800">
                    {Math.round(farmSize / 4)} فدان
                  </span>
                </div>

                <div className="flex justify-between items-center p-2.5 bg-slate-50 rounded-xl">
                  <span className="text-xs text-gray-500 font-bold">نوع نظام الري المعتمد:</span>
                  <span className="text-xs font-bold text-[#064E3B]">
                    ري ذكي بالتنقيط (توفير ٤٠٪ ماء)
                  </span>
                </div>
              </div>

              {/* Real-time sensory stats */}
              <div className="border border-emerald-50 bg-[#F0F4F0]/60 p-4 rounded-2xl">
                <div className="text-xs font-bold text-[#064E3B] mb-3">بيانات محطة الاسترجاع:</div>
                <div className="grid grid-cols-2 gap-2 text-right">
                  <div className="bg-white p-2.5 rounded-xl border border-gray-100 flex items-center justify-between">
                    <div>
                      <div className="text-[10px] text-gray-400">الرطوبة</div>
                      <div className="text-xs font-extrabold text-blue-700">42 %</div>
                    </div>
                    <Droplets className="w-3.5 h-3.5 text-blue-600" />
                  </div>

                  <div className="bg-white p-2.5 rounded-xl border border-gray-100 flex items-center justify-between">
                    <div>
                      <div className="text-[10px] text-gray-400">حرارة التربة</div>
                      <div className="text-xs font-extrabold text-amber-700">26.4° م</div>
                    </div>
                    <Thermometer className="w-3.5 h-3.5 text-amber-600" />
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-20 text-xs text-gray-400">
              يرجى النقر على أي قطاع ملون في الخريطة لعرض قراءات القمر الصناعي ومجسات الـ IoT المتعلقة به.
            </div>
          )}
        </div>

        {/* Legend metadata */}
        <div className="mt-6 border-t border-gray-100 pt-4 text-right">
          <div className="text-[11px] text-gray-400 leading-relaxed font-normal">
            * يتم تحديث هذه الخرائط بالتعاون مع <strong className="text-gray-600">الهيئة المصرية القومية للاستشعار عن بعد وعلوم الفضاء (NARSS)</strong> لتعزيز السيادة الزراعية التقنية.
          </div>
        </div>

      </div>

    </div>
  );
}
