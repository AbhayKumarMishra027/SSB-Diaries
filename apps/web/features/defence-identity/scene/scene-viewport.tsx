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
import { views } from "../views";
import type { ServiceView } from "../views";

const loadScene = () => import("./training-scene");
const TrainingScene = dynamic(loadScene, { ssr: false });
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

export function SceneViewport({
  className,
  service,
}: {
  className: string;
  service: ServiceView;
}) {
  const stage = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [entered, setEntered] = useState(false);
  const [failed, setFailed] = useState(false);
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
  const onLost = useCallback(() => setFailed(true), []);

  useEffect(() => {
    const element = stage.current;
    if (!element || !canRenderWebGL()) return;

    const preload = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        void loadScene().catch(onLost);
        preload.disconnect();
      },
      { rootMargin: "120px" },
    );
    const visibility = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
        if (entry.isIntersecting) setEntered(true);
      },
      { threshold: 0.01 },
    );
    preload.observe(element);
    visibility.observe(element);
    return () => {
      preload.disconnect();
      visibility.disconnect();
    };
  }, [onLost]);

  return (
    <div
      className={className}
      data-defence-scene
      aria-hidden="true"
      ref={stage}
    >
      <div data-poster>
        <Image
          fill
          sizes="100vw"
          src={views[service].poster}
          alt=""
          unoptimized
          fetchPriority={service === "army" ? "high" : "auto"}
        />
      </div>
      {entered && !failed && (
        <WebGLBoundary>
          <TrainingScene
            stage={stage}
            service={service}
            active={visible && tabVisible}
            reduced={reduced}
            onLost={onLost}
          />
        </WebGLBoundary>
      )}
    </div>
  );
}
