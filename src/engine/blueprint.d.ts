import type { Prepared } from './engine.js';
export function prepareBlueprint(raw: unknown): Prepared;
export function describeForReview(prepared: Prepared): string;
export function extractParts(prepared: Prepared, ids: string[]): { parts: Record<string, unknown>[]; tubes: Record<string, unknown>[] };
