import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import type { RefObject } from "react";
import { MathUtils } from "three";
import type { ServiceView } from "../views";

const framing = {
  army: { height: 6.45, distance: 29.7, focus: 5.7, depth: -29 },
  air: { height: 5.0, distance: 24.0, focus: 4.2, depth: -23 },
  navy: { height: 6.3, distance: 24.5, focus: 2.95, depth: -17 },
} as const;

interface Props {
  stage: RefObject<HTMLDivElement | null>;
  service: ServiceView;
  active: boolean;
  reduced: boolean;
}
export function DefenceCamera({ stage, service, active, reduced }: Props) {
  const invalidate = useThree((state) => state.invalidate);
  const regress = useThree((state) => state.performance.regress);
  const compact = useThree((state) => state.size.width < 930);
  const target = useRef({ x: 0, y: 0, scroll: 0 });
  const eased = useRef({ x: 0, y: 0, scroll: 0 });

  useEffect(() => {
    invalidate();
  }, [invalidate, compact, service]);

  useEffect(() => {
    const element = stage.current;
    if (!element || !active || reduced) {
      target.current = { x: 0, y: 0, scroll: 0 };
      invalidate();
      return;
    }

    function onPointer(event: PointerEvent) {
      if (!element || event.pointerType !== "mouse") return;
      const bounds = element.getBoundingClientRect();
      target.current.x = MathUtils.clamp(
        (2 * (event.clientX - bounds.left)) / bounds.width - 1,
        -1,
        1,
      );
      target.current.y = MathUtils.clamp(
        (2 * (event.clientY - bounds.top)) / bounds.height - 1,
        -1,
        1,
      );
      regress();
      invalidate();
    }

    function onScroll() {
      if (!element) return;
      const bounds = element.getBoundingClientRect();
      target.current.scroll = MathUtils.clamp(
        window.scrollY / Math.min(bounds.height, 430),
        0,
        1,
      );
      invalidate();
    }

    function onLeave() {
      target.current.x = 0;
      target.current.y = 0;
      invalidate();
    }

    onScroll();
    element.addEventListener("pointermove", onPointer, { passive: true });
    element.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      element.removeEventListener("pointermove", onPointer);
      element.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
    };
  }, [active, invalidate, reduced, regress, stage]);

  useFrame(({ camera }, delta) => {
    const values = eased.current;
    let changing = false;
    for (const axis of ["x", "y", "scroll"] as const) {
      const end = target.current[axis];
      const settled = reduced || Math.abs(end - values[axis]) < 0.003;
      values[axis] = settled
        ? end
        : MathUtils.damp(values[axis], end, 5.4, Math.min(0.032, delta));
      changing ||= !settled;
    }
    const view = framing[service];
    camera.position.set(
      (compact ? 4.3 : -5.2) + values.x * 1.4,
      view.height - values.y * 0.45 + values.scroll,
      view.distance - values.scroll * 2.8,
    );
    camera.lookAt(
      (compact ? 9.2 : -7.2) + values.x * 0.95,
      view.focus - values.y * 0.68,
      view.depth,
    );
    if (active && changing) invalidate();
  });

  return null;
}
