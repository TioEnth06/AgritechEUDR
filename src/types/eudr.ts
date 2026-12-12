export type Language = "id" | "en";

export type RoleTab = "farmer" | "trader" | "buyer";

export type TechFeatureId = "drone" | "validator" | "ocr" | "satellite";

export type CommodityId =
  | "palm_oil"
  | "coffee"
  | "cocoa"
  | "rubber"
  | "wood"
  | "soy"
  | "cattle";

export type RiskStatus = "Negligible Risk" | "High Risk";

export interface NormalizedVertex {
  x: number;
  y: number;
}

export interface CommoditySpec {
  id: CommodityId;
  nameId: string;
  nameEn: string;
  derivativesSummaryId: string;
  derivativesSummaryEn: string;
  hsCodes: Array<{ code: string; productId: string; productEn: string }>;
  mappingRuleTitleId: string;
  mappingRuleTitleEn: string;
  mappingRequirementId: string;
  mappingRequirementEn: string;
  legalityFocus: string;
  defaultPlotId: string;
}

export interface FarmPlot {
  id: string;
  farmerName: string;
  anonymizedId: string;
  cooperative: string;
  commodityId: CommodityId;
  commodity: string;
  commodityEn: string;
  region: string;
  province: string;
  centerLng: number;
  centerLat: number;
  spanDeg: number;
  areaHa: number;
  legalityDocType: "SHM" | "SKT" | "STDB" | "ISPO" | "RSPO" | "SVLK";
  legalityDocNumber: string;
  riskStatus: RiskStatus;
  baselineForest2020Pct: number;
  currentCanopy2026Pct: number;
  volumeTons: number;
  sampleImageKey: "gayo" | "sulawesi" | "riau" | "rubber" | "wood" | "soy" | "cattle";
  sampleImageUrl: string;
  initialVertices: NormalizedVertex[];
}

export interface DroneAnalysisResult {
  canopyType: string;
  boundaryConfidencePct: number;
  detectedBoundariesSummary: string;
  deforestationRiskAssessment: string;
  eudrComplianceNotes: string[];
  normalizedPolygon: NormalizedVertex[];
}

export interface OcrExtractionResult {
  documentType: string;
  documentNumber: string;
  ownerName: string;
  villageOrDistrict: string;
  commodity: string;
  statedAreaHa: number;
  issueDate: string;
  coordinateReference: string;
  eudrLegalityStatus: string;
  confidencePct: number;
  verificationNotes: string;
}

export interface ExportLot {
  lotCode: string;
  titleId: string;
  titleEn: string;
  commodityId: CommodityId;
  commodity: string;
  commodityEn: string;
  originRegion: string;
  exporterName: string;
  destinationPort: string;
  netWeightTons: number;
  plotIds: string[];
  tracesDdsRef: string;
  harvestQuarter: string;
  deforestationFreeSince: string;
  certifications: string[];
}
