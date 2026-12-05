// A slow sweep keeps the open side of the room in view. A visitor can take over at any time.
export const ORBIT_SWEEP = 0.18;

export function createRoomOrbit(controls, { reducedMotion = false } = {}) {
  let enabled = !reducedMotion, held = false, resumeAt = 0;
  let direction = 1, speed = 0;
  return {
    get enabled() { return enabled; },
    toggle() { enabled = !enabled; controls.autoRotate = false; speed = 0; return enabled; },
    interact(down, now) {
      held = down;
      resumeAt = now + 4;
      controls.autoRotate = false;
      speed = 0;
    },
    update({ dt, now, active, center }) {
      controls.autoRotate = false;
      if (!enabled || !active || held || now < resumeAt) { speed = 0; return; }
      const angle = controls.getAzimuthalAngle();
      const min = center - ORBIT_SWEEP, max = center + ORBIT_SWEEP;
      if (angle <= min + 0.006) direction = -1;
      else if (angle >= max - 0.006) direction = 1;
      // Ease into each turn and build speed gently after a drag or a pause.
      const remaining = direction > 0 ? angle - min : max - angle;
      const ease = Math.max(0.12, Math.min(1, remaining / 0.07));
      const target = direction * 0.14 * ease;
      speed += (target - speed) * (1 - Math.exp(-dt * 2));
      controls.autoRotateSpeed = speed;
      controls.autoRotate = true;
    },
  };
}
