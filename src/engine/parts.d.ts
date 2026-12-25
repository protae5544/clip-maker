export function svgToParts(text: string, depth: number, material: string): Record<string, unknown>[];
export const MATERIALS: Record<string, { color: string; metalness?: number; roughness?: number; opacity?: number; emissive?: number; clearcoat?: number; env?: number }>;
export function materialName(name: unknown, fallback: string): string;
export const PART_DEFAULTS: Record<string, Record<string, unknown>>;
