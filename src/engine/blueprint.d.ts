import type { Prepared } from './engine.js';
export function prepareBlueprint(raw: unknown): Prepared;
export const TYPE_ALIASES: Record<string, string>;
export function describeForReview(prepared: Prepared): string;
export function extractParts(prepared: Prepared, ids: string[]): { parts: Record<string, unknown>[]; tubes: Record<string, unknown>[] };
