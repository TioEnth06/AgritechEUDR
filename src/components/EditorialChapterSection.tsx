import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import { ASSET_IMAGES } from "../data/eudrData";
import type { Language, RoleTab } from "../types/eudr";

interface EditorialChapterSectionProps {
  lang: Language;
  onOpenRoleTab: (tab: RoleTab) => void;
}

type ChapterKey = "m1" | "m2" | "m3" | "m4";

export const EditorialChapterSection: React.FC<EditorialChapterSectionProps> = ({
  lang,
  onOpenRoleTab,
}) => {
  const [activeChapter, setActiveChapter] = useState<ChapterKey>("m1");
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const isId = lang === "id";

  const chapters: {
    key: ChapterKey;
    num: string;
    menuTitle: string;
    topicTitle: string;
    statementLead: string;
    highlightOne: string;
    thumbOne: string;
    thumbOneAlt: string;
    statementMid: string;
    highlightTwo: string;
    thumbTwo: string;
    thumbTwoAlt: string;
    statementTail: string;
    featureImage: string;
    featureAlt: string;
    featureCaption: string;
    ctaLabel: string;
    ctaAction: () => void;
    anchorHref: string;
    anchorLabel: string;
  }[] = isId
    ? [
        {
          key: "m1",
          num: "01",
          menuTitle: "Drone-to-Polygon",
          topicTitle: "Apa Itu Drone-to-Polygon",
          statementLead: "Data capture drone mengubah ",
          highlightOne: "foto udara kebun petani",
          thumbOne: ASSET_IMAGES.orthoGayo,
          thumbOneAlt: "Foto ortomosaik drone kebun kopi",
          statementMid: " menjadi ",
          highlightTwo: "batas poligon WGS 84 siap audit",
          thumbTwo: ASSET_IMAGES.legalStdb,
          thumbTwoAlt: "Verifikasi dokumen legalitas STDB",
          statementTail: " tanpa survei GPS manual berminggu-minggu.",
          featureImage: ASSET_IMAGES.fieldSurveyor,
          featureAlt: "Petugas lapangan mengoperasikan drone pemetaan agrikultur",
          featureCaption:
            "Survei udara resolusi tinggi di perkebunan rakyat menghasilkan poligon tertutup 6 desimal sekaligus memindai dokumen SHM, SKT, dan STDB.",
          ctaLabel: "Uji Upload Foto Drone & OCR",
          ctaAction: () => onOpenRoleTab("farmer"),
          anchorHref: "#drone-tech",
          anchorLabel: "Lihat Arsitektur AI",
        },
        {
          key: "m2",
          num: "02",
          menuTitle: "Ekosistem 3 Peran",
          topicTitle: "Terhubung dari Hulu ke Pelabuhan Eropa",
          statementLead: "Kepatuhan EUDR menyatukan ",
          highlightOne: "petani swadaya Indonesia",
          thumbOne: ASSET_IMAGES.coffeeCherry,
          thumbOneAlt: "Hasil panen kopi rakyat Gayo",
          statementMid: " dengan ",
          highlightTwo: "eksportir dan pembeli Uni Eropa",
          thumbTwo: ASSET_IMAGES.euImporter,
          thumbTwoAlt: "Audit Digital Product Passport importir Eropa",
          statementTail: " dalam satu rantai pasok bebas deforestasi.",
          featureImage: ASSET_IMAGES.exportWarehouse,
          featureAlt: "Gudang agregasi dan ekspor komoditas agrikultur Indonesia",
          featureCaption:
            "Setiap lot panen terverifikasi bebas pencampuran lahan berisiko tinggi dan diterbitkan ke GeoJSON EU TRACES serta Digital Product Passport.",
          ctaLabel: "Buka Workspace Trader",
          ctaAction: () => onOpenRoleTab("trader"),
          anchorHref: "#roles",
          anchorLabel: "Pelajari 3 Peran",
        },
        {
          key: "m3",
          num: "03",
          menuTitle: "Cara Kerja AI",
          topicTitle: "Bagaimana Verifikasi Berjalan",
          statementLead: "Setiap poligon diuji silang terhadap ",
          highlightOne: "citra kanopi 31 Des 2020",
          thumbOne: ASSET_IMAGES.satelliteCanopy,
          thumbOneAlt: "Citra satelit tutupan kanopi hutan",
          statementMid: " dan ",
          highlightTwo: "validasi topologi otomatis",
          thumbTwo: ASSET_IMAGES.droneMapPalmRiau,
          thumbTwoAlt: "Blok kebun kelapa sawit terpetakan",
          statementTail: " sebelum ekspor diterbitkan ke kepabeanan Eropa.",
          featureImage: ASSET_IMAGES.satelliteCanopy,
          featureAlt: "Perbandingan citra satelit kanopi 2020 dan 2026",
          featureCaption:
            "Mesin AI memverifikasi tutupan tajuk pasca-2020, menutup celah garis menyilang, dan menghasilkan referensi audit instan.",
          ctaLabel: "Lihat Paspor Digital EU",
          ctaAction: () => onOpenRoleTab("buyer"),
          anchorHref: "#drone-tech",
          anchorLabel: "Detail Mesin AI",
        },
        {
          key: "m4",
          num: "04",
          menuTitle: "7 Komoditas EUDR",
          topicTitle: "Cakupan Komoditas & Produk Turunan",
          statementLead: "Satu standar pemetaan adaptif untuk ",
          highlightOne: "sawit, kopi, kakao, dan karet",
          thumbOne: ASSET_IMAGES.cocoaPods,
          thumbOneAlt: "Buah kakao perkebunan Sulawesi",
          statementMid: " hingga ",
          highlightTwo: "kayu, kedelai, dan ternak",
          thumbTwo: ASSET_IMAGES.cattlePasture,
          thumbTwoAlt: "Padang penggembalaan ternak terpetakan",
          statementTail: " lengkap dengan pemetaan kode HS ekspor.",
          featureImage: ASSET_IMAGES.rubberTapping,
          featureAlt: "Sadap karet alam perkebunan Sumatera",
          featureCaption:
            "Parameter poligon dan persyaratan legalitas menyesuaikan karakter tiap komoditas dari kebun rakyat hingga padang penggembalaan.",
          ctaLabel: "Coba Pemetaan Komoditas",
          ctaAction: () => onOpenRoleTab("farmer"),
          anchorHref: "#commodities",
          anchorLabel: "Lihat 7 Komoditas",
        },
      ]
    : [
        {
          key: "m1",
          num: "01",
          menuTitle: "Drone-to-Polygon",
          topicTitle: "What Is Drone-to-Polygon",
          statementLead: "Aerial drone capture transforms ",
          highlightOne: "smallholder orthomosaics",
          thumbOne: ASSET_IMAGES.orthoGayo,
          thumbOneAlt: "Highland coffee drone orthomosaic",
          statementMid: " into ",
          highlightTwo: "audit-ready WGS 84 polygons",
          thumbTwo: ASSET_IMAGES.legalStdb,
          thumbTwoAlt: "Land permit STDB OCR extraction",
          statementTail: " without weeks of manual GPS walking.",
          featureImage: ASSET_IMAGES.fieldSurveyor,
          featureAlt: "Agritech field operator preparing drone survey",
          featureCaption:
            "High-resolution aerial mapping generates closed 6-decimal polygons while simultaneously extracting Indonesian STDB, SHM, and SKT legal permits.",
          ctaLabel: "Try Drone Upload & OCR",
          ctaAction: () => onOpenRoleTab("farmer"),
          anchorHref: "#drone-tech",
          anchorLabel: "View AI Architecture",
        },
        {
          key: "m2",
          num: "02",
          menuTitle: "3-Role Ecosystem",
          topicTitle: "Connected From Farm Plot to EU Port",
          statementLead: "EUDR readiness unites ",
          highlightOne: "Indonesian smallholder farms",
          thumbOne: ASSET_IMAGES.coffeeCherry,
          thumbOneAlt: "Gayo coffee harvest cherries",
          statementMid: " with ",
          highlightTwo: "exporters and European buyers",
          thumbTwo: ASSET_IMAGES.euImporter,
          thumbTwoAlt: "European importer reviewing Digital Product Passport",
          statementTail: " across a single deforestation-free chain.",
          featureImage: ASSET_IMAGES.exportWarehouse,
          featureAlt: "Indonesian commodity aggregation warehouse",
          featureCaption:
            "Every export lot prevents mixing with high-risk plots and compiles directly into compliant EU TRACES GeoJSON and Digital Product Passports.",
          ctaLabel: "Open Trader Workspace",
          ctaAction: () => onOpenRoleTab("trader"),
          anchorHref: "#roles",
          anchorLabel: "Explore 3 Roles",
        },
        {
          key: "m3",
          num: "03",
          menuTitle: "How AI Works",
          topicTitle: "How Automated Verification Works",
          statementLead: "Every polygon is cross-checked against ",
          highlightOne: "Dec 31, 2020 canopy baselines",
          thumbOne: ASSET_IMAGES.satelliteCanopy,
          thumbOneAlt: "Satellite tropical forest canopy baseline",
          statementMid: " and ",
          highlightTwo: "automated GeoJSON topology rules",
          thumbTwo: ASSET_IMAGES.droneMapPalmRiau,
          thumbTwoAlt: "Mapped oil palm plantation block",
          statementTail: " prior to EU customs clearance.",
          featureImage: ASSET_IMAGES.satelliteCanopy,
          featureAlt: "Multi-year satellite canopy comparison",
          featureCaption:
            "AI verifies post-2020 forest cover, prevents self-intersecting rings, and attaches verifiable DDS reference payloads.",
          ctaLabel: "Inspect Digital Passport",
          ctaAction: () => onOpenRoleTab("buyer"),
          anchorHref: "#drone-tech",
          anchorLabel: "Inspect AI Engine",
        },
        {
          key: "m4",
          num: "04",
          menuTitle: "7 EUDR Commodities",
          topicTitle: "Regulated Commodity Scope",
          statementLead: "One adaptive mapping workflow covering ",
          highlightOne: "palm oil, coffee, cocoa, and rubber",
          thumbOne: ASSET_IMAGES.cocoaPods,
          thumbOneAlt: "Sulawesi cocoa harvest pods",
          statementMid: " alongside ",
          highlightTwo: "timber, soy, and cattle",
          thumbTwo: ASSET_IMAGES.cattlePasture,
          thumbTwoAlt: "Grazing pasture polygons",
          statementTail: " with full derivative HS code compliance.",
          featureImage: ASSET_IMAGES.rubberTapping,
          featureAlt: "Natural rubber plantation tapping",
          featureCaption:
            "Polygon tolerances and legality rules adapt per commodity — from smallholder agroforestry parcels to multi-pasture livestock tracts.",
          ctaLabel: "Test Commodity Mapping",
          ctaAction: () => onOpenRoleTab("farmer"),
          anchorHref: "#commodities",
          anchorLabel: "Browse 7 Commodities",
        },
      ];

  const current = chapters.find((c) => c.key === activeChapter) ?? chapters[0];

  const renderInlineThumb = (src: string, alt: string, id: string) => (
    <span className="mx-1.5 inline-flex h-9 w-14 align-middle overflow-hidden rounded-full bg-[#F1EADF] sm:h-11 sm:w-18">
      {!imgErrors[id] ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setImgErrors((p) => ({ ...p, [id]: true }))}
          className="h-full w-full object-cover"
        />
      ) : (
        <span className="h-full w-full bg-[#0F291E]/15" />
      )}
    </span>
  );

  return (
    <section id="chapters" className="border-b border-[#DFDAD8] bg-[#F8F3F0] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Clean Unboxed Hairline Chapter Navigation */}
        <div
          role="tablist"
          aria-label={isId ? "Bab Eksplorasi Platform" : "Platform Exploration Chapters"}
          className="grid grid-cols-2 gap-6 border-b border-[#DFDAD8] lg:grid-cols-4"
        >
          {chapters.map((item) => {
            const isActive = item.key === activeChapter;
            return (
              <button
                key={item.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveChapter(item.key)}
                className={`relative pb-4 text-left transition-colors duration-150 cursor-pointer ${
                  isActive
                    ? "text-[#0F291E]"
                    : "text-[#0F291E]/45 hover:text-[#0F291E]/80"
                }`}
              >
                <span className="font-mono text-xs font-medium text-[#007236]">
                  {item.num}.
                </span>
                <p className="mt-1 text-sm font-semibold tracking-tight sm:text-base">
                  {item.menuTitle}
                </p>
                <span
                  className={`absolute bottom-0 left-0 h-0.5 transition-all duration-200 ${
                    isActive ? "w-full bg-[#007236]" : "w-0 bg-transparent"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Clean Editorial Story Stage */}
        <div className="mt-14 grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-[#007236]">
              {current.num}. {current.topicTitle}
            </p>

            <h2 className="mt-5 text-[clamp(1.8rem,3.1vw,2.75rem)] font-medium leading-[1.32] tracking-tight text-[#0F291E] [text-wrap:balance]">
              {current.statementLead}
              <span className="editorial-underline font-semibold text-[#0F291E]">
                {current.highlightOne}
              </span>
              {renderInlineThumb(
                current.thumbOne,
                current.thumbOneAlt,
                `${current.key}-t1`
              )}
              {current.statementMid}
              <span className="editorial-underline font-semibold text-[#0F291E]">
                {current.highlightTwo}
              </span>
              {renderInlineThumb(
                current.thumbTwo,
                current.thumbTwoAlt,
                `${current.key}-t2`
              )}
              {current.statementTail}
            </h2>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={current.ctaAction}
                className="inline-flex items-center gap-2 rounded-full bg-[#0F291E] px-6 py-3 text-sm font-semibold text-[#F8F3F0] transition-colors duration-150 hover:bg-[#007236] cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>{current.ctaLabel}</span>
                <ArrowRight className="h-4 w-4 text-emerald-300" />
              </button>

              <a
                href={current.anchorHref}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F291E] underline decoration-[#DFDAD8] underline-offset-4 hover:decoration-[#007236]"
              >
                <span>{current.anchorLabel}</span>
              </a>
            </div>
          </div>

          {/* Clean Borderless Photograph + Quiet Caption */}
          <div className="lg:col-span-5">
            <figure>
              <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#F1EADF]">
                {!imgErrors[`${current.key}-feat`] ? (
                  <img
                    src={current.featureImage}
                    alt={current.featureAlt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setImgErrors((p) => ({ ...p, [`${current.key}-feat`]: true }))
                    }
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="h-full w-full bg-gradient-to-br from-[#F1EADF] to-[#DFDAD8]" />
                )}
              </div>
              <figcaption className="mt-3 text-xs leading-relaxed text-[#0F291E]/70">
                {current.featureCaption}
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
};
