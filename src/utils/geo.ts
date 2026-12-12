import type { FarmPlot, NormalizedVertex } from "../types/eudr";

export function round6(value: number): number {
  return Number(value.toFixed(6));
}

export function formatCoord6(value: number): string {
  return value.toFixed(6);
}

/**
 * Maps normalized canvas coordinates (0..100%) to a closed WGS 84 (EPSG:4326) GeoJSON ring [lng, lat].
 */
export function normalizedVerticesToWgs84(
  vertices: NormalizedVertex[],
  centerLng: number,
  centerLat: number,
  spanDeg: number
): [number, number][] {
  if (vertices.length < 3) return [];
  const ring: [number, number][] = vertices.map((v) => {
    const dx = (v.x - 50) / 100;
    const dy = (50 - v.y) / 100;
    const lng = round6(centerLng + dx * spanDeg);
    const lat = round6(centerLat + dy * spanDeg);
    return [lng, lat];
  });
  const first = ring[0];
  const last = ring[ring.length - 1];
  if (first[0] !== last[0] || first[1] !== last[1]) {
    ring.push([first[0], first[1]]);
  }
  return ring;
}

/**
 * Calculates polygon area in Hectares (Ha) from a WGS 84 ring using latitude-scaled geodesic Shoelace formula.
 */
export function calculatePolygonAreaHa(ring: [number, number][]): number {
  if (ring.length < 4) return 0;
  const meanLatRad =
    (ring.reduce((acc, p) => acc + p[1], 0) / ring.length) * (Math.PI / 180);
  const metersPerDegLat = 111132.92;
  const metersPerDegLng = 111412.84 * Math.cos(meanLatRad);

  let areaM2 = 0;
  for (let i = 0; i < ring.length - 1; i++) {
    const [lng1, lat1] = ring[i];
    const [lng2, lat2] = ring[i + 1];
    const x1 = lng1 * metersPerDegLng;
    const y1 = lat1 * metersPerDegLat;
    const x2 = lng2 * metersPerDegLng;
    const y2 = lat2 * metersPerDegLat;
    areaM2 += x1 * y2 - x2 * y1;
  }
  return Math.abs(areaM2) / 2 / 10000;
}

function segmentsIntersect(
  a1: [number, number],
  a2: [number, number],
  b1: [number, number],
  b2: [number, number]
): boolean {
  const ccw = (p1: [number, number], p2: [number, number], p3: [number, number]) =>
    (p3[1] - p1[1]) * (p2[0] - p1[0]) > (p2[1] - p1[1]) * (p3[0] - p1[0]);
  return (
    ccw(a1, b1, b2) !== ccw(a2, b1, b2) && ccw(a1, a2, b1) !== ccw(a1, a2, b2)
  );
}

export interface GeometryValidationReport {
  isWgs84: boolean;
  hasSixDecimals: boolean;
  isClosedRing: boolean;
  noSelfIntersection: boolean;
  exceedsFourHectares: boolean;
  areaHa: number;
  vertexCount: number;
  allPassed: boolean;
}

export function validateEudrGeometry(
  ring: [number, number][],
  areaHaOverride?: number
): GeometryValidationReport {
  const areaHa =
    typeof areaHaOverride === "number"
      ? areaHaOverride
      : calculatePolygonAreaHa(ring);

  const isWgs84 =
    ring.length >= 4 &&
    ring.every(
      ([lng, lat]) => lng >= -180 && lng <= 180 && lat >= -90 && lat <= 90
    );

  const hasSixDecimals =
    ring.length >= 4 &&
    ring.every(([lng, lat]) => {
      const lngStr = formatCoord6(lng);
      const latStr = formatCoord6(lat);
      return (
        Math.abs(Number(lngStr) - lng) < 1e-9 &&
        Math.abs(Number(latStr) - lat) < 1e-9
      );
    });

  const isClosedRing =
    ring.length >= 4 &&
    ring[0][0] === ring[ring.length - 1][0] &&
    ring[0][1] === ring[ring.length - 1][1];

  let noSelfIntersection = true;
  const edgeCount = ring.length - 1;
  for (let i = 0; i < edgeCount; i++) {
    for (let j = i + 2; j < edgeCount; j++) {
      if (i === 0 && j === edgeCount - 1) continue;
      if (segmentsIntersect(ring[i], ring[i + 1], ring[j], ring[j + 1])) {
        noSelfIntersection = false;
        break;
      }
    }
    if (!noSelfIntersection) break;
  }

  const exceedsFourHectares = areaHa > 4.0;

  return {
    isWgs84,
    hasSixDecimals,
    isClosedRing,
    noSelfIntersection,
    exceedsFourHectares,
    areaHa,
    vertexCount: Math.max(0, ring.length - 1),
    allPassed:
      isWgs84 &&
      hasSixDecimals &&
      isClosedRing &&
      noSelfIntersection &&
      exceedsFourHectares,
  };
}

export function buildGeoJsonFeatureCollection(
  items: Array<{
    plot: FarmPlot;
    ring?: [number, number][];
    areaHa?: number;
  }>,
  anonymizeFarmer = false
) {
  return {
    type: "FeatureCollection",
    name: "EUDR_TRACES_DDS_EXPORT",
    crs: {
      type: "name",
      properties: {
        name: "urn:ogc:def:crs:EPSG::4326",
      },
    },
    features: items.map(({ plot, ring, areaHa }) => {
      const coordinates =
        ring && ring.length >= 4
          ? ring
          : normalizedVerticesToWgs84(
              plot.initialVertices,
              plot.centerLng,
              plot.centerLat,
              plot.spanDeg
            );
      const computedArea =
        typeof areaHa === "number" ? Number(areaHa.toFixed(2)) : plot.areaHa;

      return {
        type: "Feature",
        properties: {
          plot_id: plot.id,
          producer_ref: anonymizeFarmer ? plot.anonymizedId : plot.farmerName,
          cooperative: plot.cooperative,
          commodity_id: plot.commodityId,
          commodity: plot.commodity,
          country_iso: "ID",
          region: `${plot.region}, ${plot.province}`,
          area_ha: computedArea,
          geometry_rule: computedArea > 4 ? "POLYGON_REQUIRED_GT_4HA" : "POLYGON_PROVIDED",
          legality_doc_type: plot.legalityDocType,
          legality_doc_number: plot.legalityDocNumber,
          deforestation_cutoff: "2020-12-31",
          risk_classification: plot.riskStatus,
          eudr_traces_ready: plot.riskStatus === "Negligible Risk",
        },
        geometry: {
          type: "Polygon",
          coordinates: [coordinates],
        },
      };
    }),
  };
}

export function downloadGeoJsonFile(filename: string, payload: unknown): void {
  const jsonString = JSON.stringify(payload, null, 2);
  const blob = new Blob([jsonString], { type: "application/geo+json;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename.endsWith(".geojson") ? filename : `${filename}.geojson`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
