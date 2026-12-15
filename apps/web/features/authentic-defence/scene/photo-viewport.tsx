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
import type { SyntheticEvent } from "react";
import { DefencePhoto } from "../photography";
import { services } from "../services";
import type { Service } from "../services";

const loadScene = () => import("./photo-stage");
const PhotoStage = dynamic(loadScene, { ssr: false });
const reducedQuery = "(prefers-reduced-motion: reduce)";

function watchMotion(notify: () => void) {
  const media = matchMedia(reducedQuery);
  media.addEventListener("change", notify);
  return () => media.removeEventListener("change", notify);
}

function watchVisibility(notify: () => void) {
  document.addEventListener("visibilitychange", notify);
  return () => document.removeEventListener("visibilitychange", notify);
}

export interface LoadedPhoto {
  image: HTMLImageElement;
  service: Service;
}

export function PhotoViewport({
  service,
  className,
}: {
  service: Service;
  className: string;
}) {
  const stage = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState<LoadedPhoto | null>(null);
  const [visible, setVisible] = useState(false);
  const [hasEntered, setHasEntered] = useState(false);
  const [failed, setFailed] = useState(false);
  const reduced = useSyncExternalStore(
    watchMotion,
    () => matchMedia(reducedQuery).matches,
    () => true,
  );
  const tabVisible = useSyncExternalStore(
    watchVisibility,
    () => !document.hidden,
    () => false,
  );
  const view = services[service];
  const onContextLost = useCallback(() => setFailed(true), []);

  useEffect(() => {
    const element = stage.current;
    if (!element || reduced || failed || !canRenderWebGL()) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
        if (entry.isIntersecting) setHasEntered(true);
      },
      { threshold: 0.01 },
    );
    observer.observe(element);
    const preloader = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        void loadScene().catch(onContextLost);
        preloader.disconnect();
      },
      { rootMargin: "140px" },
    );
    preloader.observe(element);

    return () => {
      observer.disconnect();
      preloader.disconnect();
    };
  }, [failed, onContextLost, reduced]);

  function onPhotoLoad(event: SyntheticEvent<HTMLImageElement>) {
    const image = event.currentTarget;
    if (image.naturalWidth) setLoaded({ image, service });
  }

  return (
    <div
      className={className}
      ref={stage}
      data-authentic-stage
      aria-hidden="true"
    >
      <div
        style={{
          display: "contents",
          objectPosition: `${view.focus[0] * 100}% ${view.focus[1] * 100}%`,
        }}
        data-photo-poster
      >
        <DefencePhoto
          key={service}
          photo={view.hero}
          sizes="(max-width: 58rem) 100vw, 75vw"
          decorative
          eager
          onLoad={onPhotoLoad}
        />
      </div>
      {loaded && hasEntered && !failed && !reduced && (
        <WebGLBoundary>
          <PhotoStage
            stage={stage}
            photo={loaded}
            active={visible && tabVisible}
            onContextLost={onContextLost}
          />
        </WebGLBoundary>
      )}
    </div>
  );
}
