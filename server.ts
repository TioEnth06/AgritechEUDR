import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { GoogleGenAI, Type, type GenerateContentResponse } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: "15mb" }));

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    throw new Error("GEMINI_API_KEY is not configured in the server environment.");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

function loadAssetBase64(relativeAssetPath: string): { data: string; mimeType: string } {
  const candidates = [
    path.resolve(__dirname, relativeAssetPath.replace(/^\//, "")),
    path.resolve(__dirname, "dist", relativeAssetPath.replace(/^\//, "")),
  ];
  for (const filePath of candidates) {
    if (fs.existsSync(filePath)) {
      const buffer = fs.readFileSync(filePath);
      return {
        data: buffer.toString("base64"),
        mimeType: filePath.endsWith(".png") ? "image/png" : "image/jpeg",
      };
    }
  }
  throw new Error(`Sample asset not found on disk: ${relativeAssetPath}`);
}

const SAMPLE_DRONE_IMAGES: Record<string, string> = {
  gayo: "src/assets/images/drone_orthomosaic_gayo_1797058443547.jpg",
  sulawesi: "src/assets/images/drone_map_cocoa_sulawesi_1797060379727.jpg",
  riau: "src/assets/images/drone_map_palm_riau_1797060378584.jpg",
  rubber: "src/assets/images/drone_map_rubber_sumatera_1797060378991.jpg",
  wood: "src/assets/images/satellite_canopy_baseline_1797058444596.jpg",
  soy: "src/assets/images/drone_map_soy_java_1797060378019.jpg",
  cattle: "src/assets/images/drone_map_cattle_sumbawa_1797060379929.jpg",
};

const SAMPLE_DOC_IMAGE = "src/assets/images/legal_doc_stdb_sample_1797058443976.jpg";

app.post("/api/analyze-drone", async (req, res) => {
  try {
    const { imageBase64, mimeType, sampleId, commodity, region, lang } = req.body ?? {};
    const targetLang = lang === "en" ? "English" : "Indonesian";

    let resolvedBase64 = typeof imageBase64 === "string" ? imageBase64 : "";
    let resolvedMime = typeof mimeType === "string" ? mimeType : "image/jpeg";

    if (!resolvedBase64) {
      const assetRel = SAMPLE_DRONE_IMAGES[sampleId as string] || SAMPLE_DRONE_IMAGES.gayo;
      const loaded = loadAssetBase64(assetRel);
      resolvedBase64 = loaded.data;
      resolvedMime = loaded.mimeType;
    } else if (resolvedBase64.includes(",")) {
      resolvedBase64 = resolvedBase64.split(",")[1];
    }

    const ai = getGeminiClient();

    const prompt = `You are a senior geospatial AI analyst for EU Deforestation Regulation (EUDR) compliance in Indonesia.
Analyze this aerial drone or satellite plantation image for commodity "${commodity || "Coffee / Cacao / Palm"}" in region "${region || "Indonesia"}".
Identify the main cultivated plot boundary surrounded by drainage trenches, access paths, hedgerows, or tree canopy edges.
Return normalized polygon vertices in percentage coordinates (x and y from 12 to 88) tracing the main agricultural plot clockwise with 5 to 6 vertices.
Also summarize the detected boundaries, canopy characteristics, and EUDR spatial compliance notes in ${targetLang}.`;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: "gemini-4-hydrogen",
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: resolvedMime,
              data: resolvedBase64,
            },
          },
          { text: prompt },
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            canopyType: { type: Type.STRING },
            boundaryConfidencePct: { type: Type.NUMBER },
            detectedBoundariesSummary: { type: Type.STRING },
            deforestationRiskAssessment: { type: Type.STRING },
            eudrComplianceNotes: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            normalizedPolygon: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  x: { type: Type.NUMBER },
                  y: { type: Type.NUMBER },
                },
                required: ["x", "y"],
              },
            },
          },
          required: [
            "canopyType",
            "boundaryConfidencePct",
            "detectedBoundariesSummary",
            "deforestationRiskAssessment",
            "eudrComplianceNotes",
            "normalizedPolygon",
          ],
        },
      },
    });

    const parsed = JSON.parse((response.text ?? "{}").trim());
    res.json({ ok: true, analysis: parsed });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to analyze drone imagery.";
    console.error("Error in /api/analyze-drone:", message);
    res.status(500).json({ ok: false, error: message });
  }
});

app.post("/api/ocr-document", async (req, res) => {
  try {
    const { imageBase64, mimeType, useSample, lang } = req.body ?? {};
    const targetLang = lang === "en" ? "English" : "Indonesian";

    let resolvedBase64 = typeof imageBase64 === "string" ? imageBase64 : "";
    let resolvedMime = typeof mimeType === "string" ? mimeType : "image/jpeg";

    if (!resolvedBase64 || useSample) {
      const loaded = loadAssetBase64(SAMPLE_DOC_IMAGE);
      resolvedBase64 = loaded.data;
      resolvedMime = loaded.mimeType;
    } else if (resolvedBase64.includes(",")) {
      resolvedBase64 = resolvedBase64.split(",")[1];
    }

    const ai = getGeminiClient();

    const prompt = `You are a multimodal document extraction engine for Indonesian land legality certificates (SHM, SKT, STDB, ISPO, SVLK) under EUDR Article 9 & 10 country-of-production legality verification.
Read every field visible in this document photo carefully and extract structured JSON.
Provide verificationNotes in ${targetLang} explaining whether the document satisfies EUDR legality proof requirements (ownership, parcel area, issuing authority, and location).`;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: "gemini-4-hydrogen",
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: resolvedMime,
              data: resolvedBase64,
            },
          },
          { text: prompt },
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            documentType: { type: Type.STRING },
            documentNumber: { type: Type.STRING },
            ownerName: { type: Type.STRING },
            villageOrDistrict: { type: Type.STRING },
            commodity: { type: Type.STRING },
            statedAreaHa: { type: Type.NUMBER },
            issueDate: { type: Type.STRING },
            coordinateReference: { type: Type.STRING },
            eudrLegalityStatus: { type: Type.STRING },
            confidencePct: { type: Type.NUMBER },
            verificationNotes: { type: Type.STRING },
          },
          required: [
            "documentType",
            "documentNumber",
            "ownerName",
            "villageOrDistrict",
            "commodity",
            "statedAreaHa",
            "issueDate",
            "coordinateReference",
            "eudrLegalityStatus",
            "confidencePct",
            "verificationNotes",
          ],
        },
      },
    });

    const parsed = JSON.parse((response.text ?? "{}").trim());
    res.json({ ok: true, ocr: parsed });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to extract document via Gemini OCR.";
    console.error("Error in /api/ocr-document:", message);
    res.status(500).json({ ok: false, error: message });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`EUDR Trace AI server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
