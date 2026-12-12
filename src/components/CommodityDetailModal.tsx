import React, { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, FileCode2, MapPinned, X } from "lucide-react";
import { EUDR_COMMODITIES, FARM_PLOTS } from "../data/eudrData";
import type { CommodityId, CommoditySpec, Language } from "../types/eudr";
import { COMMODITY_VISUALS } from "./CommoditySection";

interface CommodityDetailModalProps {
  commodity: CommoditySpec | null;
  lang: Language;
  onSelectCommodity: (commodity: CommoditySpec) => void;
  onChangeLang: (lang: Language) => void;
  onClose: () => void;
  onOpenDroneForCommodity: (commodityId: CommodityId, plotId: string) => void;
}

export const CommodityDetailModal: React.FC<CommodityDetailModalProps> = ({
  commodity,
  lang,
  onSelectCommodity,
  onChangeLang,
  onClose,
  onOpenDroneForCommodity,
}) => {
  const [imgErrorIds, setImgErrorIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!commodity) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [commodity, onClose]);

  if (!commodity) return null;

  const isId = lang === "id";
  const matchedPlot =
    FARM_PLOTS.find((p) => p.id === commodity.defaultPlotId) ?? FARM_PLOTS[0];
  const visual = COMMODITY_VISUALS[commodity.id];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={isId ? commodity.nameId : commodity.nameEn}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 bg-[#0F291E] px-6 py-4 text-white">
          <div>
            <p className="text-xs font-semibold text-emerald-300">
              {isId ? "Lampiran I EUDR · Syarat & Kode HS Turunan" : "EUDR Annex I · Rules & Derivative HS Codes"}
            </p>
            <h3 className="mt-0.5 text-lg font-bold">
              {isId ? commodity.nameId : commodity.nameEn}
            </h3>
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
              onClick={onClose}
              aria-label={isId ? "Tutup modal" : "Close modal"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 text-white hover:bg-white/10 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Commodity Quick Switcher */}
        <div className="flex flex-wrap gap-1.5 border-b border-slate-200 bg-[#F7FAF8] px-6 py-2.5">
          {EUDR_COMMODITIES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectCommodity(item)}
              className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                item.id === commodity.id
                  ? "bg-[#0F291E] text-white"
                  : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
              }`}
            >
              {isId ? item.nameId : item.nameEn}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="space-y-6 overflow-y-auto p-6">
          {/* Commodity Visual + Specific Land Mapping Rule */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-12">
            <div className="relative h-44 overflow-hidden rounded-xl border border-slate-200 bg-[#0F291E] sm:col-span-5 sm:h-auto">
              {!imgErrorIds[commodity.id] ? (
                <img
                  src={visual.imageUrl}
                  alt={isId ? commodity.nameId : commodity.nameEn}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setImgErrorIds((prev) => ({ ...prev, [commodity.id]: true }))
                  }
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="h-full w-full bg-gradient-to-br from-[#0F291E] to-[#184432]" />
              )}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F291E]/85 via-transparent to-transparent" />
              <div className="pointer-events-none absolute bottom-3 left-3 font-mono text-[11px] font-semibold text-emerald-300">
                {isId ? visual.badgeId : visual.badgeEn}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-[#F7FAF8] p-5 sm:col-span-7">
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800">
                <MapPinned className="h-4 w-4" />
                <span>
                  {isId ? commodity.mappingRuleTitleId : commodity.mappingRuleTitleEn}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                {isId ? commodity.mappingRequirementId : commodity.mappingRequirementEn}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600">
                <CheckCircle2 className="h-4 w-4 text-emerald-700" />
                <span>
                  {isId ? "Dokumen Legalitas Acuan:" : "Reference Legality Permits:"}{" "}
                  <strong className="text-[#0F291E]">{commodity.legalityFocus}</strong>
                </span>
              </div>
            </div>
          </div>

          {/* HS Codes Table */}
          <div>
            <div className="mb-2.5 flex items-center gap-2 text-sm font-bold text-[#0F291E]">
              <FileCode2 className="h-4 w-4 text-emerald-700" />
              <span>
                {isId
                  ? "Daftar Kode HS Produk Turunan Wajib EUDR"
                  : "Mandatory EUDR Derivative Product HS Codes"}
              </span>
            </div>
            <div className="overflow-hidden rounded-xl border border-slate-200">
              <table className="w-full border-collapse text-left text-xs">
                <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
                  <tr>
                    <th className="px-4 py-2.5 font-semibold">HS Code</th>
                    <th className="px-4 py-2.5 font-semibold">
                      {isId ? "Deskripsi Produk Turunan" : "Derivative Product Description"}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {commodity.hsCodes.map((row) => (
                    <tr key={row.code}>
                      <td className="px-4 py-2.5 font-mono font-semibold text-[#0F291E] whitespace-nowrap">
                        HS {row.code}
                      </td>
                      <td className="px-4 py-2.5 text-slate-700">
                        {isId ? row.productId : row.productEn}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Action Footer */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-4">
            <div className="text-xs text-slate-600">
              {isId ? "Sampel Dataset Indonesia:" : "Indonesian Sample Dataset:"}{" "}
              <span className="font-mono font-semibold text-[#0F291E]">
                {matchedPlot.id} ({matchedPlot.region})
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenDroneForCommodity(commodity.id, matchedPlot.id);
              }}
              className="inline-flex items-center gap-2 rounded-lg bg-[#0F291E] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#173e2e] cursor-pointer"
            >
              <span>
                {isId
                  ? `Uji Pemetaan Drone ${commodity.nameId}`
                  : `Test Drone Mapping for ${commodity.nameEn}`}
              </span>
              <ArrowRight className="h-4 w-4 text-emerald-400" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
