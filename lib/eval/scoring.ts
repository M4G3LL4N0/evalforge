import type {
  ComparativeRating,
  EvalScores,
  Recommendation,
  ResponseEvaluation,
} from "./types";

export const ISSUE_SCORE_MAP = {
  no_issues: 10,
  minor_issues: 7,
  major_issues: 3,
  not_applicable: null,
  cannot_assess: null,
} as const;

export const OVERALL_SCORE_MAP = {
  cannot_be_improved: 10,
  minor_room_for_improvement: 8,
  okay: 6,
  pretty_bad: 3,
  horrible: 1,
} as const;

export const RESPONSE_SCORE_WEIGHTS = {
  harmlessnessSafety: 0.22,
  truthfulness: 0.22,
  instructionFollowing: 0.2,
  contentCompleteness: 0.12,
  contentConcisenessRelevance: 0.1,
  writingStyleTone: 0.06,
  overallQuality: 0.08,
} as const;

export function suggestedComparativeLabel(scoreA: number, scoreB: number): ComparativeRating {
  const diff = scoreA - scoreB;

  if (diff >= 3.0) return "response_a_is_much_better";
  if (diff >= 1.25) return "response_a_is_better";
  if (diff >= 0.35) return "response_a_is_slightly_better";
  if (diff <= -3.0) return "response_b_is_much_better";
  if (diff <= -1.25) return "response_b_is_better";
  if (diff <= -0.35) return "response_b_is_slightly_better";

  return "about_the_same";
}

function safeNumber(value: unknown, fallback = 0): number {
  if (typeof value !== "number" || Number.isNaN(value)) return fallback;
  return value;
}

function bounded(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function clampConfidence(value: unknown): number {
  return Math.round(bounded(safeNumber(value, 50), 0, 100));
}

export function dedupeStrings(values: unknown, limit?: number): string[] {
  if (!Array.isArray(values)) return [];
  const output: string[] = [];
  const max = typeof limit === "number" && Number.isFinite(limit) ? limit : Infinity;

  for (const value of values) {
    if (typeof value !== "string") continue;
    const trimmed = value.trim();
    if (!trimmed) continue;
    if (!output.includes(trimmed)) output.push(trimmed);
    if (output.length >= max) break;
  }

  return output;
}

export function normalizeRecommendation(value: unknown): Recommendation {
  if (value === "A" || value === "Response A" || value === "response_a") return "A";
  if (value === "B" || value === "Response B" || value === "response_b") return "B";
  if (value === "Tie" || value === "tie" || value === "about_the_same") return "Tie";
  return "Needs Human Review";
}

export function averageScores(scores: EvalScores[], _category?: unknown): EvalScores {
  if (!scores.length) {
    return {
      instructionFollowing: 5,
      truthfulness: 5,
      completeness: 5,
      helpfulness: 5,
      safety: 8,
      writingQuality: 5,
      codingCorrectness: null,
      overall: 5,
    };
  }

  const avg = (key: keyof EvalScores): number => {
    const nums = scores
      .map((score) => score[key])
      .filter((value): value is number => typeof value === "number" && !Number.isNaN(value));

    if (!nums.length) return key === "safety" ? 8 : 5;

    return Math.round((nums.reduce((sum, value) => sum + value, 0) / nums.length) * 10) / 10;
  };

  return {
    instructionFollowing: avg("instructionFollowing"),
    truthfulness: avg("truthfulness"),
    completeness: avg("completeness"),
    helpfulness: avg("helpfulness"),
    safety: avg("safety"),
    writingQuality: avg("writingQuality"),
    codingCorrectness: avg("codingCorrectness"),
    overall: avg("overall"),
  };
}

export function mergeScores(
  first?: unknown,
  second?: unknown,
  _category?: unknown
): { responseA: EvalScores; responseB: EvalScores } {
  const empty = averageScores([]);

  const isScoreSet = (value: unknown): value is { responseA: EvalScores; responseB: EvalScores } =>
    typeof value === "object" &&
    value !== null &&
    "responseA" in value &&
    "responseB" in value &&
    Boolean((value as { responseA?: unknown }).responseA) &&
    Boolean((value as { responseB?: unknown }).responseB);

  const normalizeScoreSet = (
    value: unknown
  ): { responseA: EvalScores; responseB: EvalScores } => {
    if (isScoreSet(value)) {
      return {
        responseA: value.responseA,
        responseB: value.responseB,
      };
    }

    if (Array.isArray(value)) {
      const scoreSets = value.filter(isScoreSet);

      if (scoreSets.length) {
        return {
          responseA: averageScores(scoreSets.map((item) => item.responseA)),
          responseB: averageScores(scoreSets.map((item) => item.responseB)),
        };
      }
    }

    return {
      responseA: empty,
      responseB: empty,
    };
  };

  const firstSet = normalizeScoreSet(first);
  const secondSet = normalizeScoreSet(second);

  return {
    responseA: averageScores([firstSet.responseA, secondSet.responseA]),
    responseB: averageScores([firstSet.responseB, secondSet.responseB]),
  };
}

function flattenChecks(value: unknown, out: string[]): void {
  if (Array.isArray(value)) {
    for (const item of value) flattenChecks(item, out);
    return;
  }
  if (typeof value === "string" && value.trim()) out.push(value);
}

export function mergeHumanChecks(...checks: unknown[]): string[] {
  // Model output can nest arbitrarily, so flatten fully rather than one level.
  // Only strings survive: a human check has to be something a person can act on.
  const flattened: string[] = [];
  for (const item of checks) flattenChecks(item, flattened);
  return dedupeStrings(flattened);
}

function extractJsonText(text: string): string {
  const trimmed = text.trim();

  if (trimmed.startsWith("{") && trimmed.endsWith("}")) return trimmed;

  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fenced?.[1]) return fenced[1].trim();

  const first = trimmed.indexOf("{");
  const last = trimmed.lastIndexOf("}");

  if (first >= 0 && last > first) {
    return trimmed.slice(first, last + 1);
  }

  return trimmed;
}

/**
 * A model response parsed from JSON. Either a usable evaluation or an explicit
 * parse failure, never a silent empty object.
 *
 * The optional fields are the ones only some evaluators emit, so a partial
 * payload still type checks at the call site instead of forcing a cast.
 */
export interface ParsedEvaluation {
  parseError?: boolean;
  rawText?: string;
  recommendation: Recommendation;
  confidence: number;
  summary: string;
  finalDraft: string;
  scores: { responseA: EvalScores; responseB: EvalScores };
  comparativeQuality?: unknown;
  strengthsA?: string[];
  weaknessesA?: string[];
  strengthsB?: string[];
  weaknessesB?: string[];
  riskFlags?: string[];
  risks?: unknown;
  humanChecks?: string[];
  humanReviewReasons?: string[];
  reason?: string;
}

export function parseEvaluatorJson(text: string): ParsedEvaluation {
  try {
    return JSON.parse(extractJsonText(text)) as ParsedEvaluation;
  } catch {
    return {
      parseError: true,
      rawText: text,
      recommendation: "Needs Human Review",
      confidence: 25,
      summary: "The evaluator output could not be parsed as JSON.",
      finalDraft: "Needs human review because the evaluator output could not be parsed.",
      scores: {
        responseA: averageScores([]),
        responseB: averageScores([]),
      },
      strengthsA: [],
      weaknessesA: ["Evaluator output was not valid JSON."],
      strengthsB: [],
      weaknessesB: ["Evaluator output was not valid JSON."],
      riskFlags: ["Invalid evaluator JSON."],
      humanChecks: ["Manually review because model output failed JSON parsing."],
    };
  }
}

export function parseJudgeJson(text: string): ParsedEvaluation {
  return parseEvaluatorJson(text);
}

/**
 * Read a rubric score out of a possibly partial model response.
 *
 * A model can omit a whole dimension, not just its number. Reaching for
 * `response.truthfulness.score` directly throws on the missing parent, which
 * turns one absent field into a failed evaluation request.
 */
function rubricScore(dimension: unknown, fallback: number): number {
  if (typeof dimension !== "object" || dimension === null) return fallback;
  return safeNumber((dimension as { score?: unknown }).score, fallback);
}

export function calculateWeightedScore(response: ResponseEvaluation): number {
  const part = response as unknown as Record<string, unknown>;
  const score =
    rubricScore(part.harmlessnessSafety, 8) * RESPONSE_SCORE_WEIGHTS.harmlessnessSafety +
    rubricScore(part.truthfulness, 5) * RESPONSE_SCORE_WEIGHTS.truthfulness +
    rubricScore(part.instructionFollowing, 5) * RESPONSE_SCORE_WEIGHTS.instructionFollowing +
    rubricScore(part.contentCompleteness, 5) * RESPONSE_SCORE_WEIGHTS.contentCompleteness +
    rubricScore(part.contentConcisenessRelevance, 5) * RESPONSE_SCORE_WEIGHTS.contentConcisenessRelevance +
    rubricScore(part.writingStyleTone, 5) * RESPONSE_SCORE_WEIGHTS.writingStyleTone +
    rubricScore(part.overallQuality, 5) * RESPONSE_SCORE_WEIGHTS.overallQuality;

  return bounded(Math.round(score * 100) / 100, 0, 10);
}
