import type { CommoditySpec, ExportLot, FarmPlot, Language } from "../types/eudr";

export const ASSET_IMAGES = {
  heroDrone: "/src/assets/images/hero_agroforestry_drone_1797058442053.jpg",
  orthoGayo: "/src/assets/images/drone_orthomosaic_gayo_1797058443547.jpg",
  legalStdb: "/src/assets/images/legal_doc_stdb_sample_1797058443976.jpg",
  satelliteCanopy: "/src/assets/images/satellite_canopy_baseline_1797058444596.jpg",
  fieldSurveyor: "/src/assets/images/agritech_drone_field_operator_1797059199412.jpg",
  exportWarehouse: "/src/assets/images/agritech_export_warehouse_1797059199958.jpg",
  euImporter: "/src/assets/images/eu_importer_inspection_1797059198423.jpg",
  palmAgroforestry: "/src/assets/images/agritech_palm_agroforestry_1797059198857.jpg",
  coffeeCherry: "/src/assets/images/commodity_coffee_gayo_1797059476670.jpg",
  cocoaPods: "/src/assets/images/commodity_cocoa_sulawesi_1797059477305.jpg",
  rubberTapping: "/src/assets/images/commodity_rubber_sumatera_1797059475989.jpg",
  soyField: "/src/assets/images/commodity_soy_farmland_1797059476363.jpg",
  cattlePasture: "/src/assets/images/commodity_cattle_pasture_1797059475537.jpg",
  droneMapPalmRiau: "/src/assets/images/drone_map_palm_riau_1797060378584.jpg",
  droneMapCocoaSulawesi: "/src/assets/images/drone_map_cocoa_sulawesi_1797060379727.jpg",
  droneMapRubberSumatera: "/src/assets/images/drone_map_rubber_sumatera_1797060378991.jpg",
  droneMapSoyJava: "/src/assets/images/drone_map_soy_java_1797060378019.jpg",
  droneMapCattleSumbawa: "/src/assets/images/drone_map_cattle_sumbawa_1797060379929.jpg",
} as const;

export const EUDR_COMMODITIES: CommoditySpec[] = [
  {
    id: "palm_oil",
    nameId: "Kelapa Sawit",
    nameEn: "Oil Palm",
    derivativesSummaryId: "CPO, PKO, Bungkil Inti Sawit, Oleokimia & Gliserol",
    derivativesSummaryEn: "CPO, PKO, Palm Kernel Cake, Oleochemicals & Glycerol",
    hsCodes: [
      { code: "1511", productId: "Minyak Sawit Mentah (CPO) & Fraksinya", productEn: "Crude Palm Oil (CPO) & Fractions" },
      { code: "1513 21", productId: "Minyak Inti Sawit (PKO)", productEn: "Palm Kernel Oil (PKO)" },
      { code: "2306 60", productId: "Bungkil Inti Sawit (Palm Kernel Expeller)", productEn: "Palm Kernel Cake / Expeller" },
      { code: "3823 19", productId: "Asam Lemak Industri & Oleokimia", productEn: "Industrial Fatty Acids & Oleochemicals" },
    ],
    mappingRuleTitleId: "Poligon Blok Kebun & Peta Konsesi",
    mappingRuleTitleEn: "Plantation Block Polygon & Concession Map",
    mappingRequirementId: "Wajib poligon WGS 84 penuh untuk blok kebun > 4 Ha dengan pemisahan area konservasi bernilai tinggi (HCV/HCS) dan verifikasi STDB/ISPO/RSPO.",
    mappingRequirementEn: "Mandatory full WGS 84 polygon for plantation blocks > 4 Ha, separating HCV/HCS areas and verifying STDB/ISPO/RSPO permits.",
    legalityFocus: "STDB · SHM · ISPO · RSPO",
    defaultPlotId: "PLOT-RIAU-007",
  },
  {
    id: "coffee",
    nameId: "Kopi",
    nameEn: "Coffee",
    derivativesSummaryId: "Biji Hijau (Green Bean), Kopi Sangrai, Sekam & Ekstrak",
    derivativesSummaryEn: "Green Coffee Beans, Roasted Coffee, Husks & Extracts",
    hsCodes: [
      { code: "0901 11", productId: "Kopi Biji Hijau (Tidak Disangrai, Berkafein)", productEn: "Coffee, Not Roasted, Not Decaffeinated (Green Bean)" },
      { code: "0901 21", productId: "Kopi Sangrai Berkafein", productEn: "Roasted Coffee, Not Decaffeinated" },
      { code: "0901 90", productId: "Sekam & Kulit Kopi serta Pengganti Kopi", productEn: "Coffee Husks, Skins & Coffee Substitutes" },
    ],
    mappingRuleTitleId: "Poligon Kebun Rakyat & Agroforestri",
    mappingRuleTitleEn: "Smallholder Farm & Agroforestry Polygon",
    mappingRequirementId: "Deteksi batas parit dan pohon penaung kebun kopi rakyat; lahan <= 4 Ha dapat memakai titik atau poligon, sedangkan > 4 Ha wajib poligon tertutup.",
    mappingRequirementEn: "Detects drainage trenches and shade-tree canopies; plots <= 4 Ha allow point or polygon, while > 4 Ha require closed polygons.",
    legalityFocus: "STDB · SKT · SHM · Koperasi",
    defaultPlotId: "PLOT-GAYO-014",
  },
  {
    id: "cocoa",
    nameId: "Kakao",
    nameEn: "Cocoa",
    derivativesSummaryId: "Biji Kakao, Pasta, Mentega Kakao, Bubuk & Cokelat",
    derivativesSummaryEn: "Cocoa Beans, Paste, Cocoa Butter, Powder & Chocolate",
    hsCodes: [
      { code: "1801", productId: "Biji Kakao Utuh atau Pecah, Mentah/Disangrai", productEn: "Cocoa Beans, Whole or Broken, Raw or Roasted" },
      { code: "1803", productId: "Pasta Kakao (Cocoa Paste)", productEn: "Cocoa Paste, Whether or Not Defatted" },
      { code: "1804", productId: "Mentega, Lemak & Minyak Kakao", productEn: "Cocoa Butter, Fat and Oil" },
      { code: "1806", productId: "Cokelat & Olahan Makanan Mengandung Kakao", productEn: "Chocolate and Food Preparations Containing Cocoa" },
    ],
    mappingRuleTitleId: "Poligon Petak Kebun & Agregasi Lot Fermentasi",
    mappingRuleTitleEn: "Farm Parcel Polygon & Fermentation Lot Aggregation",
    mappingRequirementId: "Semua kebun asal biji kakao dalam satu batch fermentasi atau pengepul wajib dipetakan tanpa mencampur lot dari zona lindung pasca-31 Des 2020.",
    mappingRequirementEn: "Every farm supplying a fermentation or collector lot must be mapped without mixing beans from post-Dec 2020 forest encroachment zones.",
    legalityFocus: "SHM · SKT · STDB · Asosiasi",
    defaultPlotId: "PLOT-SUL-028",
  },
  {
    id: "rubber",
    nameId: "Karet Alam",
    nameEn: "Natural Rubber",
    derivativesSummaryId: "Lateks Alam, SIR/Crumb Rubber, Lembaran & Ban",
    derivativesSummaryEn: "Natural Latex, SIR/Crumb Rubber, Sheets & Tyres",
    hsCodes: [
      { code: "4001 10", productId: "Lateks Karet Alam (Divulkanisasi/Tidak)", productEn: "Natural Rubber Latex" },
      { code: "4001 22", productId: "Karet Alam Spesifikasi Teknis (SIR / Crumb Rubber)", productEn: "Technically Specified Natural Rubber (TSNR / SIR)" },
      { code: "4011", productId: "Ban Karet Pneumatik Baru (Komponen Otomotif)", productEn: "New Pneumatic Tyres of Rubber" },
    ],
    mappingRuleTitleId: "Poligon Blok Sadap Karet Rakyat",
    mappingRuleTitleEn: "Smallholder Rubber Tapping Block Polygon",
    mappingRequirementId: "Segmentasi kanopi homogen tegakan karet (Hevea brasiliensis) dan pencocokan pasokan pabrik Crumb Rubber (crumb factory traceability).",
    mappingRequirementEn: "Homogeneous Hevea canopy segmentation matched to crumb rubber processing factory intakes.",
    legalityFocus: "SKT · SHM · STDB Karet",
    defaultPlotId: "PLOT-SUM-041",
  },
  {
    id: "wood",
    nameId: "Kayu & Hasil Hutan",
    nameEn: "Wood & Timber",
    derivativesSummaryId: "Kayu Gergajian, Pulp, Kertas, Furnitur & Pelet Kayu",
    derivativesSummaryEn: "Sawn Wood, Pulp, Paper, Furniture & Wood Pellets",
    hsCodes: [
      { code: "4407", productId: "Kayu Digergaji / Dibelah Memanjang", productEn: "Wood Sawn or Chipped Lengthwise" },
      { code: "4412", productId: "Kayu Lapis (Plywood) & Panel Berlapis", productEn: "Plywood, Veneered Panels & Laminated Wood" },
      { code: "4703", productId: "Pulp Kayu Kimia (Soda/Sulfat)", productEn: "Chemical Wood Pulp" },
      { code: "9403 30", productId: "Furnitur Kayu Kantor & Rumah Tangga", productEn: "Wooden Furniture" },
    ],
    mappingRuleTitleId: "Poligon Petak Tebang / Hutan Tanaman & SVLK",
    mappingRuleTitleEn: "Harvesting Compartment Polygon & SVLK Timber Legality",
    mappingRequirementId: "Wajib poligon petak panen/HTI/hutan rakyat, validasi nol degradasi hutan primer pasca-2020, serta penautan sertifikat SVLK / V-Legal.",
    mappingRequirementEn: "Requires harvesting plot or plantation forest polygon, post-2020 zero primary forest degradation check, and SVLK / V-Legal linkage.",
    legalityFocus: "SVLK · V-Legal · PBPH",
    defaultPlotId: "PLOT-KAL-019",
  },
  {
    id: "soy",
    nameId: "Kedelai",
    nameEn: "Soy",
    derivativesSummaryId: "Biji Kedelai, Tepung/Bungkil Kedelai & Minyak Kedelai",
    derivativesSummaryEn: "Soybeans, Soybean Oil-Cake/Meal & Soybean Oil",
    hsCodes: [
      { code: "1201", productId: "Kacang Kedelai (Utuh maupun Dipecah)", productEn: "Soya Beans, Whether or Not Broken" },
      { code: "1507", productId: "Minyak Kedelai dan Fraksinya", productEn: "Soya-Bean Oil and Its Fractions" },
      { code: "2304", productId: "Bungkil & Residu Padat Ekstraksi Minyak Kedelai", productEn: "Oil-Cake and Other Solid Residues of Soya-Bean Oil" },
    ],
    mappingRuleTitleId: "Poligon Hamparan Lahan Tanam Musiman",
    mappingRuleTitleEn: "Seasonal Cropland Parcel Polygon",
    mappingRequirementId: "Pemetaan batas petak sawah/ladang kedelai setiap siklus tanam serta memastikan tidak berasal dari pembukaan hutan baru pasca-31 Des 2020.",
    mappingRequirementEn: "Maps seasonal agricultural parcel perimeters and confirms plots were non-forested prior to 31 December 2020.",
    legalityFocus: "SHM · SKT · Surat Desa",
    defaultPlotId: "PLOT-JATIM-012",
  },
  {
    id: "cattle",
    nameId: "Ternak / Sapi",
    nameEn: "Cattle & Beef",
    derivativesSummaryId: "Sapi Hidup, Daging Sapi Segar/Beku & Kulit Mentah/Samak",
    derivativesSummaryEn: "Live Cattle, Fresh/Frozen Beef & Raw/Tanned Hides",
    hsCodes: [
      { code: "0102 21", productId: "Ternak Sapi Hidup", productEn: "Live Bovine Animals (Cattle)" },
      { code: "0201 / 0202", productId: "Daging Sapi Segar, Dingin atau Beku", productEn: "Meat of Bovine Animals, Fresh, Chilled or Frozen" },
      { code: "4101 / 4104", productId: "Kulit Mentah & Kulit Samak Hewan Ternak", productEn: "Raw Hides, Skins & Tanned Leather of Bovine" },
    ],
    mappingRuleTitleId: "Poligon Padang Penggembalaan & Kandang Asal",
    mappingRuleTitleEn: "Grazing Pasture & Origin Feedlot Polygon",
    mappingRequirementId: "Wajib memetakan poligon seluruh padang penggembalaan (pasture) dan fasilitas pemeliharaan sepanjang riwayat hidup ternak (birth-to-slaughter traceability).",
    mappingRequirementEn: "Requires polygons for every grazing pasture and feedlot facility across the animal's life cycle (birth-to-slaughter).",
    legalityFocus: "SKT Padang Gembala · SKKH",
    defaultPlotId: "PLOT-NTB-005",
  },
];

export const FARM_PLOTS: FarmPlot[] = [
  {
    id: "PLOT-GAYO-014",
    farmerName: "Aman Rasyid Ginting",
    anonymizedId: "ID-AC-4409-ANON",
    cooperative: "Koperasi Baburrayyan Gayo",
    commodityId: "coffee",
    commodity: "Kopi",
    commodityEn: "Coffee",
    region: "Takengon, Aceh Tengah",
    province: "Aceh",
    centerLng: 96.842185,
    centerLat: 4.621432,
    spanDeg: 0.0029,
    areaHa: 4.82,
    legalityDocType: "STDB",
    legalityDocNumber: "525.26/014/STDB-AT/2023",
    riskStatus: "Negligible Risk",
    baselineForest2020Pct: 94.2,
    currentCanopy2026Pct: 94.0,
    volumeTons: 5.4,
    sampleImageKey: "gayo",
    sampleImageUrl: ASSET_IMAGES.orthoGayo,
    initialVertices: [
      { x: 20, y: 19 },
      { x: 80, y: 20 },
      { x: 81, y: 52 },
      { x: 79, y: 81 },
      { x: 20, y: 80 },
    ],
  },
  {
    id: "PLOT-SUL-028",
    farmerName: "Syarifuddin Dg. Talle",
    anonymizedId: "ID-ST-8821-ANON",
    cooperative: "Asosiasi Kakao Banggai Bersatu",
    commodityId: "cocoa",
    commodity: "Kakao",
    commodityEn: "Cocoa",
    region: "Luwuk, Kab. Banggai",
    province: "Sulawesi Tengah",
    centerLng: 122.785412,
    centerLat: -0.942817,
    spanDeg: 0.0032,
    areaHa: 5.64,
    legalityDocType: "SHM",
    legalityDocNumber: "SHM-09412/BG/2019",
    riskStatus: "Negligible Risk",
    baselineForest2020Pct: 91.8,
    currentCanopy2026Pct: 91.6,
    volumeTons: 7.2,
    sampleImageKey: "sulawesi",
    sampleImageUrl: ASSET_IMAGES.droneMapCocoaSulawesi,
    initialVertices: [
      { x: 29, y: 26 },
      { x: 62, y: 15 },
      { x: 74, y: 39 },
      { x: 66, y: 76 },
      { x: 29, y: 80 },
    ],
  },
  {
    id: "PLOT-RIAU-007",
    farmerName: "Hendra Kusuma Wijaya",
    anonymizedId: "ID-RI-3105-ANON",
    cooperative: "KUD Sawit Makmur Pelalawan",
    commodityId: "palm_oil",
    commodity: "Kelapa Sawit",
    commodityEn: "Oil Palm",
    region: "Pangkalan Kerinci, Pelalawan",
    province: "Riau",
    centerLng: 101.862904,
    centerLat: 0.408721,
    spanDeg: 0.0036,
    areaHa: 6.45,
    legalityDocType: "ISPO",
    legalityDocNumber: "ISPO-118/RI/2024",
    riskStatus: "Negligible Risk",
    baselineForest2020Pct: 88.4,
    currentCanopy2026Pct: 88.1,
    volumeTons: 28.5,
    sampleImageKey: "riau",
    sampleImageUrl: ASSET_IMAGES.droneMapPalmRiau,
    initialVertices: [
      { x: 29, y: 21 },
      { x: 84, y: 20 },
      { x: 84, y: 79 },
      { x: 70, y: 83 },
      { x: 18, y: 77 },
    ],
  },
  {
    id: "PLOT-SUM-041",
    farmerName: "Zulkifli Harahap",
    anonymizedId: "ID-SU-5201-ANON",
    cooperative: "Unit Pengolahan Karet Rantauprapat",
    commodityId: "rubber",
    commodity: "Karet Alam",
    commodityEn: "Natural Rubber",
    region: "Labuhanbatu",
    province: "Sumatera Utara",
    centerLng: 99.832104,
    centerLat: 2.094812,
    spanDeg: 0.0031,
    areaHa: 5.15,
    legalityDocType: "STDB",
    legalityDocNumber: "STDB-401/LB/2022",
    riskStatus: "Negligible Risk",
    baselineForest2020Pct: 90.5,
    currentCanopy2026Pct: 90.2,
    volumeTons: 8.6,
    sampleImageKey: "rubber",
    sampleImageUrl: ASSET_IMAGES.droneMapRubberSumatera,
    initialVertices: [
      { x: 15, y: 13 },
      { x: 65, y: 13 },
      { x: 67, y: 87 },
      { x: 15, y: 87 },
    ],
  },
  {
    id: "PLOT-KAL-019",
    farmerName: "Koperasi Rimba Lestari",
    anonymizedId: "ID-KT-7730-ANON",
    cooperative: "Hutan Rakyat Katingan",
    commodityId: "wood",
    commodity: "Kayu & Hasil Hutan",
    commodityEn: "Wood & Timber",
    region: "Kasongan, Katingan",
    province: "Kalimantan Tengah",
    centerLng: 113.428194,
    centerLat: -1.894211,
    spanDeg: 0.0042,
    areaHa: 9.2,
    legalityDocType: "SVLK",
    legalityDocNumber: "SVLK-8812/KT/2024",
    riskStatus: "Negligible Risk",
    baselineForest2020Pct: 96.2,
    currentCanopy2026Pct: 95.8,
    volumeTons: 42.0,
    sampleImageKey: "wood",
    sampleImageUrl: ASSET_IMAGES.satelliteCanopy,
    initialVertices: [
      { x: 19, y: 19 },
      { x: 81, y: 18 },
      { x: 84, y: 79 },
      { x: 21, y: 81 },
    ],
  },
  {
    id: "PLOT-JATIM-012",
    farmerName: "Slamet Riyadi",
    anonymizedId: "ID-JI-1148-ANON",
    cooperative: "Poktan Kedelai Grobogan",
    commodityId: "soy",
    commodity: "Kedelai",
    commodityEn: "Soy",
    region: "Purwodadi, Grobogan",
    province: "Jawa Tengah",
    centerLng: 110.914822,
    centerLat: -7.089412,
    spanDeg: 0.0028,
    areaHa: 4.35,
    legalityDocType: "SHM",
    legalityDocNumber: "SHM-3029/GR/2018",
    riskStatus: "Negligible Risk",
    baselineForest2020Pct: 14.0,
    currentCanopy2026Pct: 14.0,
    volumeTons: 11.2,
    sampleImageKey: "soy",
    sampleImageUrl: ASSET_IMAGES.droneMapSoyJava,
    initialVertices: [
      { x: 26, y: 24 },
      { x: 74, y: 24 },
      { x: 76, y: 78 },
      { x: 24, y: 76 },
    ],
  },
  {
    id: "PLOT-NTB-005",
    farmerName: "Lalu Ahmad Fauzi",
    anonymizedId: "ID-NB-6619-ANON",
    cooperative: "Kelompok Ternak Padang Sumbawa",
    commodityId: "cattle",
    commodity: "Ternak / Sapi",
    commodityEn: "Cattle & Beef",
    region: "Sumbawa Besar",
    province: "Nusa Tenggara Barat",
    centerLng: 117.420913,
    centerLat: -8.492814,
    spanDeg: 0.0045,
    areaHa: 11.4,
    legalityDocType: "SKT",
    legalityDocNumber: "SKT-901/SB/2020",
    riskStatus: "Negligible Risk",
    baselineForest2020Pct: 22.5,
    currentCanopy2026Pct: 22.4,
    volumeTons: 16.0,
    sampleImageKey: "cattle",
    sampleImageUrl: ASSET_IMAGES.droneMapCattleSumbawa,
    initialVertices: [
      { x: 44, y: 11 },
      { x: 82, y: 31 },
      { x: 86, y: 88 },
      { x: 45, y: 90 },
      { x: 7, y: 51 },
    ],
  },
  {
    id: "PLOT-RIAU-092",
    farmerName: "Bambang Sutrisno",
    anonymizedId: "ID-RI-9042-ANON",
    cooperative: "Kelompok Tani Tunas Jaya",
    commodityId: "palm_oil",
    commodity: "Kelapa Sawit",
    commodityEn: "Oil Palm",
    region: "Siak Sri Indrapura",
    province: "Riau",
    centerLng: 102.049183,
    centerLat: 0.781204,
    spanDeg: 0.0038,
    areaHa: 7.9,
    legalityDocType: "SKT",
    legalityDocNumber: "SKT-221/SK/2022",
    riskStatus: "High Risk",
    baselineForest2020Pct: 92.0,
    currentCanopy2026Pct: 31.4,
    volumeTons: 31.0,
    sampleImageKey: "riau",
    sampleImageUrl: ASSET_IMAGES.droneMapPalmRiau,
    initialVertices: [
      { x: 18, y: 20 },
      { x: 78, y: 24 },
      { x: 82, y: 80 },
      { x: 24, y: 76 },
    ],
  },
];

export const EXPORT_LOTS: ExportLot[] = [
  {
    lotCode: "LOT-GAYO-EU-2026-04",
    titleId: "Kopi Arabika Gayo Green Bean — Lot Ekspor Rotterdam",
    titleEn: "Gayo Arabica Green Bean — Rotterdam Export Lot",
    commodityId: "coffee",
    commodity: "Kopi",
    commodityEn: "Coffee",
    originRegion: "Aceh Tengah, Indonesia",
    exporterName: "PT Nusantara Agro Trace Exports",
    destinationPort: "Port of Rotterdam, NL",
    netWeightTons: 5.4,
    plotIds: ["PLOT-GAYO-014"],
    tracesDdsRef: "TRACES-DDS-2026-ID-994182",
    harvestQuarter: "Q4 2026",
    deforestationFreeSince: "2020-12-31",
    certifications: ["EUDR Art. 9 GeoJSON", "STDB Verified", "100% Zero Deforestation"],
  },
  {
    lotCode: "LOT-SUL-EU-2026-11",
    titleId: "Biji Kakao Fermentasi Sulawesi — Lot Ekspor Hamburg",
    titleEn: "Sulawesi Fermented Cocoa Beans — Hamburg Export Lot",
    commodityId: "cocoa",
    commodity: "Kakao",
    commodityEn: "Cocoa",
    originRegion: "Kab. Banggai, Sulawesi Tengah",
    exporterName: "PT Celebes Cacao Compliance",
    destinationPort: "Port of Hamburg, DE",
    netWeightTons: 7.2,
    plotIds: ["PLOT-SUL-028"],
    tracesDdsRef: "TRACES-DDS-2026-ID-873019",
    harvestQuarter: "Q4 2026",
    deforestationFreeSince: "2020-12-31",
    certifications: ["EUDR Art. 9 GeoJSON", "SHM Registered", "Canopy Baseline 2020"],
  },
  {
    lotCode: "LOT-RIAU-EU-2026-08",
    titleId: "Crude Palm Oil (CPO) Berkelanjutan Riau — Lot Antwerpen",
    titleEn: "Riau ISPO Sustainable Crude Palm Oil — Antwerp Lot",
    commodityId: "palm_oil",
    commodity: "Kelapa Sawit",
    commodityEn: "Oil Palm",
    originRegion: "Pelalawan, Riau",
    exporterName: "PT Riau Traceability Refinery",
    destinationPort: "Port of Antwerp-Bruges, BE",
    netWeightTons: 28.5,
    plotIds: ["PLOT-RIAU-007"],
    tracesDdsRef: "TRACES-DDS-2026-ID-665104",
    harvestQuarter: "Q4 2026",
    deforestationFreeSince: "2020-12-31",
    certifications: ["EUDR Art. 9 GeoJSON", "ISPO Certified", "Satellite Screened"],
  },
  {
    lotCode: "LOT-KAL-EU-2026-19",
    titleId: "Kayu Gergajian & Plywood SVLK Katingan — Lot Bremen",
    titleEn: "Katingan SVLK Sawn Wood & Plywood — Bremen Export Lot",
    commodityId: "wood",
    commodity: "Kayu & Hasil Hutan",
    commodityEn: "Wood & Timber",
    originRegion: "Katingan, Kalimantan Tengah",
    exporterName: "PT Borneo Timber Compliance",
    destinationPort: "Port of Bremen, DE",
    netWeightTons: 42.0,
    plotIds: ["PLOT-KAL-019"],
    tracesDdsRef: "TRACES-DDS-2026-ID-551092",
    harvestQuarter: "Q4 2026",
    deforestationFreeSince: "2020-12-31",
    certifications: ["EUDR Art. 9 GeoJSON", "SVLK V-Legal", "Zero Degradation"],
  },
];

export const COPY: Record<
  Language,
  {
    nav: {
      commodities: string;
      roles: string;
      drone: string;
      tech: string;
      cta: string;
    };
    hero: {
      kicker: string;
      headline: string;
      subheadline: string;
      primaryCta: string;
      secondaryCta: string;
      previewLabel: string;
      previewStatus: string;
      previewPlot: string;
      previewArea: string;
      previewCoordsLabel: string;
      flowSteps: [string, string, string];
      metrics: Array<{ value: string; label: string }>;
    };
    commoditySection: {
      eyebrow: string;
      title: string;
      subtitle: string;
      cardCta: string;
    };
    rolesSection: {
      eyebrow: string;
      title: string;
      subtitle: string;
      cards: Array<{
        tab: "farmer" | "trader" | "buyer";
        index: string;
        role: string;
        title: string;
        summary: string;
        highlights: string[];
        cta: string;
        imageUrl: string;
        imageAlt: string;
      }>;
    };
    techSection: {
      eyebrow: string;
      title: string;
      subtitle: string;
      detailCta: string;
      items: Array<{
        id: "drone" | "validator" | "ocr" | "satellite";
        index: string;
        title: string;
        summary: string;
        specTag: string;
      }>;
    };
    timelineSection: {
      eyebrow: string;
      title: string;
      subtitle: string;
      quizCta: string;
      pillars: Array<{
        metric: string;
        title: string;
        desc: string;
      }>;
    };
    footer: {
      ctaEyebrow: string;
      ctaTitle: string;
      ctaSubtitle: string;
      ctaButton: string;
      standardNote: string;
      copyright: string;
    };
  }
> = {
  id: {
    nav: {
      commodities: "Komoditas Wajib EUDR",
      roles: "Solusi 3 Peran",
      drone: "Drone-to-Polygon",
      tech: "Teknologi AI",
      cta: "Coba Simulasi Agritech",
    },
    hero: {
      kicker: "Solusi Agritech Kepatuhan EUDR · Berlaku 30 Desember 2026",
      headline:
        "Digitalisasi Rantai Pasok Agrikultur dari Lahan Petani hingga Pelabuhan Eropa.",
      subheadline:
        "Platform Agritech berbasis AI yang mengubah data capture drone dan legalitas petani menjadi bukti kepatuhan EUDR (GeoJSON & DDS) untuk seluruh komoditas wajib regulasi.",
      primaryCta: "Coba Upload Drone & Buat Poligon",
      secondaryCta: "Cek Komoditas Wajib EUDR",
      previewLabel: "Plot Agrikultur Aktif · Kopi Gayo Aceh",
      previewStatus: "Verified Deforestation-Free & Legal",
      previewPlot: "PLOT-GAYO-014 · 4,82 Ha (Poligon Wajib > 4 Ha)",
      previewArea: "EPSG:4326 / WGS 84 · Presisi 6 Desimal",
      previewCoordsLabel: "Simpul Koordinat Tervalidasi",
      flowSteps: [
        "01. Foto Udara Drone & OCR",
        "02. Poligon WGS 84 & Cek 2020",
        "03. GeoJSON & Paspor EU TRACES",
      ],
      metrics: [
        { value: "7 Komoditas", label: "Sawit, Kopi, Kakao, Karet, Kayu, Kedelai & Ternak" },
        { value: "< 2%", label: "Toleransi galat segmentasi batas lahan drone" },
        { value: "6 Desimal", label: "Presisi koordinat WGS 84 standar EU TRACES" },
        { value: "31 Des 2020", label: "Tanggal batas bebas deforestasi satelit" },
      ],
    },
    commoditySection: {
      eyebrow: "Regulasi EU 2023/1115 · Lampiran I",
      title: "Cakupan Komoditas & Produk Turunan Wajib EUDR",
      subtitle:
        "Sistem otomatis menyesuaikan parameter pemetaan lahan dan audit dokumen berdasarkan jenis komoditas agrikultur yang diperdagangkan.",
      cardCta: "Lihat Syarat & Turunan Produk",
    },
    rolesSection: {
      eyebrow: "Ekosistem Agritech Terintegrasi",
      title: "Satu Alur Kepatuhan untuk Tiga Pilar Pelaku Agrikultur",
      subtitle:
        "Menghubungkan petani dan peternak di hulu dengan trader/koperasi agribisnis hingga importir Uni Eropa tanpa jeda audit.",
      cards: [
        {
          tab: "farmer",
          index: "01",
          role: "Hulu Agrikultur",
          title: "Petani, Pekebun & Peternak",
          summary:
            "Pemetaan batas kebun/lahan otomatis dari tangkapan drone dan pemindaian AI OCR dokumen kepemilikan (SHM, SKT, STDB).",
          highlights: [
            "Filter otomatis berdasarkan 7 komoditas wajib EUDR",
            "Deteksi batas petak drone & simpul poligon interaktif",
            "Ekstraksi OCR SHM, SKT, dan STDB via Gemini AI",
          ],
          cta: "Buka Detail Fitur Petani",
          imageUrl: ASSET_IMAGES.fieldSurveyor,
          imageAlt: "Petugas lapangan agritech memetakan kebun dengan drone dan tablet",
        },
        {
          tab: "trader",
          index: "02",
          role: "Midstream Agribisnis",
          title: "Trader, Koperasi & Eksportir Agribisnis",
          summary:
            "Skrining risiko deforestasi satelit pasca-31 Des 2020, agregasi panen antarpetani tanpa kontaminasi batch, dan ekspor GeoJSON DDS.",
          highlights: [
            "Tabel pemasok petani dengan status Negligible vs High Risk",
            "Pembuat batch ekspor bebas kontaminasi risiko",
            "Generate & unduh file .geojson valid EU TRACES",
          ],
          cta: "Buka Detail Fitur Trader",
          imageUrl: ASSET_IMAGES.exportWarehouse,
          imageAlt: "Gudang ekspor komoditas agrikultur Indonesia dengan inspeksi mutu digital",
        },
        {
          tab: "buyer",
          index: "03",
          role: "Hilir Pasar Eropa",
          title: "Pembeli, Roaster, Pabrik & Importir Uni Eropa",
          summary:
            "Katalog pasokan agrikultur siap ekspor lengkap dengan Digital Product Passport (DPP) untuk kelancaran bea cukai EU.",
          highlights: [
            "Katalog stok komoditas agrikultur terverifikasi",
            "Digital Product Passport dengan QR Code & peta asal",
            "Perlindungan privasi PII data petani Indonesia",
          ],
          cta: "Buka Detail Fitur Pembeli EU",
          imageUrl: ASSET_IMAGES.euImporter,
          imageAlt: "Meja inspeksi importir dan roaster Eropa memverifikasi poligon asal kebun",
        },
      ],
    },
    techSection: {
      eyebrow: "Teknologi Agritech AI",
      title: "Empat Mesin AI Inti Penjamin Kepatuhan EUDR",
      subtitle:
        "Setiap poligon kebun, padang gembala, maupun dokumen legalitas melewati pemeriksaan teknis berlapis sebelum masuk ke EU TRACES.",
      detailCta: "Pelajari Spesifikasi Teknis",
      items: [
        {
          id: "drone",
          index: "01",
          title: "Drone-to-Polygon AI Segmentation",
          summary:
            "Deteksi batas petak kebun & kanopi otomatis dari file .geotiff maupun arsip foto drone lapangan.",
          specTag: "Akurasi < 2% · GeoTIFF & RGB",
        },
        {
          id: "validator",
          index: "02",
          title: "EUDR Geometry & 4-Hectare Validator",
          summary:
            "Validasi sistem WGS 84 / EPSG:4326, presisi 6 desimal, cek anti-overlap, dan aturan poligon penuh untuk lahan > 4 Ha.",
          specTag: "EPSG:4326 · Anti-Overlap",
        },
        {
          id: "ocr",
          index: "03",
          title: "Multimodal Land Legality OCR",
          summary:
            "Ekstraksi otomatis SHM, SKT, STDB, ISPO, RSPO, dan SVLK langsung dari foto HP lapangan menjadi JSON terstruktur.",
          specTag: "Gemini Multimodal · JSON Output",
        },
        {
          id: "satellite",
          index: "04",
          title: "Historical Forest Cover Screening",
          summary:
            "Audit citra satelit pasca-31 Desember 2020 untuk memastikan nol deforestasi pada seluruh petak agrikultur pemasok.",
          specTag: "Baseline 2020 vs 2026",
        },
      ],
    },
    timelineSection: {
      eyebrow: "Mandat Regulasi Uni Eropa 2023/1115",
      title: "Checklist Kepatuhan Agrikultur Menjelang 30 Desember 2026",
      subtitle:
        "Pastikan rantai pasok komoditas agrikultur Anda memenuhi syarat bebas deforestasi, legalitas negara asal, dan geolokasi 6 desimal.",
      quizCta: "Cek Kesiapan Rantai Pasok Anda",
      pillars: [
        {
          metric: "31 Des 2020",
          title: "Nol Deforestasi Pasca-Cutoff",
          desc: "Kebun atau padang gembala tidak berasal dari pembukaan hutan setelah tanggal batas 31 Desember 2020.",
        },
        {
          metric: "Pasal 9 & 10",
          title: "Legalitas Negara Asal",
          desc: "Dilengkapi bukti hak guna lahan sah sesuai hukum Indonesia (STDB, SHM, SKT, ISPO, RSPO, atau SVLK).",
        },
        {
          metric: "6 Desimal",
          title: "Geolokasi GeoJSON Presisi",
          desc: "Koordinat wajib format WGS 84 dengan 6 angka desimal; lahan > 4 Ha wajib poligon tertutup penuh.",
        },
        {
          metric: "30 Des 2026",
          title: "Tenggat Penegakan Penuh",
          desc: "Importir Uni Eropa wajib melampirkan nomor referensi EU TRACES DDS di setiap pengapalan komoditas.",
        },
      ],
    },
    footer: {
      ctaEyebrow: "Mulai Digitalisasi Sebelum 30 Desember 2026",
      ctaTitle: "Siapkan Pilot Pemetaan Drone-to-Polygon & DDS Agrikultur Anda",
      ctaSubtitle:
        "Uji langsung konversi foto udara drone, pemindaian OCR legalitas petani, dan ekspor GeoJSON EU TRACES untuk 7 komoditas wajib EUDR.",
      ctaButton: "Mulai Simulasi Agritech",
      standardNote:
        "Dirancang selaras dengan standar EU Information System (TRACES NT) · GeoJSON RFC 7946 / EPSG:4326.",
      copyright: "AgriTrace EUDR · Platform Digitalisasi Kepatuhan Agrikultur Indonesia.",
    },
  },
  en: {
    nav: {
      commodities: "EUDR Commodities",
      roles: "3-Role Solutions",
      drone: "Drone-to-Polygon",
      tech: "AI Technology",
      cta: "Launch Agritech Simulation",
    },
    hero: {
      kicker: "EUDR Agritech Compliance Solution · Effective 30 December 2026",
      headline:
        "Digitizing Agricultural Supply Chains from Smallholder Farms to European Ports.",
      subheadline:
        "An AI-powered Agritech platform turning drone capture imagery and farmer legality permits into EU Deforestation Regulation (GeoJSON & DDS) compliance across all regulated commodities.",
      primaryCta: "Try Drone Upload & Create Polygon",
      secondaryCta: "Check EUDR Commodities",
      previewLabel: "Active Agricultural Plot · Gayo Coffee",
      previewStatus: "Verified Deforestation-Free & Legal",
      previewPlot: "PLOT-GAYO-014 · 4.82 Ha (Mandatory Polygon > 4 Ha)",
      previewArea: "EPSG:4326 / WGS 84 · 6-Decimal Precision",
      previewCoordsLabel: "Validated Coordinate Vertices",
      flowSteps: [
        "01. Drone Capture & Legal OCR",
        "02. WGS 84 Polygon & 2020 Check",
        "03. GeoJSON & EU TRACES Passport",
      ],
      metrics: [
        { value: "7 Commodities", label: "Palm Oil, Coffee, Cocoa, Rubber, Wood, Soy & Cattle" },
        { value: "< 2%", label: "Drone parcel boundary segmentation error margin" },
        { value: "6 Decimals", label: "WGS 84 coordinate precision for EU TRACES" },
        { value: "31 Dec 2020", label: "Satellite deforestation-free cutoff date" },
      ],
    },
    commoditySection: {
      eyebrow: "EU Regulation 2023/1115 · Annex I",
      title: "Regulated Agricultural Commodities & Derivative Scope",
      subtitle:
        "The platform automatically adapts land-mapping rules and document audits based on the agricultural commodity being traded.",
      cardCta: "View Rules & Derivative Products",
    },
    rolesSection: {
      eyebrow: "Integrated Agritech Ecosystem",
      title: "One Compliance Pipeline Across Three Agricultural Pillars",
      subtitle:
        "Connecting upstream farmers and ranchers with midstream cooperatives and exporters through to EU importers with unbroken audit trails.",
      cards: [
        {
          tab: "farmer",
          index: "01",
          role: "Upstream Agriculture",
          title: "Farmers, Planters & Ranchers",
          summary:
            "Automated farm boundary mapping from drone captures and AI OCR extraction of land ownership permits (SHM, SKT, STDB).",
          highlights: [
            "Filter presets across all 7 regulated EUDR commodities",
            "Drone boundary detection with draggable polygon vertices",
            "Gemini AI OCR parsing for SHM, SKT, and STDB",
          ],
          cta: "Open Farmer Feature Demo",
          imageUrl: ASSET_IMAGES.fieldSurveyor,
          imageAlt: "Agritech field surveyor mapping plantation plot with drone and tablet",
        },
        {
          tab: "trader",
          index: "02",
          role: "Midstream Agribusiness",
          title: "Traders, Cooperatives & Exporters",
          summary:
            "Post-31 Dec 2020 satellite deforestation screening, contamination-free smallholder batch aggregation, and DDS GeoJSON export.",
          highlights: [
            "Supplier farm table with Negligible vs High Risk screening",
            "Contamination-free export batch builder",
            "Generate & download valid EU TRACES .geojson files",
          ],
          cta: "Open Trader Feature Demo",
          imageUrl: ASSET_IMAGES.exportWarehouse,
          imageAlt: "Indonesian agricultural export warehouse with digital quality inspection",
        },
        {
          tab: "buyer",
          index: "03",
          role: "Downstream European Market",
          title: "EU Buyers, Roasters, Mills & Importers",
          summary:
            "Verified export-ready agricultural stock catalog complete with Digital Product Passports (DPP) for EU customs clearance.",
          highlights: [
            "Audit-ready agricultural commodity supply catalog",
            "Digital Product Passport with QR code & origin polygon map",
            "Farmer PII privacy protection for European audits",
          ],
          cta: "Open EU Buyer Feature Demo",
          imageUrl: ASSET_IMAGES.euImporter,
          imageAlt: "European specialty coffee roaster inspecting green bean samples and origin map",
        },
      ],
    },
    techSection: {
      eyebrow: "Agritech AI Architecture",
      title: "Four Core AI Engines Ensuring EUDR Validity",
      subtitle:
        "Every plantation parcel, grazing pasture, and legality record undergoes multi-stage verification before EU TRACES submission.",
      detailCta: "Inspect Technical Specs",
      items: [
        {
          id: "drone",
          index: "01",
          title: "Drone-to-Polygon AI Segmentation",
          summary:
            "Automatic detection of field parcels and crop canopies from .geotiff orthomosaics or drone image archives.",
          specTag: "< 2% Error · GeoTIFF & RGB",
        },
        {
          id: "validator",
          index: "02",
          title: "EUDR Geometry & 4-Hectare Validator",
          summary:
            "WGS 84 / EPSG:4326 checks, 6-decimal enforcement, anti-overlap screening, and full polygon rules for plots > 4 Ha.",
          specTag: "EPSG:4326 · Anti-Overlap",
        },
        {
          id: "ocr",
          index: "03",
          title: "Multimodal Land Legality OCR",
          summary:
            "Automated extraction of SHM, SKT, STDB, ISPO, RSPO, and SVLK permits from field mobile photos into structured JSON.",
          specTag: "Gemini Multimodal · JSON Output",
        },
        {
          id: "satellite",
          index: "04",
          title: "Historical Forest Cover Screening",
          summary:
            "Satellite imagery audit against the 31 December 2020 cutoff to prove zero deforestation across supplier parcels.",
          specTag: "2020 vs 2026 Baseline",
        },
      ],
    },
    timelineSection: {
      eyebrow: "EU Regulation 2023/1115 Mandate",
      title: "Agricultural Compliance Readiness Ahead of 30 December 2026",
      subtitle:
        "Verify that your agricultural supply chain meets deforestation-free cutoffs, Indonesian legality rules, and 6-decimal geolocation standards.",
      quizCta: "Check Your Supply Chain Readiness",
      pillars: [
        {
          metric: "31 Dec 2020",
          title: "Deforestation-Free Cutoff",
          desc: "Farms and pastures must not originate from forest clearing after 31 December 2020.",
        },
        {
          metric: "Art. 9 & 10",
          title: "Country-of-Origin Legality",
          desc: "Requires verified Indonesian land-use permits (STDB, SHM, SKT, ISPO, RSPO, or SVLK).",
        },
        {
          metric: "6 Decimals",
          title: "Precision GeoJSON Geolocation",
          desc: "Coordinates must use WGS 84 with 6 decimals; plots > 4 Ha require closed polygons.",
        },
        {
          metric: "30 Dec 2026",
          title: "Full Enforcement Deadline",
          desc: "EU importers must attach validated EU TRACES DDS reference numbers to every shipment.",
        },
      ],
    },
    footer: {
      ctaEyebrow: "Start Digitizing Before 30 December 2026",
      ctaTitle: "Launch Your Agricultural Drone-to-Polygon & DDS Pilot Today",
      ctaSubtitle:
        "Test live drone polygon capture, farmer permit OCR extraction, and EU TRACES GeoJSON exports across all 7 EUDR commodities.",
      ctaButton: "Start Agritech Simulation",
      standardNote:
        "Engineered to align with EU Information System (TRACES NT) · GeoJSON RFC 7946 / EPSG:4326.",
      copyright: "AgriTrace EUDR · Indonesian Agricultural Compliance Platform.",
    },
  },
};
