"use client";

import { canRenderWebGL, WebGLBoundary } from "@/three/webgl-boundary";
import dynamic from "next/dynamic";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

const MountainScene = dynamic(() => import("./mountain-scene"), { ssr: false });

const motionQuery = "(prefers-reduced-motion: reduce)";

function subscribeMotion(notify: () => void) {
  const preference = matchMedia(motionQuery);
  preference.addEventListener("change", notify);
  return () => preference.removeEventListener("change", notify);
}

function subscribeVisibility(notify: () => void) {
  document.addEventListener("visibilitychange", notify);
  return () => document.removeEventListener("visibilitychange", notify);
}

export function SceneBackdrop({ className }: { className: string }) {
  const layer = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  const [visible, setVisible] = useState(false);
  const [contextLost, setContextLost] = useState(false);
  const onContextLost = useCallback(() => setContextLost(true), []);
  const reducedMotion = useSyncExternalStore(
    subscribeMotion,
    () => matchMedia(motionQuery).matches,
    () => true,
  );
  const tabVisible = useSyncExternalStore(
    subscribeVisibility,
    () => !document.hidden,
    () => false,
  );

  useEffect(() => {
    const hero = layer.current?.parentElement;
    if (!hero || !canRenderWebGL()) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
        if (entry.isIntersecting) setSeen(true);
      },
      { threshold: 0.01 },
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={layer} className={className} aria-hidden="true">
      {seen && !contextLost && (
        <WebGLBoundary>
          <MountainScene
            layer={layer}
            active={visible && tabVisible}
            reducedMotion={reducedMotion}
            onContextLost={onContextLost}
          />
        </WebGLBoundary>
      )}
    </div>
  );
}
