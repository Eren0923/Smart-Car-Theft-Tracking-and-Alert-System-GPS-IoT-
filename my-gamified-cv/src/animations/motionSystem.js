import { gsap } from 'gsap';

export const pageVariants = {
  initial: { opacity: 0, x: 20 },
  in: { opacity: 1, x: 0 },
  out: { opacity: 0, x: -20 },
};

export const pageTransition = {
  type: 'tween',
  ease: 'anticipate',
  duration: 0.5,
};

// GSAP Utils
export const flipTile = (element, onMidpoint, onComplete) => {
  // Animate to 90 degrees (invisible edge)
  gsap.to(element, {
    duration: 0.3,
    rotationY: 90,
    ease: "power1.in",
    onComplete: () => {
      // Callback to change state (reveal text) while invisible
      if (onMidpoint) onMidpoint();

      // Animate back to 0 (visible front)
      gsap.to(element, {
        duration: 0.3,
        rotationY: 0,
        ease: "power1.out",
        onComplete: onComplete
      });
    }
  });
};
