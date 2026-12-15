import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import type { RefObject } from "react";
import { MathUtils } from "three";
import { services } from "../services";
import type { Service } from "../services";

export function PhotoCamera({
  stage,
  service,
  active,
}: {
  stage: RefObject<HTMLDivElement | null>;
  service: Service;
  active: boolean;
}) {
  const invalidate = useThree((state) => state.invalidate);
  const goal = useRef({ x: 0, y: 0, scroll: 0 });
  const frame = useRef({ x: 0, y: 0, scroll: 0 });

  useEffect(() => {
    const element = stage.current;
    if (!element || !active) return;

    function pointer(event: PointerEvent) {
      if (!element || event.pointerType !== "mouse") return;
      const bounds = element.getBoundingClientRect();
      goal.current.x = MathUtils.clamp(
        ((event.clientX - bounds.left) / bounds.width) * 2 - 1,
        -1,
        1,
      );
      goal.current.y = MathUtils.clamp(
        ((event.clientY - bounds.top) / bounds.height) * 2 - 1,
        -1,
        1,
      );
      invalidate();
    }

    function scroll() {
      if (!element) return;
      goal.current.scroll = MathUtils.clamp(
        window.scrollY / Math.max(1, element.clientHeight),
        0,
        1,
      );
      invalidate();
    }

    function leave() {
      goal.current.x = 0;
      goal.current.y = 0;
      invalidate();
    }

    scroll();
    element.addEventListener("pointermove", pointer, { passive: true });
    element.addEventListener("pointerleave", leave);
    window.addEventListener("scroll", scroll, { passive: true });
    return () => {
      element.removeEventListener("pointermove", pointer);
      element.removeEventListener("pointerleave", leave);
      window.removeEventListener("scroll", scroll);
    };
  }, [active, invalidate, stage]);

  useFrame(({ camera }, delta) => {
    const current = frame.current;
    let unsettled = false;

    for (const axis of ["x", "y", "scroll"] as const) {
      const desired = goal.current[axis];
      const settled = Math.abs(desired - current[axis]) < 0.003;
      current[axis] = settled
        ? desired
        : MathUtils.damp(current[axis], desired, 6, Math.min(delta, 0.035));
      unsettled ||= !settled;
    }

    const scale = services[service].motion;
    camera.position.set(
      current.x * 0.075 * scale,
      -current.y * 0.062 * scale + current.scroll * 0.055,
      5 - current.scroll * 0.27,
    );
    if (unsettled && active) invalidate();
  });
  return null;
}
