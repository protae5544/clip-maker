// Renderer entry point - standalone page with Three.js engine
import * as THREE from 'three';
import { createEngine, type ViewState } from './engine/engine.js';
import { prepareBlueprint } from './engine/blueprint.js';

const host = document.getElementById('engine-host') as HTMLDivElement;

if (!host) {
  console.error('Missing engine-host element');
} else {
  try {
    const view: ViewState = {
      mode: 'line',
      paper: 'ink',
      weight: 1,
      hatch: true,
      spot: true,
      xray: false,
      labels: true,
      parallel: false,
      speed: 1,
      playing: false,
      author: ''
    };

    const engine = createEngine(host, view);

    // Expose engine globally for the renderer script to use
    (window as any).clipEngine = {
      engine,
      loadBlueprint: (spec: any) => {
        try {
          const prepared = prepareBlueprint(spec);
          engine.load(spec, { author: 'renderer', keepView: false, refit: true, keepTime: false });
          return prepared;
        } catch (err) {
          console.error('Failed to load blueprint:', err);
          throw err;
        }
      },
      capture: () => {
        return engine.capture({ size: 1920, aspect: 16/9, mode: 'line' });
      }
    };

    console.log('Clip engine initialized');
  } catch (err) {
    console.error('Failed to initialize engine:', err);
  }
}
