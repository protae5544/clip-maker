/**
 * JSON Video Production Schema
 * Schema สำหรับการผลิตวิดีโอจาก blueprint 3D
 * ครอบคลุม project, design, data, scenes, และ QA
 */

export interface VideoProductionSchema {
  schemaVersion: string;
  project: Project;
  design: Design;
  data: Data;
  scenes: Scene[];
  qa?: QA;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  sourceFile: string;
  videoType: string;
  purpose: string;
  audience: string[];
  language: string;
  durationSeconds: number;
  tone: string;
  platforms: string[];
  aspectRatios: AspectRatio[];
  master: MasterOutput;
  audio: AudioConfig;
  branding: Branding;
  captions: CaptionConfig;
}

export interface AspectRatio {
  id: string;
  value: string;
  width: number;
  height: number;
  safeArea: SafeArea;
}

export interface SafeArea {
  top: number;
  bottom: number;
  left: number;
  right: number;
}

export interface MasterOutput {
  width: number;
  height: number;
  frameRate: number;
  colorSpace: string;
  bitDepth: number;
}

export interface AudioConfig {
  voiceover: boolean;
  music: boolean;
  sfx: boolean;
  loudnessTarget: string;
  sampleRate: number;
}

export interface Branding {
  intro: boolean;
  outro: boolean;
  logo: string;
  channelName: string;
  watermark: boolean;
}

export interface CaptionConfig {
  burnedIn: boolean;
  sidecar: boolean;
  formats: string[];
  style: string;
}

export interface Design {
  visualStyle: VisualStyle;
  typography: Typography;
  motion: Motion;
  sound: Sound;
  overlays: Overlay[];
}

export interface VisualStyle {
  primaryViewMode: string;
  fallbackViewMode: string;
  blueprintMode: string;
  paperStyle: string | null;
  background: string;
  accent: string;
  pressureLow: string;
  pressureHigh: string;
  warning: string;
  cutFace: string;
  textPrimary: string;
  textSecondary: string;
}

export interface Typography {
  titleFont: string;
  bodyFont: string;
  fallback: string;
  titleSize: number;
  subtitleSize: number;
  bodySize: number;
  captionSize: number;
  minContrast: string;
}

export interface Motion {
  defaultEasing: string;
  transitionDuration: number;
  cameraMoveDuration: number;
  labelRevealDuration: number;
  flowParticleFade: number;
  reduceMotion: boolean;
}

export interface Sound {
  musicStyle: string;
  musicVolume: number;
  voiceVolume: number;
  sfxVolume: number;
  sfx: string[];
}

export interface Overlay {
  id: string;
  type: string;
  position?: string;
  visible: string[];
}

export interface Data {
  models: Models;
  parts: Part[];
  flows: Flow[];
  cameraPresets: Record<string, CameraPreset>;
}

export interface Models {
  defaultCamera: CameraPreset;
  motorSpeed: number;
  impellerBlades: number;
  creaseAngle: number;
  pumpRadius: number;
  motorRadius: number;
  motorLength: number;
  couplingRadius: number;
  couplingHeight: number;
  dischargePath: DischargePath;
}

export interface CameraPreset {
  position: [number, number, number];
  target: [number, number, number];
  fov: number;
}

export interface DischargePath {
  from: [number, number, number];
  to: [number, number, number];
}

export interface Part {
  id: string;
  name: string;
  material: string;
  function: string;
}

export interface Flow {
  id: string;
  label: string;
  color?: string;
  colorGradient?: string[];
  speed: number;
  pressureLevel: string;
}

export interface Scene {
  id: string;
  title: string;
  time: TimeRange;
  objective: string;
  narration: string;
  onScreenText: OnScreenText;
  visual: Visual;
  audio: SceneAudio;
  captions: Caption[];
  export: Export;
  notes?: string;
}

export interface TimeRange {
  start: number;
  end: number;
}

export interface OnScreenText {
  headline: string;
  subheadline: string;
  body: string[];
}

export interface Visual {
  viewMode: string;
  paperStyle: string | null;
  camera: CameraMovement;
  sceneState: SceneState;
}

export interface CameraMovement {
  preset: string;
  movement: string;
  duration: number;
}

export interface SceneState {
  explode: number;
  cutaway: number;
  motorSpeed: number;
  flow: boolean;
  activeFlows: string[];
  highlightParts: string[];
  labels: string[];
  legend: boolean;
  pressureScale: boolean;
}

export interface SceneAudio {
  voiceover: string;
  music: MusicFade;
  sfx: string[];
}

export interface MusicFade {
  fade: string;
  volume: number;
}

export interface Caption {
  start: number;
  end: number;
  text: string;
}

export interface Export {
  render: boolean;
  priority: string;
}

export interface QA {
  checklist: QACheckItem[];
  notes?: string;
}

export interface QACheckItem {
  item: string;
  status: "pass" | "fail" | "pending";
  notes?: string;
}
