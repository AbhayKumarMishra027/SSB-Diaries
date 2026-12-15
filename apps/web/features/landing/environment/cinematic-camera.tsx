import { useFrame, useThree } from "@react-three/fiber";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import type { RefObject } from "react";
import { MathUtils } from "three";

interface CameraProps {
  stage: RefObject<HTMLDivElement | null>;
  setWaterLevel: (water: number) => void;
  active: boolean;
  reduced: boolean;
}

export function CinematicCamera({
  stage,
  setWaterLevel,
  active,
  reduced,
}: CameraProps) {
  const camera = useThree((state) => state.camera);
  const narrow = useThree(
    (state) => state.size.width / state.size.height < 0.93,
  );
  const invalidate = useThree((state) => state.invalidate);
  const regress = useThree((state) => state.performance.regress);
  const target = useRef({ x: 0, y: 0, progress: 0 });
  const frame = useRef({ x: 0, y: 0, progress: 0 });

  useEffect(() => {
    const element = stage.current;
    const story = element?.closest<HTMLElement>("[data-opening]");
    if (!element || !story || !active || reduced) {
      if (reduced) target.current = { x: 0, y: 0, progress: 0 };
      invalidate();
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const beats = [
      ["land", 0.22],
      ["sky", 0.67],
      ["sea", 1],
    ] as const;
    let stops: { at: number; view: number }[] = [];
    function update(self: ScrollTrigger) {
      const position = self.scroll();
      let previous = { at: self.start, view: 0 };
      let progress = self.progress;
      for (const stop of stops) {
        if (position <= stop.at) {
          const distance = Math.max(1, stop.at - previous.at);
          const mix = MathUtils.clamp(
            (position - previous.at) / distance,
            0,
            1,
          );
          progress = MathUtils.lerp(previous.view, stop.view, mix);
          break;
        }
        previous = stop;
        progress = stop.view;
      }
      target.current.progress = progress;
      regress();
      invalidate();
    }

    const scroll = ScrollTrigger.create({
      trigger: story,
      start: "top top",
      end: () =>
        `bottom top+=${element.offsetHeight + (parseFloat(getComputedStyle(element).top) || 0)}`,
      onRefresh(self) {
        const currentScroll = self.scroll();
        const stageCenter =
          (parseFloat(getComputedStyle(element).top) || 0) +
          element.offsetHeight / 2;
        stops = beats.flatMap(([beat, view]) => {
          const section = story.querySelector(`[data-scene-beat="${beat}"]`);
          if (!section) return [];
          const bounds = section.getBoundingClientRect();
          const at =
            bounds.top + currentScroll + bounds.height / 2 - stageCenter;
          return [{ at: Math.min(at, self.end), view }];
        });
        update(self);
      },
      onUpdate: update,
    });

    function pointer(event: PointerEvent) {
      if (!element || event.pointerType !== "mouse") return;
      const bounds = element.getBoundingClientRect();
      target.current.x = MathUtils.clamp(
        ((event.clientX - bounds.left) / bounds.width) * 2 - 1,
        -1,
        1,
      );
      target.current.y = MathUtils.clamp(
        ((event.clientY - bounds.top) / bounds.height) * 2 - 1,
        -1,
        1,
      );
      regress();
      invalidate();
    }

    function resetPointer() {
      target.current.x = 0;
      target.current.y = 0;
      invalidate();
    }

    element.addEventListener("pointermove", pointer, { passive: true });
    element.addEventListener("pointerleave", resetPointer);
    return () => {
      scroll.kill();
      element.removeEventListener("pointermove", pointer);
      element.removeEventListener("pointerleave", resetPointer);
      resetPointer();
    };
  }, [active, invalidate, reduced, regress, stage]);

  useFrame((_, delta) => {
    const current = frame.current;
    const desired = target.current;
    let moving = false;
    for (const axis of ["x", "y", "progress"] as const) {
      const done = reduced || Math.abs(current[axis] - desired[axis]) < 0.002;
      current[axis] = done
        ? desired[axis]
        : MathUtils.damp(
            current[axis],
            desired[axis],
            5.6,
            Math.min(delta, 0.035),
          );
      moving ||= !done;
    }

    const ascent = MathUtils.smoothstep(current.progress, 0.25, 0.79);
    const water = MathUtils.smoothstep(current.progress, 0.72, 0.99);
    camera.position.set(
      (narrow ? 2 : -4) + current.x * 0.9 + ascent * 15,
      23 + ascent * 29 - water * 42 - current.y * 0.55,
      37 - current.progress * 10,
    );
    camera.lookAt(
      (narrow ? 23 : 18) + current.x * 1.4 + ascent * 8,
      20 + ascent * 43 - water * 52 - current.y * 0.7,
      -135,
    );

    setWaterLevel(water);
    if (active && moving) invalidate();
  });
  return null;
}
