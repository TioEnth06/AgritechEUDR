import React, { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, RotateCcw, X } from "lucide-react";
import type { Language } from "../types/eudr";

interface ReadinessQuizModalProps {
  isOpen: boolean;
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onClose: () => void;
  onOpenWorkspace: () => void;
}

const QUESTIONS = {
  id: [
    {
      id: "geo",
      question: "1. Apakah kebun pemasok Anda sudah memiliki poligon batas lahan berformat WGS 84 (6 angka desimal)?",
      options: [
        { label: "Ya, seluruh kebun sudah terpetakan poligon 6 desimal", score: 25 },
        { label: "Sebagian masih berupa titik koordinat GPS tunggal", score: 12 },
        { label: "Belum ada data geolokasi digital", score: 0 },
      ],
    },
    {
      id: "fourHa",
      question: "2. Bagaimana kepatuhan terhadap aturan poligon wajib untuk lahan di atas 4 hektar?",
      options: [
        { label: "Sudah divalidasi anti-overlap dan tertutup sempurna", score: 25 },
        { label: "Masih diperiksa manual lewat spreadsheet / GIS", score: 12 },
        { label: "Belum memisahkan lahan di atas dan di bawah 4 Ha", score: 0 },
      ],
    },
    {
      id: "cutoff",
      question: "3. Apakah lahan telah melalui skrining citra satelit bebas deforestasi pasca-31 Desember 2020?",
      options: [
        { label: "Sudah diuji historis terhadap baseline tutupan hutan 2020", score: 25 },
        { label: "Baru dilakukan pada sebagian koperasi inti", score: 12 },
        { label: "Belum pernah dilakukan verifikasi satelit", score: 0 },
      ],
    },
    {
      id: "legal",
      question: "4. Apakah bukti legalitas lahan (SHM, SKT, STDB, ISPO/SVLK) sudah terdigitalisasi dan tertaut ke batch ekspor?",
      options: [
        { label: "Sudah terindeks digital per lot pengapalan", score: 25 },
        { label: "Masih berupa arsip kertas / foto di tingkat pengepul", score: 12 },
        { label: "Belum terkumpul sistematis", score: 0 },
      ],
    },
  ],
  en: [
    {
      id: "geo",
      question: "1. Do your supplier farms already have WGS 84 boundary polygons with 6-decimal precision?",
      options: [
        { label: "Yes, all plots are mapped with 6-decimal polygons", score: 25 },
        { label: "Partially mapped using single GPS points only", score: 12 },
        { label: "No digital geolocation data yet", score: 0 },
      ],
    },
    {
      id: "fourHa",
      question: "2. How is compliance handled for the mandatory polygon rule on plots exceeding 4 hectares?",
      options: [
        { label: "Validated automatically for closure and anti-overlap", score: 25 },
        { label: "Checked manually in GIS / spreadsheets", score: 12 },
        { label: "Plots above and below 4 Ha are not separated yet", score: 0 },
      ],
    },
    {
      id: "cutoff",
      question: "3. Have production plots been screened against the post-31 Dec 2020 deforestation cutoff?",
      options: [
        { label: "Yes, verified against the 2020 forest canopy baseline", score: 25 },
        { label: "Completed for core cooperatives only", score: 12 },
        { label: "No satellite screening performed yet", score: 0 },
      ],
    },
    {
      id: "legal",
      question: "4. Are Indonesian legality documents (SHM, SKT, STDB, ISPO/SVLK) digitized and linked to export lots?",
      options: [
        { label: "Digitally indexed and linked per export shipment", score: 25 },
        { label: "Stored as paper archives or phone photos at collectors", score: 12 },
        { label: "Not systematically collected yet", score: 0 },
      ],
    },
  ],
};

export const ReadinessQuizModal: React.FC<ReadinessQuizModalProps> = ({
  isOpen,
  lang,
  onChangeLang,
  onClose,
  onOpenWorkspace,
}) => {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isId = lang === "id";
  const qs = QUESTIONS[lang];
  const answeredCount = Object.keys(answers).length;
  const totalScore = Object.values(answers).reduce((a, b) => a + b, 0);

  const getTier = () => {
    if (totalScore >= 85) {
      return {
        title: isId ? "Siap Ekspor EU TRACES" : "EU TRACES Export Ready",
        desc: isId
          ? "Fondasi geolokasi, skrining 2020, dan legalitas Anda sudah sangat kuat. Langkah berikutnya adalah mengotomatiskan agregasi GeoJSON DDS per pengapalan."
          : "Your geolocation, 2020 screening, and legality records are well aligned. Next step is automating per-shipment GeoJSON DDS packaging.",
        tone: "text-emerald-700 bg-emerald-50 border-emerald-200",
      };
    }
    if (totalScore >= 45) {
      return {
        title: isId ? "Perlu Standardisasi Teknis" : "Technical Standardization Needed",
        desc: isId
          ? "Sebagian data sudah tersedia, namun Anda perlu menutup celah poligon > 4 Ha dan digitalisasi OCR surat tanah agar lolos audit importir EU."
          : "Core data exists, but closing > 4 Ha polygon gaps and OCR digitization of land permits is required before EU customs submission.",
        tone: "text-amber-800 bg-amber-50 border-amber-200",
      };
    }
    return {
      title: isId ? "Prioritas Tinggi — Segera Mulai Pemetaan" : "High Priority — Immediate Mapping Required",
      desc: isId
        ? "Rantai pasok Anda berisiko tertahan di pelabuhan Eropa pada Desember 2026. Mulai dengan pemetaan drone-to-polygon pada koperasi pemasok utama."
        : "Shipments face customs rejection risks in December 2026. Begin with drone-to-polygon boundary capture across primary supplier cooperatives.",
      tone: "text-red-800 bg-red-50 border-red-200",
    };
  };

  const resetQuiz = () => {
    setAnswers({});
    setSubmitted(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="EUDR readiness checklist"
    >
      <div
        className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <p className="text-xs font-semibold text-emerald-700">
              {isId ? "Asesmen Mandiri Kepatuhan EUDR" : "EUDR Compliance Self-Assessment"}
            </p>
            <h3 className="text-lg font-bold text-[#0F291E]">
              {isId ? "Cek Kesiapan Rantai Pasok Anda" : "Check Your Supply Chain Readiness"}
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
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="overflow-y-auto p-6">
          {!submitted ? (
            <div className="space-y-6">
              {qs.map((q) => (
                <fieldset key={q.id} className="space-y-2.5">
                  <legend className="text-sm font-semibold text-[#0F291E]">
                    {q.question}
                  </legend>
                  <div className="space-y-2">
                    {q.options.map((opt, idx) => {
                      const selected = answers[q.id] === opt.score;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() =>
                            setAnswers((prev) => ({ ...prev, [q.id]: opt.score }))
                          }
                          className={`flex w-full items-center justify-between rounded-lg border px-4 py-2.5 text-left text-sm transition-colors cursor-pointer ${
                            selected
                              ? "border-emerald-600 bg-emerald-50/70 font-semibold text-[#0F291E]"
                              : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                          }`}
                        >
                          <span>{opt.label}</span>
                          {selected && (
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              ))}

              <div className="flex items-center justify-between border-t border-slate-200 pt-4">
                <span className="text-xs font-medium text-slate-500 tabular-nums">
                  {answeredCount} / {qs.length}{" "}
                  {isId ? "pertanyaan terjawab" : "questions answered"}
                </span>
                <button
                  type="button"
                  disabled={answeredCount < qs.length}
                  onClick={() => setSubmitted(true)}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0F291E] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#173e2e] disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
                >
                  <span>{isId ? "Lihat Hasil Kesiapan" : "View Readiness Result"}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              {(() => {
                const tier = getTier();
                return (
                  <div className={`rounded-xl border p-5 ${tier.tone}`}>
                    <div className="flex items-baseline justify-between gap-4">
                      <h4 className="text-lg font-bold">{tier.title}</h4>
                      <span className="font-mono text-xl font-bold tabular-nums">
                        {totalScore}/100
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed">{tier.desc}</p>
                  </div>
                );
              })()}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={resetQuiz}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>{isId ? "Ulangi Kuis" : "Retake Quiz"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenWorkspace();
                  }}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0F291E] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#173e2e] cursor-pointer"
                >
                  <span>{isId ? "Coba Simulasi Workspace" : "Open Live Workspace"}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
