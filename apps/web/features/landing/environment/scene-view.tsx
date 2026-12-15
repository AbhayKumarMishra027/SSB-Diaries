"use client";

import { canRenderWebGL, WebGLBoundary } from "@/three/webgl-boundary";
import dynamic from "next/dynamic";
import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

const loadScene = () => import("./cinematic-scene");
const CinematicScene = dynamic(loadScene, { ssr: false });
const reducedQuery = "(prefers-reduced-motion: reduce)";

function subscribeMotion(notify: () => void) {
  const preference = matchMedia(reducedQuery);
  preference.addEventListener("change", notify);
  return () => preference.removeEventListener("change", notify);
}

function subscribeVisibility(notify: () => void) {
  document.addEventListener("visibilitychange", notify);
  return () => document.removeEventListener("visibilitychange", notify);
}

export function SceneView({ className }: { className: string }) {
  const stage = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  const [visible, setVisible] = useState(false);
  const [lost, setLost] = useState(false);
  const onContextLost = useCallback(() => setLost(true), []);
  const reduced = useSyncExternalStore(
    subscribeMotion,
    () => matchMedia(reducedQuery).matches,
    () => true,
  );
  const tabVisible = useSyncExternalStore(
    subscribeVisibility,
    () => !document.hidden,
    () => false,
  );

  useEffect(() => {
    const view = stage.current;
    if (!view || !canRenderWebGL()) return;

    const onApproach = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          void loadScene().catch(onContextLost);
          onApproach.disconnect();
        }
      },
      { rootMargin: "160px" },
    );
    const onScreen = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
        if (entry.isIntersecting) setSeen(true);
      },
      { threshold: 0.01 },
    );
    onApproach.observe(view);
    onScreen.observe(view);
    return () => {
      onApproach.disconnect();
      onScreen.disconnect();
    };
  }, [onContextLost]);

  return (
    <div
      ref={stage}
      className={className}
      aria-hidden="true"
      data-cinematic-view
    >
      <div data-scene-poster>
        <Image
          fill
          sizes="(max-width: 54rem) 100vw, 57vw"
          src="/images/landing/first-light.webp"
          alt=""
          preload
          unoptimized
        />
      </div>
      {seen && !lost && (
        <WebGLBoundary>
          <CinematicScene
            stage={stage}
            active={visible && tabVisible}
            reduced={reduced}
            onContextLost={onContextLost}
          />
        </WebGLBoundary>
      )}
    </div>
  );
}
