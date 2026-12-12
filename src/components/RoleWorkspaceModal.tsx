import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Download,
  Eye,
  EyeOff,
  FileCheck2,
  FileJson,
  Loader2,
  MapPin,
  PackageCheck,
  RotateCcw,
  ScanText,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Upload,
  X,
} from "lucide-react";
import { ASSET_IMAGES, EUDR_COMMODITIES, EXPORT_LOTS, FARM_PLOTS } from "../data/eudrData";
import type {
  DroneAnalysisResult,
  FarmPlot,
  Language,
  NormalizedVertex,
  OcrExtractionResult,
  RoleTab,
} from "../types/eudr";
import {
  buildGeoJsonFeatureCollection,
  calculatePolygonAreaHa,
  downloadGeoJsonFile,
  formatCoord6,
  normalizedVerticesToWgs84,
  validateEudrGeometry,
} from "../utils/geo";

interface RoleWorkspaceModalProps {
  isOpen: boolean;
  activeTab: RoleTab;
  initialPlotId?: string;
  lang: Language;
  onChangeTab: (tab: RoleTab) => void;
  onChangeLang: (lang: Language) => void;
  onClose: () => void;
}

/**
 * Generates a deterministic crisp SVG matrix resembling a scannable QR code for the DPP card.
 */
function generateQrCells(seedText: string): boolean[][] {
  const size = 21;
  const grid: boolean[][] = Array.from({ length: size }, () =>
    Array.from({ length: size }, () => false)
  );

  const drawFinder = (r0: number, c0: number) => {
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        const isBorder = r === 0 || r === 6 || c === 0 || c === 6;
        const isCenter = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        grid[r0 + r][c0 + c] = isBorder || isCenter;
      }
    }
  };

  drawFinder(0, 0);
  drawFinder(0, size - 7);
  drawFinder(size - 7, 0);

  let hash = 2166136261;
  for (let i = 0; i < seedText.length; i++) {
    hash ^= seedText.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const inTopLeft = r < 8 && c < 8;
      const inTopRight = r < 8 && c >= size - 8;
      const inBottomLeft = r >= size - 8 && c < 8;
      if (inTopLeft || inTopRight || inBottomLeft) continue;
      hash ^= (r * 31 + c * 17) & 0xff;
      hash = Math.imul(hash, 16777619);
      grid[r][c] = (hash >>> 0) % 3 !== 0;
    }
  }
  return grid;
}

export const RoleWorkspaceModal: React.FC<RoleWorkspaceModalProps> = ({
  isOpen,
  activeTab,
  initialPlotId,
  lang,
  onChangeTab,
  onChangeLang,
  onClose,
}) => {
  const isId = lang === "id";

  // Farmer / Drone-to-Polygon State
  const [selectedFarmerPlotId, setSelectedFarmerPlotId] = useState<string>(
    initialPlotId || FARM_PLOTS[0].id
  );
  const [uploadedDroneUrl, setUploadedDroneUrl] = useState<string | null>(null);
  const [uploadedDroneMime, setUploadedDroneMime] = useState<string>("image/jpeg");
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [isDragOverDrone, setIsDragOverDrone] = useState(false);
  const [vertices, setVertices] = useState<NormalizedVertex[]>(FARM_PLOTS[0].initialVertices);
  const [draggingVertexIdx, setDraggingVertexIdx] = useState<number | null>(null);
  const [droneLoading, setDroneLoading] = useState(false);
  const [droneError, setDroneError] = useState<string | null>(null);
  const [droneAnalysis, setDroneAnalysis] = useState<DroneAnalysisResult | null>(null);

  // Farmer / OCR State
  const [uploadedDocUrl, setUploadedDocUrl] = useState<string | null>(null);
  const [uploadedDocMime, setUploadedDocMime] = useState<string>("image/jpeg");
  const [ocrLoading, setOcrLoading] = useState(false);
  const [ocrError, setOcrError] = useState<string | null>(null);
  const [ocrResult, setOcrResult] = useState<OcrExtractionResult | null>(null);
  const [showRawOcrJson, setShowRawOcrJson] = useState(false);

  // Trader State
  const [searchQuery, setSearchQuery] = useState("");
  const [commodityFilter, setCommodityFilter] = useState<string>("ALL");
  const [riskFilter, setRiskFilter] = useState<string>("ALL");
  const [selectedBatchIds, setSelectedBatchIds] = useState<string[]>([
    "PLOT-GAYO-014",
    "PLOT-GAYO-031",
  ]);
  const [blockedPlotAlert, setBlockedPlotAlert] = useState<string | null>(null);
  const [showBatchJsonPreview, setShowBatchJsonPreview] = useState(false);

  // Buyer / EU DPP State
  const [selectedLotCode, setSelectedLotCode] = useState<string>(EXPORT_LOTS[0].lotCode);
  const [maskFarmerPii, setMaskFarmerPii] = useState<boolean>(true);

  const canvasRef = useRef<HTMLDivElement | null>(null);
  const droneInputRef = useRef<HTMLInputElement | null>(null);
  const docInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen && initialPlotId) {
      const target = FARM_PLOTS.find((p) => p.id === initialPlotId);
      if (target) {
        setSelectedFarmerPlotId(target.id);
        setVertices(target.initialVertices.map((v) => ({ ...v })));
        setUploadedDroneUrl(null);
        setUploadedFileName(null);
        setDroneAnalysis(null);
        setDroneError(null);
      }
    }
  }, [isOpen, initialPlotId]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  const activeFarmerPlot: FarmPlot = useMemo(
    () => FARM_PLOTS.find((p) => p.id === selectedFarmerPlotId) ?? FARM_PLOTS[0],
    [selectedFarmerPlotId]
  );

  const activeWgs84Ring = useMemo(
    () =>
      normalizedVerticesToWgs84(
        vertices,
        activeFarmerPlot.centerLng,
        activeFarmerPlot.centerLat,
        activeFarmerPlot.spanDeg
      ),
    [vertices, activeFarmerPlot]
  );

  const liveAreaHa = useMemo(
    () => calculatePolygonAreaHa(activeWgs84Ring),
    [activeWgs84Ring]
  );

  const liveValidation = useMemo(
    () => validateEudrGeometry(activeWgs84Ring, liveAreaHa),
    [activeWgs84Ring, liveAreaHa]
  );

  // Switch preset farm plot cleanly
  const handleSelectPresetPlot = (plotId: string) => {
    const plot = FARM_PLOTS.find((p) => p.id === plotId);
    if (!plot) return;
    setSelectedFarmerPlotId(plot.id);
    setVertices(plot.initialVertices.map((v) => ({ ...v })));
    setUploadedDroneUrl(null);
    setUploadedFileName(null);
    setDroneAnalysis(null);
    setDroneError(null);
  };

  // Dragging polygon vertices on canvas
  const handleCanvasPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (draggingVertexIdx === null || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const xPct = Math.min(95, Math.max(5, ((e.clientX - rect.left) / rect.width) * 100));
    const yPct = Math.min(95, Math.max(5, ((e.clientY - rect.top) / rect.height) * 100));
    setVertices((prev) =>
      prev.map((v, idx) =>
        idx === draggingVertexIdx ? { x: Number(xPct.toFixed(1)), y: Number(yPct.toFixed(1)) } : v
      )
    );
  };

  const handleCanvasPointerUp = () => {
    setDraggingVertexIdx(null);
  };

  // Handle drone image upload
  const processDroneFile = (file: File) => {
    setDroneError(null);
    if (file.name.toLowerCase().endsWith(".tif") || file.name.toLowerCase().endsWith(".tiff") || file.name.toLowerCase().endsWith(".geotiff")) {
      // Browser img tags cannot natively render raw GeoTIFF without decoding, so we keep the high-res orthomosaic visual backdrop while noting the uploaded GeoTIFF filename and analyzing via Gemini or sample fallback
      setUploadedFileName(file.name);
      setUploadedDroneUrl(null);
      return;
    }
    if (!file.type.startsWith("image/")) {
      setDroneError(
        isId
          ? "Format file tidak didukung. Gunakan foto .jpg, .png, atau .geotiff."
          : "Unsupported file format. Please upload .jpg, .png, or .geotiff."
      );
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setUploadedDroneUrl(reader.result);
        setUploadedDroneMime(file.type || "image/jpeg");
        setUploadedFileName(file.name);
        setDroneAnalysis(null);
      }
    };
    reader.readAsDataURL(file);
  };

  // Call live Gemini /api/analyze-drone
  const handleAiAutoDetect = async () => {
    setDroneLoading(true);
    setDroneError(null);
    try {
      const response = await fetch("/api/analyze-drone", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageBase64: uploadedDroneUrl || undefined,
          mimeType: uploadedDroneMime,
          sampleId: activeFarmerPlot.sampleImageKey,
          commodity: activeFarmerPlot.commodity,
          region: `${activeFarmerPlot.region}, ${activeFarmerPlot.province}`,
          lang,
        }),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        throw new Error(data.error || "Gemini AI drone analysis failed.");
      }
      const analysis = data.analysis as DroneAnalysisResult;
      setDroneAnalysis(analysis);
      if (Array.isArray(analysis.normalizedPolygon) && analysis.normalizedPolygon.length >= 4) {
        setVertices(
          analysis.normalizedPolygon.map((pt) => ({
            x: Math.min(92, Math.max(8, Number(pt.x))),
            y: Math.min(92, Math.max(8, Number(pt.y))),
          }))
        );
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Gagal menghubungi layanan Gemini AI.";
      setDroneError(msg);
    } finally {
      setDroneLoading(false);
    }
  };

  // Handle document photo upload for OCR
  const processDocFile = (file: File) => {
    setOcrError(null);
    if (!file.type.startsWith("image/")) {
      setOcrError(
        isId ? "Unggah file gambar (.jpg / .png) surat tanah." : "Please upload a .jpg or .png photo of the land permit."
      );
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setUploadedDocUrl(reader.result);
        setUploadedDocMime(file.type || "image/jpeg");
        setOcrResult(null);
      }
    };
    reader.readAsDataURL(file);
  };

  // Call live Gemini /api/ocr-document
  const handleRunOcr = async () => {
    setOcrLoading(true);
    setOcrError(null);
    try {
      const response = await fetch("/api/ocr-document", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageBase64: uploadedDocUrl || undefined,
          mimeType: uploadedDocMime,
          useSample: !uploadedDocUrl,
          lang,
        }),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        throw new Error(data.error || "Gemini AI OCR extraction failed.");
      }
      setOcrResult(data.ocr as OcrExtractionResult);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Gagal mengekstrak dokumen via Gemini OCR.";
      setOcrError(msg);
    } finally {
      setOcrLoading(false);
    }
  };

  // Trader filtering & batch selection
  const filteredPlots = useMemo(() => {
    return FARM_PLOTS.filter((plot) => {
      const matchesCommodity =
        commodityFilter === "ALL" || plot.commodity === commodityFilter;
      const matchesRisk = riskFilter === "ALL" || plot.riskStatus === riskFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        plot.id.toLowerCase().includes(q) ||
        plot.farmerName.toLowerCase().includes(q) ||
        plot.region.toLowerCase().includes(q) ||
        plot.commodity.toLowerCase().includes(q);
      return matchesCommodity && matchesRisk && matchesQuery;
    });
  }, [commodityFilter, riskFilter, searchQuery]);

  const togglePlotInBatch = (plot: FarmPlot) => {
    if (plot.riskStatus === "High Risk") {
      setBlockedPlotAlert(
        isId
          ? `${plot.id} (${plot.farmerName}) diblokir: tutupan hutan turun dari ${plot.baselineForest2020Pct}% (2020) menjadi ${plot.currentCanopy2026Pct}% (2026). Kebun High Risk tidak boleh masuk batch ekspor EU TRACES.`
          : `${plot.id} (${plot.farmerName}) blocked: forest canopy dropped from ${plot.baselineForest2020Pct}% (2020) to ${plot.currentCanopy2026Pct}% (2026). High Risk plots cannot enter an EU TRACES batch.`
      );
      return;
    }
    setBlockedPlotAlert(null);
    setSelectedBatchIds((prev) =>
      prev.includes(plot.id) ? prev.filter((id) => id !== plot.id) : [...prev, plot.id]
    );
  };

  const selectedBatchPlots = useMemo(
    () => FARM_PLOTS.filter((p) => selectedBatchIds.includes(p.id)),
    [selectedBatchIds]
  );

  const batchTotalHa = useMemo(
    () => selectedBatchPlots.reduce((acc, p) => acc + p.areaHa, 0),
    [selectedBatchPlots]
  );

  const batchTotalTons = useMemo(
    () => selectedBatchPlots.reduce((acc, p) => acc + p.volumeTons, 0),
    [selectedBatchPlots]
  );

  const batchGeoJsonPayload = useMemo(
    () =>
      buildGeoJsonFeatureCollection(
        selectedBatchPlots.map((plot) => ({ plot })),
        false
      ),
    [selectedBatchPlots]
  );

  // Buyer DPP state
  const activeLot = useMemo(
    () => EXPORT_LOTS.find((l) => l.lotCode === selectedLotCode) ?? EXPORT_LOTS[0],
    [selectedLotCode]
  );

  const activeLotPlots = useMemo(
    () => FARM_PLOTS.filter((p) => activeLot.plotIds.includes(p.id)),
    [activeLot]
  );

  const qrMatrix = useMemo(
    () => generateQrCells(`${activeLot.lotCode}|${activeLot.tracesDdsRef}`),
    [activeLot]
  );

  if (!isOpen) return null;

  const tabs: Array<{ id: RoleTab; label: string }> = [
    { id: "farmer", label: isId ? "1. Petani & Lapangan" : "1. Farmer & Field" },
    { id: "trader", label: isId ? "2. Trader & Eksportir" : "2. Trader & Exporter" },
    { id: "buyer", label: isId ? "3. Pembeli Uni Eropa" : "3. EU Buyer & DPP" },
  ];

  const handleDownloadSampleGeoJson = () => {
    const fc = buildGeoJsonFeatureCollection([
      { plot: activeFarmerPlot, ring: activeWgs84Ring, areaHa: liveAreaHa },
    ]);
    downloadGeoJsonFile(`${activeFarmerPlot.id}_EUDR_WGS84.geojson`, fc);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-2 sm:p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="AgriTrace EUDR Workspace"
    >
      <div
        className="flex max-h-[94vh] w-full max-w-6xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-[#0F291E] px-5 py-3.5 text-white">
          <div className="flex items-center gap-3">
            <span className="text-base font-bold tracking-tight">AgriTrace EUDR</span>
            <span className="text-xs text-emerald-300/90">
              {isId ? "Workspace Simulasi Agritech" : "Agritech Compliance Workspace"}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="inline-flex items-center rounded-lg border border-white/15 bg-black/25 p-0.5 text-xs">
              <button
                type="button"
                onClick={() => onChangeLang("id")}
                className={`rounded-md px-2 py-1 font-semibold cursor-pointer ${
                  lang === "id" ? "bg-emerald-500 text-[#0F291E]" : "text-slate-200"
                }`}
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => onChangeLang("en")}
                className={`rounded-md px-2 py-1 font-semibold cursor-pointer ${
                  lang === "en" ? "bg-emerald-500 text-[#0F291E]" : "text-slate-200"
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={handleDownloadSampleGeoJson}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/40 bg-emerald-500/15 px-3 py-1.5 text-xs font-semibold text-emerald-200 transition-colors hover:bg-emerald-500/25 cursor-pointer whitespace-nowrap shrink-0"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{isId ? "Download Contoh GeoJSON" : "Download Sample GeoJSON"}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label={isId ? "Tutup workspace" : "Close workspace"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 text-white transition-colors hover:bg-white/10 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Role Switcher Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-[#F7FAF8] px-5 py-2.5">
          <div className="flex flex-wrap items-center gap-1.5">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => onChangeTab(tab.id)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  activeTab === tab.id
                    ? "bg-[#0F291E] text-white"
                    : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-100"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleDownloadSampleGeoJson}
            className="inline-flex sm:hidden items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#0F291E] cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            <span>{isId ? "Download Contoh GeoJSON" : "Download Sample GeoJSON"}</span>
          </button>
        </div>

        {/* Scrollable Workspace Content */}
        <div className="overflow-y-auto p-5 sm:p-6">
          {/* ===================== TAB 1: FARMER & FIELD OFFICER ===================== */}
          {activeTab === "farmer" && (
            <div className="space-y-8">
              {/* Top Row: Preset selector + Upload bar */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
                <div>
                  <h3 className="text-lg font-bold text-[#0F291E]">
                    {isId
                      ? "Pemetaan Drone-to-Polygon & OCR Legalitas Kebun"
                      : "Drone-to-Polygon Mapping & Farm Legality OCR"}
                  </h3>
                  <p className="text-sm text-slate-600">
                    {isId
                      ? "Pilih sampel perkebunan Indonesia atau unggah foto udara Anda, lalu jalankan AI Auto-Detect dan geser titik sudut poligon."
                      : "Choose an Indonesian plantation sample or upload your aerial capture, run AI Auto-Detect, and drag polygon vertices."}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <label htmlFor="farmer-commodity-select" className="text-xs font-semibold text-slate-600">
                    {isId ? "Filter Komoditas:" : "Commodity Filter:"}
                  </label>
                  <select
                    id="farmer-commodity-select"
                    value={activeFarmerPlot.commodityId}
                    onChange={(e) => {
                      const spec = EUDR_COMMODITIES.find((c) => c.id === e.target.value);
                      if (spec) handleSelectPresetPlot(spec.defaultPlotId);
                    }}
                    className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#0F291E]"
                  >
                    {EUDR_COMMODITIES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {isId ? c.nameId : c.nameEn}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Grid: Interactive Polygon Canvas + Coordinates & Geometry Validator */}
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                {/* Left: Drone Image + Interactive Draggable Polygon Canvas */}
                <div className="space-y-3 lg:col-span-7">
                  {/* Drag-and-drop upload bar */}
                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDragOverDrone(true);
                    }}
                    onDragLeave={() => setIsDragOverDrone(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setIsDragOverDrone(false);
                      const file = e.dataTransfer.files?.[0];
                      if (file) processDroneFile(file);
                    }}
                    className={`flex flex-wrap items-center justify-between gap-3 rounded-lg border border-dashed px-4 py-3 text-xs transition-colors ${
                      isDragOverDrone
                        ? "border-emerald-600 bg-emerald-50"
                        : "border-slate-300 bg-slate-50"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 text-slate-700">
                      <Upload className="h-4 w-4 shrink-0 text-emerald-700" />
                      <span>
                        {uploadedFileName
                          ? `${isId ? "File aktif:" : "Active file:"} ${uploadedFileName}`
                          : isId
                          ? "Seret & lepas foto drone (.jpg, .png, .geotiff) atau gunakan sampel kebun aktif"
                          : "Drag & drop drone capture (.jpg, .png, .geotiff) or use the active farm sample"}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <input
                        ref={droneInputRef}
                        type="file"
                        accept="image/*,.tif,.tiff,.geotiff"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) processDroneFile(file);
                        }}
                      />
                      <button
                        type="button"
                        onClick={() => droneInputRef.current?.click()}
                        className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-100 cursor-pointer"
                      >
                        {isId ? "Pilih Foto Drone" : "Upload Drone Photo"}
                      </button>
                    </div>
                  </div>

                  {/* Interactive Map Canvas */}
                  <div
                    ref={canvasRef}
                    onPointerMove={handleCanvasPointerMove}
                    onPointerUp={handleCanvasPointerUp}
                    onPointerLeave={handleCanvasPointerUp}
                    className="relative h-80 w-full select-none overflow-hidden rounded-xl border border-slate-300 bg-[#0F291E] touch-none sm:h-96"
                  >
                    <img
                      src={uploadedDroneUrl || activeFarmerPlot.sampleImageUrl}
                      alt={`Aerial drone view for ${activeFarmerPlot.commodity}`}
                      referrerPolicy="no-referrer"
                      className="pointer-events-none h-full w-full object-cover"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-black/15" />

                    {/* Draggable SVG Polygon Overlay */}
                    <svg
                      viewBox="0 0 100 100"
                      preserveAspectRatio="none"
                      className="pointer-events-none absolute inset-0 h-full w-full"
                    >
                      <polygon
                        points={vertices.map((v) => `${v.x},${v.y}`).join(" ")}
                        fill={
                          liveValidation.noSelfIntersection
                            ? "rgba(16, 185, 129, 0.28)"
                            : "rgba(220, 38, 38, 0.28)"
                        }
                        stroke={liveValidation.noSelfIntersection ? "#10B981" : "#EF4444"}
                        strokeWidth="0.9"
                      />
                    </svg>

                    {/* Interactive Vertex Handles */}
                    {vertices.map((v, idx) => (
                      <button
                        key={idx}
                        type="button"
                        aria-label={`Vertex ${idx + 1}`}
                        onPointerDown={(e) => {
                          e.stopPropagation();
                          setDraggingVertexIdx(idx);
                        }}
                        style={{ left: `${v.x}%`, top: `${v.y}%` }}
                        className="absolute -translate-x-1/2 -translate-y-1/2 flex h-5 w-5 items-center justify-center rounded-full border-2 border-white bg-emerald-600 text-[9px] font-bold text-white shadow cursor-grab active:cursor-grabbing hover:scale-110 transition-transform"
                      >
                        {idx + 1}
                      </button>
                    ))}

                    <div className="pointer-events-none absolute top-3 left-3 rounded bg-[#0F291E]/90 px-2.5 py-1 text-xs font-medium text-white">
                      {isId
                        ? `Geser titik angka (1–${vertices.length}) untuk ubah batas kebun`
                        : `Drag numbered vertices (1–${vertices.length}) to adjust plot boundary`}
                    </div>

                    <div className="pointer-events-none absolute bottom-3 right-3 rounded bg-[#0F291E]/90 px-3 py-1 font-mono text-xs font-semibold text-emerald-300 tabular-nums">
                      {liveAreaHa.toFixed(2)} Ha
                    </div>
                  </div>

                  <p className="font-mono text-[11px] text-slate-500">
                    {isId
                      ? `Ortomosaik Udara Drone (Nadir 90°) · ${activeFarmerPlot.commodity} · ${activeFarmerPlot.region}`
                      : `Nadir 90° Drone Orthomosaic Map · ${activeFarmerPlot.commodityEn} · ${activeFarmerPlot.region}`}
                  </p>

                  {/* Action Buttons under canvas */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        disabled={droneLoading}
                        onClick={handleAiAutoDetect}
                        className="inline-flex items-center gap-2 rounded-lg bg-[#0F291E] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#173e2e] disabled:opacity-60 cursor-pointer"
                      >
                        {droneLoading ? (
                          <Loader2 className="h-4 w-4 animate-spin text-emerald-400" />
                        ) : (
                          <Sparkles className="h-4 w-4 text-emerald-400" />
                        )}
                        <span>
                          {droneLoading
                            ? isId
                              ? "Menganalisis dengan Gemini AI..."
                              : "Analyzing with Gemini AI..."
                            : "AI Auto-Detect Polygon"}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleSelectPresetPlot(activeFarmerPlot.id)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        <span>{isId ? "Reset Simpul" : "Reset Vertices"}</span>
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={handleDownloadSampleGeoJson}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2.5 text-xs font-semibold text-white hover:bg-emerald-800 cursor-pointer"
                    >
                      <Download className="h-4 w-4" />
                      <span>{isId ? "Download GeoJSON Poligon" : "Download Polygon GeoJSON"}</span>
                    </button>
                  </div>

                  {droneError && (
                    <div className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-800">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{droneError}</span>
                    </div>
                  )}

                  {droneAnalysis && (
                    <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-4 text-xs text-slate-800">
                      <div className="flex flex-wrap items-center justify-between gap-2 font-semibold text-[#0F291E]">
                        <span>
                          {isId ? "Hasil Segmentasi Gemini AI:" : "Gemini AI Segmentation Result:"}{" "}
                          {droneAnalysis.canopyType}
                        </span>
                        <span className="font-mono text-emerald-800 tabular-nums">
                          {droneAnalysis.boundaryConfidencePct}% {isId ? "Keyakinan" : "Confidence"} ·{" "}
                          {droneAnalysis.deforestationRiskAssessment}
                        </span>
                      </div>
                      <p className="mt-1.5 leading-relaxed text-slate-700">
                        {droneAnalysis.detectedBoundariesSummary}
                      </p>
                      <ul className="mt-2 list-disc space-y-1 pl-4 text-slate-600">
                        {droneAnalysis.eudrComplianceNotes.map((note, idx) => (
                          <li key={idx}>{note}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Right: Real-time WGS 84 Coordinates & Geometry Rules */}
                <div className="flex flex-col justify-between space-y-4 rounded-xl border border-slate-200 bg-[#F7FAF8] p-5 lg:col-span-5">
                  <div className="space-y-4">
                    <div>
                      <p className="text-xs font-semibold text-emerald-700">
                        {activeFarmerPlot.id} ·{" "}
                        {isId ? activeFarmerPlot.commodity : activeFarmerPlot.commodityEn}
                      </p>
                      <h4 className="mt-0.5 text-base font-bold text-[#0F291E]">
                        {activeFarmerPlot.farmerName}
                      </h4>
                      <p className="text-xs text-slate-600">
                        {activeFarmerPlot.cooperative} · {activeFarmerPlot.region}
                      </p>
                    </div>

                    {/* Live Geometry Validation Checks */}
                    <div className="divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white">
                      <div className="flex items-center justify-between px-3.5 py-2.5 text-xs">
                        <span className="text-slate-600">
                          {isId ? "Luas Poligon Terhitung" : "Computed Polygon Area"}
                        </span>
                        <span className="font-mono font-bold text-[#0F291E] tabular-nums">
                          {liveAreaHa.toFixed(2)} Ha
                        </span>
                      </div>
                      <div className="flex items-center justify-between px-3.5 py-2.5 text-xs">
                        <span className="text-slate-600">
                          {isId ? "Aturan Poligon > 4 Ha" : "Mandatory > 4 Ha Rule"}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 font-semibold ${
                            liveValidation.exceedsFourHectares
                              ? "text-emerald-700"
                              : "text-amber-700"
                          }`}
                        >
                          {liveValidation.exceedsFourHectares ? (
                            <CheckCircle2 className="h-3.5 w-3.5" />
                          ) : (
                            <AlertTriangle className="h-3.5 w-3.5" />
                          )}
                          <span>
                            {liveValidation.exceedsFourHectares
                              ? isId
                                ? "Wajib Poligon (Lulus)"
                                : "Polygon Required (Pass)"
                              : isId
                              ? "<= 4 Ha (Opsional)"
                              : "<= 4 Ha (Optional)"}
                          </span>
                        </span>
                      </div>
                      <div className="flex items-center justify-between px-3.5 py-2.5 text-xs">
                        <span className="text-slate-600">
                          {isId ? "Cek Anti-Overlap Topologi" : "Anti-Overlap Topology"}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 font-semibold ${
                            liveValidation.noSelfIntersection ? "text-emerald-700" : "text-red-700"
                          }`}
                        >
                          {liveValidation.noSelfIntersection ? (
                            <CheckCircle2 className="h-3.5 w-3.5" />
                          ) : (
                            <AlertTriangle className="h-3.5 w-3.5" />
                          )}
                          <span>
                            {liveValidation.noSelfIntersection
                              ? isId
                                ? "Valid"
                                : "Valid"
                              : isId
                              ? "Menyilang!"
                              : "Self-Overlap!"}
                          </span>
                        </span>
                      </div>
                    </div>

                    {/* WGS 84 6-Decimal Coordinates List */}
                    <div className="rounded-lg border border-slate-200 bg-[#0F291E] p-3.5 text-white">
                      <div className="mb-2 flex items-center justify-between text-xs text-emerald-300">
                        <span>
                          {isId
                            ? "WGS 84 / EPSG:4326 (6 Desimal)"
                            : "WGS 84 / EPSG:4326 (6 Decimals)"}
                        </span>
                        <span>{activeWgs84Ring.length} pts</span>
                      </div>
                      <div className="max-h-36 space-y-1 overflow-y-auto font-mono text-xs text-slate-200 tabular-nums">
                        {activeWgs84Ring.map(([lng, lat], i) => (
                          <div key={i} className="flex justify-between">
                            <span className="text-emerald-400">
                              {i === activeWgs84Ring.length - 1 ? "CLOSE" : `V${i + 1}`}
                            </span>
                            <span>
                              [{formatCoord6(lng)}, {formatCoord6(lat)}]
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Section in Tab 1: Multimodal Legalitas OCR */}
              <div className="border-t border-slate-200 pt-6">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h4 className="text-base font-bold text-[#0F291E]">
                      {isId
                        ? "Pemindaian AI OCR Dokumen Legalitas (SHM / SKT / STDB / ISPO)"
                        : "Multimodal AI OCR for Land Legality Permits (SHM / SKT / STDB / ISPO)"}
                    </h4>
                    <p className="text-xs text-slate-600">
                      {isId
                        ? "Ekstrak dokumen surat tanah menggunakan Gemini Multimodal untuk memverifikasi legalitas kepemilikan lahan Pasal 10 EUDR."
                        : "Extract Indonesian land permits using Gemini Multimodal to verify EUDR Article 10 country-of-origin legality."}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      ref={docInputRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) processDocFile(file);
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => docInputRef.current?.click()}
                      className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                    >
                      {isId ? "Unggah Foto Surat Tanah" : "Upload Permit Photo"}
                    </button>
                    <button
                      type="button"
                      disabled={ocrLoading}
                      onClick={handleRunOcr}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#0F291E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#173e2e] disabled:opacity-60 cursor-pointer"
                    >
                      {ocrLoading ? (
                        <Loader2 className="h-4 w-4 animate-spin text-emerald-400" />
                      ) : (
                        <ScanText className="h-4 w-4 text-emerald-400" />
                      )}
                      <span>
                        {ocrLoading
                          ? isId
                            ? "Membaca Dokumen..."
                            : "Extracting Fields..."
                          : isId
                          ? "Ekstrak Legalitas AI OCR"
                          : "Run AI Legal OCR"}
                      </span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
                  <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 md:col-span-5">
                    <img
                      src={uploadedDocUrl || ASSET_IMAGES.legalStdb}
                      alt="Indonesian smallholder STDB land registration certificate"
                      referrerPolicy="no-referrer"
                      className="h-60 w-full object-cover"
                    />
                  </div>

                  <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 md:col-span-7">
                    {ocrLoading ? (
                      <div className="space-y-3 py-4">
                        <div className="h-4 w-1/2 animate-pulse rounded bg-slate-200" />
                        <div className="h-4 w-3/4 animate-pulse rounded bg-slate-200" />
                        <div className="h-4 w-2/3 animate-pulse rounded bg-slate-200" />
                        <div className="h-4 w-4/5 animate-pulse rounded bg-slate-200" />
                      </div>
                    ) : ocrError ? (
                      <div className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 p-3.5 text-xs text-red-800">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                        <span>{ocrError}</span>
                      </div>
                    ) : ocrResult ? (
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0F291E]">
                            <FileCheck2 className="h-4 w-4 text-emerald-700" />
                            <span>
                              {ocrResult.documentType} · {ocrResult.documentNumber}
                            </span>
                          </span>
                          <div className="flex items-center gap-2">
                            <span className="rounded bg-emerald-50 px-2 py-0.5 font-mono text-xs font-semibold text-emerald-800">
                              {ocrResult.eudrLegalityStatus} ({ocrResult.confidencePct}%)
                            </span>
                            <button
                              type="button"
                              onClick={() => setShowRawOcrJson((p) => !p)}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
                            >
                              <FileJson className="h-3.5 w-3.5" />
                              <span>{showRawOcrJson ? "Form" : "JSON"}</span>
                            </button>
                          </div>
                        </div>

                        {showRawOcrJson ? (
                          <pre className="max-h-40 overflow-auto rounded-lg bg-[#0F291E] p-3 font-mono text-xs text-emerald-100">
                            {JSON.stringify(ocrResult, null, 2)}
                          </pre>
                        ) : (
                          <dl className="grid grid-cols-1 gap-2 text-xs sm:grid-cols-2">
                            <div className="rounded border border-slate-100 bg-slate-50 px-3 py-2">
                              <dt className="text-slate-500">{isId ? "Pemegang Hak" : "Owner Name"}</dt>
                              <dd className="font-semibold text-slate-900">{ocrResult.ownerName}</dd>
                            </div>
                            <div className="rounded border border-slate-100 bg-slate-50 px-3 py-2">
                              <dt className="text-slate-500">{isId ? "Lokasi / Desa" : "Location"}</dt>
                              <dd className="font-semibold text-slate-900">{ocrResult.villageOrDistrict}</dd>
                            </div>
                            <div className="rounded border border-slate-100 bg-slate-50 px-3 py-2">
                              <dt className="text-slate-500">{isId ? "Luas Tercatat" : "Stated Area"}</dt>
                              <dd className="font-mono font-semibold text-slate-900 tabular-nums">
                                {ocrResult.statedAreaHa} Ha
                              </dd>
                            </div>
                            <div className="rounded border border-slate-100 bg-slate-50 px-3 py-2">
                              <dt className="text-slate-500">{isId ? "Tanggal Terbit" : "Issue Date"}</dt>
                              <dd className="font-mono font-semibold text-slate-900 tabular-nums">
                                {ocrResult.issueDate}
                              </dd>
                            </div>
                          </dl>
                        )}
                        <p className="text-xs leading-relaxed text-slate-600">
                          {ocrResult.verificationNotes}
                        </p>
                      </div>
                    ) : (
                      <div className="flex h-full flex-col items-start justify-center space-y-2 py-4 text-xs text-slate-600">
                        <p className="font-semibold text-[#0F291E]">
                          {isId
                            ? "Siap memindai STDB / SHM / SKT dengan Gemini Multimodal AI."
                            : "Ready to extract STDB / SHM / SKT fields with Gemini Multimodal AI."}
                        </p>
                        <p>
                          {isId
                            ? 'Klik "Ekstrak Legalitas AI OCR" untuk membaca dokumen sampel STDB Kab. Banggai di sebelah kiri atau unggah foto sertifikat milik Anda.'
                            : 'Click "Run AI Legal OCR" to parse the sample STDB document on the left or upload your own permit photo.'}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ===================== TAB 2: TRADER & EXPORTER ===================== */}
          {activeTab === "trader" && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4">
                <div>
                  <h3 className="text-lg font-bold text-[#0F291E]">
                    {isId
                      ? "Skrining Risiko Satelit & Agregasi Batch Ekspor EU TRACES"
                      : "Satellite Risk Screening & EU TRACES Export Batch Builder"}
                  </h3>
                  <p className="text-sm text-slate-600">
                    {isId
                      ? "Centang kebun berstatus Negligible Risk untuk digabungkan ke batch ekspor aman dan ekspor GeoJSON DDS."
                      : "Select Negligible Risk plots to aggregate a deforestation-free export batch and generate DDS GeoJSON."}
                  </p>
                </div>

                {/* Filters */}
                <div className="flex flex-wrap items-center gap-2">
                  <div className="relative">
                    <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={isId ? "Cari kebun / petani..." : "Search plot / farmer..."}
                      className="rounded-lg border border-slate-300 bg-white py-1.5 pr-3 pl-8 text-xs text-slate-800 focus:border-emerald-600 focus:outline-none"
                    />
                  </div>
                  <select
                    value={commodityFilter}
                    onChange={(e) => setCommodityFilter(e.target.value)}
                    aria-label="Filter commodity"
                    className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700"
                  >
                    <option value="ALL">{isId ? "Semua Komoditas" : "All Commodities"}</option>
                    {EUDR_COMMODITIES.map((c) => (
                      <option key={c.id} value={c.nameId}>
                        {isId ? c.nameId : c.nameEn}
                      </option>
                    ))}
                  </select>
                  <select
                    value={riskFilter}
                    onChange={(e) => setRiskFilter(e.target.value)}
                    aria-label="Filter risk"
                    className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700"
                  >
                    <option value="ALL">{isId ? "Semua Risiko" : "All Risk Status"}</option>
                    <option value="Negligible Risk">Negligible Risk</option>
                    <option value="High Risk">High Risk</option>
                  </select>
                </div>
              </div>

              {blockedPlotAlert && (
                <div className="flex items-start justify-between gap-3 rounded-lg border border-red-200 bg-red-50 p-3.5 text-xs text-red-900">
                  <div className="flex items-start gap-2">
                    <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-red-700" />
                    <span>{blockedPlotAlert}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setBlockedPlotAlert(null)}
                    className="font-semibold text-red-700 hover:underline cursor-pointer"
                  >
                    {isId ? "Tutup" : "Dismiss"}
                  </button>
                </div>
              )}

              {/* Screening Table */}
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full border-collapse text-left text-xs">
                  <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
                    <tr>
                      <th className="px-4 py-3 font-semibold">
                        {isId ? "Pilih Batch" : "Batch"}
                      </th>
                      <th className="px-4 py-3 font-semibold">
                        {isId ? "ID Plot & Petani" : "Plot ID & Farmer"}
                      </th>
                      <th className="px-4 py-3 font-semibold">
                        {isId ? "Komoditas & Wilayah" : "Commodity & Region"}
                      </th>
                      <th className="px-4 py-3 font-semibold text-right">
                        {isId ? "Luas (Ha)" : "Area (Ha)"}
                      </th>
                      <th className="px-4 py-3 font-semibold text-right">
                        {isId ? "Tonase" : "Volume"}
                      </th>
                      <th className="px-4 py-3 font-semibold">
                        {isId ? "Legalitas" : "Legality"}
                      </th>
                      <th className="px-4 py-3 font-semibold">
                        {isId ? "Risiko Satelit (2020)" : "Satellite Risk (2020)"}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white">
                    {filteredPlots.map((plot) => {
                      const isChecked = selectedBatchIds.includes(plot.id);
                      const isHighRisk = plot.riskStatus === "High Risk";
                      return (
                        <tr
                          key={plot.id}
                          className={`transition-colors hover:bg-slate-50 ${
                            isChecked ? "bg-emerald-50/40" : ""
                          }`}
                        >
                          <td className="px-4 py-3">
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => togglePlotInBatch(plot)}
                              aria-label={`Select ${plot.id}`}
                              className="h-4 w-4 rounded border-slate-300 accent-emerald-700 cursor-pointer"
                            />
                          </td>
                          <td className="px-4 py-3">
                            <div className="font-mono font-semibold text-[#0F291E]">
                              {plot.id}
                            </div>
                            <div className="text-slate-600">{plot.farmerName}</div>
                          </td>
                          <td className="px-4 py-3">
                            <div className="font-semibold text-slate-900">
                              {isId ? plot.commodity : plot.commodityEn}
                            </div>
                            <div className="text-slate-500">
                              {plot.region}, {plot.province}
                            </div>
                          </td>
                          <td className="px-4 py-3 text-right font-mono font-medium text-slate-900 tabular-nums">
                            {plot.areaHa.toFixed(2)} Ha
                          </td>
                          <td className="px-4 py-3 text-right font-mono font-medium text-slate-900 tabular-nums">
                            {plot.volumeTons.toFixed(1)} t
                          </td>
                          <td className="px-4 py-3">
                            <span className="font-mono font-medium text-slate-800">
                              {plot.legalityDocType}
                            </span>
                            <div className="text-[11px] text-slate-500">
                              {plot.legalityDocNumber}
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <span
                              className={`inline-flex items-center gap-1.5 font-semibold ${
                                isHighRisk ? "text-red-700" : "text-emerald-700"
                              }`}
                            >
                              {isHighRisk ? (
                                <AlertTriangle className="h-3.5 w-3.5" />
                              ) : (
                                <ShieldCheck className="h-3.5 w-3.5" />
                              )}
                              <span>{plot.riskStatus}</span>
                            </span>
                            <div className="font-mono text-[11px] text-slate-500 tabular-nums">
                              2020: {plot.baselineForest2020Pct}% → 2026: {plot.currentCanopy2026Pct}%
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                    {filteredPlots.length === 0 && (
                      <tr>
                        <td colSpan={7} className="px-4 py-8 text-center text-slate-500">
                          {isId
                            ? "Tidak ada kebun yang cocok dengan filter pencarian."
                            : "No farm plots match the current filters."}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Batch Summary & GeoJSON Generator */}
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-[#0F291E] p-5 text-white">
                <div className="flex flex-wrap items-center gap-6">
                  <div>
                    <p className="text-xs text-emerald-300">
                      {isId ? "Kebun dalam Batch Aman" : "Plots in Safe Batch"}
                    </p>
                    <p className="font-mono text-xl font-bold tabular-nums">
                      {selectedBatchPlots.length}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-emerald-300">
                      {isId ? "Total Luas Poligon" : "Total Polygon Area"}
                    </p>
                    <p className="font-mono text-xl font-bold tabular-nums">
                      {batchTotalHa.toFixed(2)} Ha
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-emerald-300">
                      {isId ? "Volume Ekspor" : "Export Volume"}
                    </p>
                    <p className="font-mono text-xl font-bold tabular-nums">
                      {batchTotalTons.toFixed(1)} Tons
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setShowBatchJsonPreview((p) => !p)}
                    className="rounded-lg border border-white/20 px-3.5 py-2.5 text-xs font-semibold text-white hover:bg-white/10 cursor-pointer"
                  >
                    {showBatchJsonPreview
                      ? isId
                        ? "Sembunyikan GeoJSON"
                        : "Hide GeoJSON"
                      : isId
                      ? "Pratinjau GeoJSON"
                      : "Preview GeoJSON"}
                  </button>
                  <button
                    type="button"
                    disabled={selectedBatchPlots.length === 0}
                    onClick={() =>
                      downloadGeoJsonFile(
                        `AgriTrace_EUDR_BATCH_${selectedBatchPlots.length}PLOTS.geojson`,
                        batchGeoJsonPayload
                      )
                    }
                    className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2.5 text-xs font-semibold text-[#0F291E] hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
                  >
                    <Download className="h-4 w-4" />
                    <span>
                      {isId
                        ? "Generate & Download GeoJSON EU TRACES"
                        : "Generate & Download GeoJSON EU TRACES"}
                    </span>
                  </button>
                </div>
              </div>

              {showBatchJsonPreview && (
                <pre className="max-h-64 overflow-auto rounded-xl border border-slate-200 bg-slate-950 p-4 font-mono text-xs text-emerald-200">
                  {JSON.stringify(batchGeoJsonPayload, null, 2)}
                </pre>
              )}
            </div>
          )}

          {/* ===================== TAB 3: EU BUYER & DIGITAL PRODUCT PASSPORT ===================== */}
          {activeTab === "buyer" && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Left: Verified Export Catalog */}
              <div className="space-y-3 lg:col-span-5">
                <div>
                  <h3 className="text-lg font-bold text-[#0F291E]">
                    {isId ? "Katalog Stok Siap Ekspor EU" : "EU Export-Ready Stock Catalog"}
                  </h3>
                  <p className="text-xs text-slate-600">
                    {isId
                      ? "Pilih lot pengapalan untuk meninjau Digital Product Passport (DPP) dan asal poligon kebun."
                      : "Select a verified shipment lot to inspect its Digital Product Passport (DPP) and farm polygon origins."}
                  </p>
                </div>

                <div className="space-y-3">
                  {EXPORT_LOTS.map((lot) => {
                    const active = lot.lotCode === activeLot.lotCode;
                    return (
                      <button
                        key={lot.lotCode}
                        type="button"
                        onClick={() => setSelectedLotCode(lot.lotCode)}
                        className={`w-full rounded-xl border p-4 text-left transition-colors cursor-pointer ${
                          active
                            ? "border-[#0F291E] bg-[#F7FAF8]"
                            : "border-slate-200 bg-white hover:bg-slate-50"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-mono font-semibold text-emerald-700">
                            {lot.lotCode}
                          </span>
                          <span className="font-mono font-semibold text-slate-700 tabular-nums">
                            {lot.netWeightTons} Tons
                          </span>
                        </div>
                        <p className="mt-1 text-sm font-bold text-[#0F291E]">
                          {isId ? lot.titleId : lot.titleEn}
                        </p>
                        <p className="mt-1 text-xs text-slate-600">
                          {lot.originRegion} → {lot.destinationPort}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right: Digital Product Passport View */}
              <div className="rounded-xl border border-slate-200 bg-white lg:col-span-7">
                {/* DPP Dark Forest Header */}
                <div className="flex flex-wrap items-start justify-between gap-4 rounded-t-xl bg-[#0F291E] p-5 text-white">
                  <div>
                    <p className="text-xs font-semibold text-emerald-300">
                      Digital Product Passport (DPP) ·{" "}
                      {isId ? activeLot.commodity : activeLot.commodityEn}
                    </p>
                    <h4 className="mt-1 text-base font-bold">
                      {isId ? activeLot.titleId : activeLot.titleEn}
                    </h4>
                    <p className="mt-1 font-mono text-xs text-slate-300">
                      EU TRACES Ref: {activeLot.tracesDdsRef}
                    </p>
                  </div>

                  {/* QR Code SVG */}
                  <div className="rounded-lg bg-white p-2">
                    <svg
                      viewBox="0 0 21 21"
                      className="h-16 w-16"
                      role="img"
                      aria-label={`QR Code for ${activeLot.tracesDdsRef}`}
                    >
                      {qrMatrix.map((row, r) =>
                        row.map(
                          (filled, c) =>
                            filled && (
                              <rect
                                key={`${r}-${c}`}
                                x={c}
                                y={r}
                                width={1}
                                height={1}
                                fill="#0F291E"
                              />
                            )
                        )
                      )}
                    </svg>
                  </div>
                </div>

                {/* DPP Body */}
                <div className="space-y-5 p-5">
                  {/* Shipment facts */}
                  <dl className="grid grid-cols-2 gap-3 text-xs sm:grid-cols-3">
                    <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                      <dt className="text-slate-500">{isId ? "Eksportir" : "Exporter"}</dt>
                      <dd className="mt-0.5 font-semibold text-slate-900">
                        {activeLot.exporterName}
                      </dd>
                    </div>
                    <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                      <dt className="text-slate-500">{isId ? "Pelabuhan Tujuan" : "Destination Port"}</dt>
                      <dd className="mt-0.5 font-semibold text-slate-900">
                        {activeLot.destinationPort}
                      </dd>
                    </div>
                    <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                      <dt className="text-slate-500">{isId ? "Bebas Deforestasi" : "Deforestation Cutoff"}</dt>
                      <dd className="mt-0.5 font-mono font-semibold text-emerald-700">
                        {activeLot.deforestationFreeSince} (Pass)
                      </dd>
                    </div>
                  </dl>

                  {/* Origin Polygon Map & Privacy Control */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
                    <div className="rounded-lg border border-slate-200 bg-[#0F291E] p-3 text-white sm:col-span-5">
                      <div className="mb-2 flex items-center justify-between text-[11px] text-emerald-300">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          <span>{isId ? "Poligon Asal Kebun" : "Origin Plot Polygons"}</span>
                        </span>
                        <span className="font-mono">EPSG:4326</span>
                      </div>
                      <svg viewBox="0 0 100 100" className="h-32 w-full rounded bg-black/25">
                        <line x1="0" y1="50" x2="100" y2="50" stroke="rgba(255,255,255,0.08)" strokeWidth="0.5" />
                        <line x1="50" y1="0" x2="50" y2="100" stroke="rgba(255,255,255,0.08)" strokeWidth="0.5" />
                        {activeLotPlots.map((p, idx) => (
                          <polygon
                            key={p.id}
                            points={p.initialVertices
                              .map((v) => `${v.x + idx * 4 - 2},${v.y + idx * 3 - 2}`)
                              .join(" ")}
                            fill="rgba(16,185,129,0.28)"
                            stroke="#10B981"
                            strokeWidth="1.1"
                          />
                        ))}
                      </svg>
                    </div>

                    <div className="flex flex-col justify-between space-y-3 sm:col-span-7">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[#0F291E]">
                          {isId ? "Daftar Kebun Pemasok Terverifikasi" : "Verified Supplier Plots"}
                        </span>
                        <button
                          type="button"
                          onClick={() => setMaskFarmerPii((m) => !m)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
                        >
                          {maskFarmerPii ? (
                            <EyeOff className="h-3.5 w-3.5 text-emerald-700" />
                          ) : (
                            <Eye className="h-3.5 w-3.5 text-slate-600" />
                          )}
                          <span>
                            {maskFarmerPii
                              ? isId
                                ? "Privasi Petani Disamarkan"
                                : "Farmer PII Masked"
                              : isId
                              ? "Tampilkan Nama Petani"
                              : "Full Farmer Name"}
                          </span>
                        </button>
                      </div>

                      <div className="divide-y divide-slate-200 rounded-lg border border-slate-200 text-xs">
                        {activeLotPlots.map((p) => (
                          <div key={p.id} className="flex items-center justify-between px-3 py-2">
                            <div>
                              <p className="font-mono font-semibold text-slate-900">
                                {maskFarmerPii ? p.anonymizedId : p.farmerName}
                              </p>
                              <p className="text-[11px] text-slate-500">
                                {p.id} · {p.legalityDocType}
                              </p>
                            </div>
                            <div className="text-right font-mono tabular-nums">
                              <p className="font-semibold text-[#0F291E]">{p.areaHa.toFixed(2)} Ha</p>
                              <p className="text-[11px] text-emerald-700">{p.riskStatus}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Footer Actions */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
                    <div className="inline-flex items-center gap-2 text-xs font-medium text-emerald-800">
                      <PackageCheck className="h-4 w-4" />
                      <span>
                        {isId
                          ? "Siap verifikasi kepabeanan EU TRACES NT"
                          : "Ready for EU TRACES NT customs audit"}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        const fc = buildGeoJsonFeatureCollection(
                          activeLotPlots.map((plot) => ({ plot })),
                          maskFarmerPii
                        );
                        downloadGeoJsonFile(`${activeLot.lotCode}_DPP_WGS84.geojson`, fc);
                      }}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#0F291E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#173e2e] cursor-pointer"
                    >
                      <Download className="h-4 w-4" />
                      <span>
                        {isId ? "Download GeoJSON Passport" : "Download GeoJSON Passport"}
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
