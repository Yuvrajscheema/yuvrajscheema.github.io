import { FC, useCallback, useEffect, useRef, useState } from 'react';
import { ignoreKey } from './MenuChrome';

// The map's flat palette: lime and green ground, yellow, grey rock.
const PALETTE: [number, number, number][] = [
  [0.45, 0.76, 0.14],
  [0.98, 0.77, 0.05],
  [0.62, 0.88, 0.22],
  [0.42, 0.43, 0.4],
];

const ORBIT = '35deg 58deg 105%';

type Status = 'idle' | 'loading' | 'ready' | 'error';

interface ModelViewer extends HTMLElement {
  model?: {
    materials: {
      pbrMetallicRoughness: {
        setBaseColorFactor: (c: [number, number, number, number]) => void;
        setMetallicFactor: (v: number) => void;
        setRoughnessFactor: (v: number) => void;
      };
    }[];
  };
  cameraOrbit: string;
  getCameraOrbit: () => { theta: number; phi: number; radius: number };
  jumpCameraToGoal: () => void;
}

/**
 * The Profile tab's "map": the Untitled Spacecraft robot in 3D, recoloured
 * in the game map's flat lime / yellow / grey. Loads on its own on wide
 * screens (unless the visitor has data saving on); elsewhere on request.
 * Keys: C re-centres, + / - zoom. Wheel zoom is off so the page still scrolls.
 */
const MapStage: FC<{ src: string; alt: string; orientation?: string }> = ({ src, alt, orientation }) => {
  const [status, setStatus] = useState<Status>('idle');
  const viewer = useRef<ModelViewer | null>(null);

  const load = useCallback(async () => {
    setStatus('loading');
    try {
      const { ModelViewerElement } = await import('@google/model-viewer');
      ModelViewerElement.dracoDecoderLocation = '/draco/';
      setStatus('ready');
    } catch {
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (window.matchMedia('(min-width: 900px)').matches && !saveData) load();
  }, [load]);

  // Recolour once the model is in.
  useEffect(() => {
    const el = viewer.current;
    if (status !== 'ready' || !el) return;
    const paint = () =>
      el.model?.materials.forEach((m, i) => {
        const [r, g, b] = PALETTE[i % PALETTE.length];
        m.pbrMetallicRoughness.setBaseColorFactor([r, g, b, 1]);
        m.pbrMetallicRoughness.setMetallicFactor(0);
        m.pbrMetallicRoughness.setRoughnessFactor(1);
      });
    el.addEventListener('load', paint);
    return () => el.removeEventListener('load', paint);
  }, [status]);

  useEffect(() => {
    if (status !== 'ready') return;
    const onKey = (e: KeyboardEvent) => {
      const el = viewer.current;
      if (ignoreKey(e) || !el) return;
      const k = e.key.toLowerCase();
      if (k === 'c') {
        el.cameraOrbit = ORBIT;
      } else if (k === '+' || k === '=' || k === '-') {
        const o = el.getCameraOrbit();
        const radius = o.radius * (k === '-' ? 1.18 : 0.85);
        el.cameraOrbit = `${o.theta}rad ${o.phi}rad ${radius}m`;
      } else return;
      e.preventDefault();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [status]);

  return (
    <div className="map-stage">
      {status === 'ready' ? (
        <>
          <model-viewer
            ref={viewer as never}
            src={src}
            alt={alt}
            camera-controls
            disable-zoom
            camera-orbit={ORBIT}
            orientation={orientation}
            environment-image="neutral"
            tone-mapping="neutral"
            exposure="0.85"
            shadow-intensity="0"
            interaction-prompt="none"
          />
          <ul className="map-hints" aria-label="Map controls">
            <li><b>Drag</b> Rotate</li>
            <li><b>Right-drag</b> Pan camera</li>
            <li><b>[+/-]</b> Zoom</li>
            <li><b>[C]</b> Center</li>
          </ul>
        </>
      ) : (
        <button type="button" className="map-load" onClick={load} disabled={status === 'loading'}>
          {status === 'loading' ? 'Loading map…' : status === 'error' ? 'Map failed to load: retry' : 'Load 3D map (1 MB)'}
        </button>
      )}
    </div>
  );
};

export default MapStage;
