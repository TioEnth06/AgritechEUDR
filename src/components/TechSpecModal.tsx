import React, { useEffect, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  FileJson,
  Layers,
  ScanText,
  ShieldCheck,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { ASSET_IMAGES, FARM_PLOTS } from "../data/eudrData";
import type { Language, TechFeatureId } from "../types/eudr";
import {
  buildGeoJsonFeatureCollection,
  downloadGeoJsonFile,
  formatCoord6,
  normalizedVerticesToWgs84,
  validateEudrGeometry,
} from "../utils/geo";

interface TechSpecModalProps {
  isOpen: boolean;
  activeTech: TechFeatureId;
  lang: Language;
  onSelectTech: (tech: TechFeatureId) => void;
  onChangeLang: (lang: Language) => void;
  onClose: () => void;
  onOpenWorkspace: () => void;
}

export const TechSpecModal: React.FC<TechSpecModalProps> = ({
  isOpen,
  activeTech,
  lang,
  onSelectTech,
  onChangeLang,
  onClose,
  onOpenWorkspace,
}) => {
  const [validatorScenario, setValidatorScenario] = useState<
    "pass" | "small" | "overlap"
  >("pass");
  const [canopySlider, setCanopySlider] = useState<number>(52);
  const [satImgErr, setSatImgErr] = useState(false);
  const [docImgErr, setDocImgErr] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isId = lang === "id";
  const gayoPlot = FARM_PLOTS[0];
  const gayoRing = normalizedVerticesToWgs84(
    gayoPlot.initialVertices,
    gayoPlot.centerLng,
    gayoPlot.centerLat,
    gayoPlot.spanDeg
  );

  // Interactive geometry validator scenario
  const scenarioRing: [number, number][] =
    validatorScenario === "pass"
      ? gayoRing
      : validatorScenario === "small"
      ? [
          [96.8412, 4.6212],
          [96.8422, 4.6212],
          [96.8422, 4.6221],
          [96.8412, 4.6221],
          [96.8412, 4.6212],
        ]
      : [
          [96.841, 4.621],
          [96.8435, 4.6235],
          [96.8435, 4.621],
          [96.841, 4.6235],
          [96.841, 4.621],
        ];

  const report = validateEudrGeometry(
    scenarioRing,
    validatorScenario === "pass"
      ? 4.82
      : validatorScenario === "small"
      ? 2.15
      : 5.1
  );

  const tabs: Array<{ id: TechFeatureId; label: string; icon: React.ReactNode }> = [
    {
      id: "drone",
      label: isId ? "1. Segmentasi Drone" : "1. Drone Segmentation",
      icon: <Layers className="h-4 w-4" />,
    },
    {
      id: "validator",
      label: isId ? "2. Validator > 4 Ha" : "2. > 4 Ha Validator",
      icon: <ShieldCheck className="h-4 w-4" />,
    },
    {
      id: "ocr",
      label: isId ? "3. Legalitas OCR" : "3. Legality OCR",
      icon: <ScanText className="h-4 w-4" />,
    },
    {
      id: "satellite",
      label: isId ? "4. Skrining Satelit" : "4. Satellite Screening",
      icon: <SlidersHorizontal className="h-4 w-4" />,
    },
  ];

  const handleDownloadSample = () => {
    const fc = buildGeoJsonFeatureCollection([{ plot: gayoPlot, ring: gayoRing }]);
    downloadGeoJsonFile("AgriTrace_EUDR_Sample_Gayo_WGS84.geojson", fc);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Technical specifications"
    >
      <div
        className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <p className="text-xs font-semibold text-emerald-700">
              {isId ? "Spesifikasi Teknis Mesin AI" : "AI Engine Technical Specifications"}
            </p>
            <h3 className="text-lg font-bold text-[#0F291E]">
              {tabs.find((t) => t.id === activeTech)?.label}
            </h3>
          </div>
          <div className="flex items-center gap-2.5">
            <div className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs">
              <button
                type="button"
                onClick={() => onChangeLang("id")}
                className={`rounded-md px-2 py-1 font-semibold cursor-pointer ${
                  lang === "id" ? "bg-[#0F291E] text-white" : "text-slate-600"
                }`}
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => onChangeLang("en")}
                className={`rounded-md px-2 py-1 font-semibold cursor-pointer ${
                  lang === "en" ? "bg-[#0F291E] text-white" : "text-slate-600"
                }`}
              >
                EN
              </button>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={isId ? "Tutup modal" : "Close modal"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Tech Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-slate-200 bg-slate-50 px-6 py-3">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectTech(tab.id)}
              className={`inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                activeTech === tab.id
                  ? "bg-[#0F291E] text-white"
                  : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-100"
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Content Body */}
        <div className="overflow-y-auto p-6">
          {activeTech === "drone" && (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="space-y-4">
                <h4 className="text-base font-bold text-[#0F291E]">
                  {isId
                    ? "Format Masukan & Akurasi Geometri"
                    : "Input Formats & Geometric Accuracy"}
                </h4>
                <p className="text-sm leading-relaxed text-slate-600">
                  {isId
                    ? "Model segmentasi visi komputer mengenali batas parit drainase, barisan tanaman keras, dan jalan setapak kebun dari ortomosaik GeoTIFF maupun foto RGB drone standar."
                    : "Our computer vision segmentation detects drainage trenches, perennial crop rows, and farm access paths from GeoTIFF orthomosaics or standard RGB drone captures."}
                </p>

                <dl className="divide-y divide-slate-200 rounded-lg border border-slate-200 text-sm">
                  <div className="flex justify-between px-4 py-2.5">
                    <dt className="text-slate-500">{isId ? "Format Diterima" : "Accepted Formats"}</dt>
                    <dd className="font-mono font-medium text-slate-900">.geotiff, .tif, .jpg, .png</dd>
                  </div>
                  <div className="flex justify-between px-4 py-2.5">
                    <dt className="text-slate-500">{isId ? "Toleransi Galat Batas" : "Boundary Error Margin"}</dt>
                    <dd className="font-mono font-semibold text-emerald-700 tabular-nums">&lt; 2.0% IoU</dd>
                  </div>
                  <div className="flex justify-between px-4 py-2.5">
                    <dt className="text-slate-500">{isId ? "Sistem Koordinat" : "Coordinate System"}</dt>
                    <dd className="font-mono font-medium text-slate-900">WGS 84 (EPSG:4326)</dd>
                  </div>
                  <div className="flex justify-between px-4 py-2.5">
                    <dt className="text-slate-500">{isId ? "Presisi Desimal" : "Decimal Precision"}</dt>
                    <dd className="font-mono font-medium text-slate-900 tabular-nums">6 {isId ? "angka" : "digits"} (~11 cm)</dd>
                  </div>
                </dl>
              </div>

              <div className="flex flex-col justify-between rounded-lg border border-slate-200 bg-[#0F291E] p-4 text-white">
                <div>
                  <div className="mb-2 flex items-center justify-between text-xs text-emerald-300">
                    <span>{isId ? "Contoh Struktur Koordinat Poligon" : "Sample Polygon Coordinate Array"}</span>
                    <span className="font-mono">RFC 7946</span>
                  </div>
                  <pre className="overflow-x-auto rounded bg-black/30 p-3 font-mono text-xs leading-relaxed text-emerald-100 tabular-nums">
{`{
  "type": "Polygon",
  "coordinates": [[
${gayoRing
  .map(([lng, lat]) => `    [${formatCoord6(lng)}, ${formatCoord6(lat)}]`)
  .join(",\n")}
  ]]
}`}
                  </pre>
                </div>
                <button
                  type="button"
                  onClick={handleDownloadSample}
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-500 px-4 py-2.5 text-xs font-semibold text-[#0F291E] transition-colors hover:bg-emerald-400 cursor-pointer"
                >
                  <Download className="h-4 w-4" />
                  <span>{isId ? "Download Contoh GeoJSON" : "Download Sample GeoJSON"}</span>
                </button>
              </div>
            </div>
          )}

          {activeTech === "validator" && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-slate-600">
                  {isId
                    ? "Pilih skenario pengujian untuk melihat simulasi checklist validasi geometri EUDR secara langsung:"
                    : "Select a test scenario to inspect the live EUDR geometry validation checklist:"}
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setValidatorScenario("pass")}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                      validatorScenario === "pass"
                        ? "bg-[#0F291E] text-white"
                        : "border border-slate-200 bg-white text-slate-700"
                    }`}
                  >
                    {isId ? "Lulus: 4.82 Ha" : "Pass: 4.82 Ha"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setValidatorScenario("small")}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                      validatorScenario === "small"
                        ? "bg-[#0F291E] text-white"
                        : "border border-slate-200 bg-white text-slate-700"
                    }`}
                  >
                    {isId ? "Peringatan: < 4 Ha" : "Warning: < 4 Ha"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setValidatorScenario("overlap")}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                      validatorScenario === "overlap"
                        ? "bg-[#0F291E] text-white"
                        : "border border-slate-200 bg-white text-slate-700"
                    }`}
                  >
                    {isId ? "Gagal: Simpul Menyilang" : "Fail: Self-Overlap"}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="divide-y divide-slate-200 rounded-lg border border-slate-200">
                  {[
                    {
                      label: "WGS 84 / EPSG:4326 Bounds",
                      ok: report.isWgs84,
                      detail: isId ? "Rentang bujur/lintang valid" : "Valid lat/lng range",
                    },
                    {
                      label: isId ? "Presisi 6 Angka Desimal" : "6-Decimal Precision",
                      ok: report.hasSixDecimals,
                      detail: isId ? "Sesuai standar TRACES NT" : "Matches TRACES NT standard",
                    },
                    {
                      label: isId ? "Poligon Tertutup (First = Last)" : "Closed Ring Geometry",
                      ok: report.isClosedRing,
                      detail: `${report.vertexCount} ${isId ? "simpul terverifikasi" : "verified vertices"}`,
                    },
                    {
                      label: isId ? "Cek Anti-Overlap Topologi" : "Anti-Overlap Topology Check",
                      ok: report.noSelfIntersection,
                      detail: report.noSelfIntersection
                        ? isId
                          ? "Tidak ada garis menyilang"
                          : "No self-intersection"
                        : isId
                        ? "Terdeteksi garis saling memotong"
                        : "Self-intersecting edge detected",
                    },
                    {
                      label: isId ? "Aturan Poligon Wajib > 4 Ha" : "Mandatory > 4 Ha Polygon Rule",
                      ok: report.exceedsFourHectares,
                      detail: `${report.areaHa.toFixed(2)} Ha`,
                    },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between px-4 py-3 text-sm">
                      <div>
                        <p className="font-semibold text-slate-900">{item.label}</p>
                        <p className="text-xs text-slate-500">{item.detail}</p>
                      </div>
                      <span
                        className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                          item.ok ? "text-emerald-700" : "text-red-700"
                        }`}
                      >
                        {item.ok ? (
                          <CheckCircle2 className="h-4 w-4" />
                        ) : (
                          <AlertTriangle className="h-4 w-4" />
                        )}
                        <span>{item.ok ? (isId ? "LULUS" : "PASS") : isId ? "GAGAL" : "FAIL"}</span>
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col justify-between rounded-lg border border-slate-200 bg-[#F7FAF8] p-5">
                  <div>
                    <p className="text-xs font-semibold text-slate-500">
                      {isId ? "Keputusan Validator Otomatis" : "Automated Validator Verdict"}
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                      {report.allPassed ? (
                        <CheckCircle2 className="h-6 w-6 text-emerald-700" />
                      ) : (
                        <AlertTriangle className="h-6 w-6 text-amber-600" />
                      )}
                      <span className="text-lg font-bold text-[#0F291E]">
                        {report.allPassed
                          ? isId
                            ? "Lulus — Siap EU TRACES"
                            : "Passed — EU TRACES Ready"
                          : !report.noSelfIntersection
                          ? isId
                            ? "Ditolak — Perbaiki Topologi Poligon"
                            : "Rejected — Fix Polygon Topology"
                          : isId
                          ? "Luas <= 4 Ha (Diizinkan Point atau Poligon)"
                          : "Area <= 4 Ha (Point or Polygon Allowed)"}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {isId
                        ? "Pasal 9 EUDR mewajibkan poligon tertutup untuk setiap lahan lebih dari 4 hektar dan melarang adanya garis poligon yang saling memotong (self-intersection)."
                        : "EUDR Article 9 mandates closed polygons for plots exceeding 4 hectares and rejects topologically invalid self-intersecting rings."}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenWorkspace();
                    }}
                    className="mt-4 inline-flex items-center justify-center rounded-lg bg-[#0F291E] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#173e2e] cursor-pointer"
                  >
                    {isId ? "Uji Geser Simpul di Workspace" : "Test Vertex Dragging in Workspace"}
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTech === "ocr" && (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="overflow-hidden rounded-lg border border-slate-200">
                <div className="border-b border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-slate-700">
                  {isId ? "Input: Foto Dokumen STDB Lapangan" : "Input: Field STDB Document Photo"}
                </div>
                <div className="h-64 bg-slate-100">
                  {!docImgErr ? (
                    <img
                      src={ASSET_IMAGES.legalStdb}
                      alt="Sample Indonesian STDB plantation registration document"
                      referrerPolicy="no-referrer"
                      onError={() => setDocImgErr(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-sm text-slate-500">
                      STDB Document Preview
                    </div>
                  )}
                </div>
              </div>

              <div className="flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-[#0F291E] text-white">
                <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 text-xs font-semibold text-emerald-300">
                  <span className="inline-flex items-center gap-1.5">
                    <FileJson className="h-4 w-4" />
                    <span>{isId ? "Output: JSON Terstruktur Gemini OCR" : "Output: Gemini OCR Structured JSON"}</span>
                  </span>
                  <span>STDB · SHM · SKT</span>
                </div>
                <pre className="flex-1 overflow-x-auto p-4 font-mono text-xs leading-relaxed text-emerald-100">
{`{
  "documentType": "STDB",
  "documentNumber": "525.26/045/DISHUTBUN/2023",
  "ownerName": "EDI SUPARMAN",
  "villageOrDistrict": "Desa Sukareja, Kab. Banggai",
  "statedAreaHa": 2.75,
  "issueDate": "2023-10-15",
  "eudrLegalityStatus": "VERIFIED",
  "confidencePct": 98.4
}`}
                </pre>
              </div>
            </div>
          )}

          {activeTech === "satellite" && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h4 className="text-base font-bold text-[#0F291E]">
                    {isId
                      ? "Perbandingan Baseline Tutupan Hutan 31 Des 2020 vs 2026"
                      : "Forest Canopy Comparison: 31 Dec 2020 Baseline vs 2026"}
                  </h4>
                  <p className="text-sm text-slate-600">
                    {isId
                      ? "Geser kontrol pembanding untuk meninjau perubahan tutupan kanopi terhadap tanggal batas EUDR."
                      : "Drag the comparison slider to inspect canopy stability against the EUDR cutoff date."}
                  </p>
                </div>
                <div className="flex items-center gap-3 text-xs font-semibold">
                  <span className="text-slate-600">2020 Baseline</span>
                  <input
                    type="range"
                    min={15}
                    max={85}
                    value={canopySlider}
                    onChange={(e) => setCanopySlider(Number(e.target.value))}
                    aria-label="Satellite comparison slider"
                    className="w-36 accent-emerald-600 cursor-pointer"
                  />
                  <span className="text-emerald-700">2026 Sentinel-2</span>
                </div>
              </div>

              <div className="relative h-64 w-full overflow-hidden rounded-xl border border-slate-200 bg-[#0F291E]">
                {!satImgErr ? (
                  <>
                    <img
                      src={ASSET_IMAGES.satelliteCanopy}
                      alt="2020 forest canopy baseline"
                      referrerPolicy="no-referrer"
                      onError={() => setSatImgErr(true)}
                      className="h-full w-full object-cover"
                    />
                    <div
                      className="absolute inset-y-0 right-0 overflow-hidden border-l-2 border-emerald-400"
                      style={{ left: `${canopySlider}%` }}
                    >
                      <img
                        src={ASSET_IMAGES.satelliteCanopy}
                        alt="2026 current canopy screening"
                        referrerPolicy="no-referrer"
                        className="h-full w-full max-w-none object-cover brightness-105 contrast-110"
                        style={{
                          width: `${10000 / Math.max(15, 100 - canopySlider)}%`,
                          marginLeft: `-${(canopySlider / Math.max(15, 100 - canopySlider)) * 100}%`,
                        }}
                      />
                    </div>
                  </>
                ) : (
                  <div className="flex h-full items-center justify-center text-sm text-emerald-200">
                    Sentinel-2 Canopy Screening Layer
                  </div>
                )}

                <div className="absolute bottom-3 left-3 rounded bg-[#0F291E]/90 px-3 py-1.5 text-xs font-mono text-white">
                  31 Dec 2020 · Canopy: 94.2%
                </div>
                <div className="absolute bottom-3 right-3 rounded bg-emerald-600/95 px-3 py-1.5 text-xs font-mono text-white">
                  2026 Check · Canopy: 94.0% (Negligible Risk)
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
