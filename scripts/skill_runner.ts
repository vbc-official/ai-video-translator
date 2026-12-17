import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
  "slug": "ai-video-translator",
  "title": "AI Video Translator - Localize video scripts with syllable-matched dubbing timing, cultural adaptation, and lip-sync fit | Dịch thuật và bản địa hóa kịch bản video khớp thời lượng lồng tiếng và ngữ cảnh văn hóa",
  "description": "Localize video scripts with syllable-matched dubbing timing, cultural adaptation, and lip-sync fit. Dịch thuật và bản địa hóa kịch bản video khớp thời lượng lồng tiếng và ngữ cảnh văn hóa. Target: Creators, Localization Teams / Nhà sáng tạo, Đội bản địa hóa.",
  "prompts": [
    "Translating YouTube videos, courses, ads, or product explainers for AI dubbing (HeyGen Video Translate, ElevenLabs Dubbing, Rask AI)",
    "Adapting scripts where literal translation runs 20-40% longer than the original audio slot",
    "Localizing humor, idioms, units, and cultural references between English and Vietnamese audiences"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
