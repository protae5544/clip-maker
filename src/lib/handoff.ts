import type { Clip } from "../../schemas/clip-schema";
import type { RawBlueprint } from "./demos";

export const HANDOFF_KEY = "clip-maker:renderer-handoff:v1";
export const RENDERER_URL = "/renderer/";
export const HANDOFF_READY = "clip-maker:renderer-ready";
export const HANDOFF_LOAD = "clip-maker:renderer-load";

export interface ClipHandoff {
  clip: Clip;
  blueprint: RawBlueprint;
}

export function stashHandoff(pair: ClipHandoff): boolean {
  try {
    sessionStorage.setItem(HANDOFF_KEY, JSON.stringify(pair));
    return true;
  } catch {
    return false;
  }
}

export function readHandoff(): ClipHandoff | null {
  try {
    const raw = sessionStorage.getItem(HANDOFF_KEY);
    if (!raw) return null;
    const got = JSON.parse(raw) as Partial<ClipHandoff>;
    return got && got.clip && got.blueprint ? (got as ClipHandoff) : null;
  } catch {
    return null;
  }
}
