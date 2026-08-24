import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollSmoother } from 'gsap/ScrollSmoother';

// Register GSAP Plugins once centrally
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, ScrollSmoother);
}

/**
 * Smoothly scrolls to a target element id using ScrollSmoother if available,
 * falling back to native scrollIntoView.
 */
export const scrollToTarget = (targetId: string, offset: number = 0) => {
  const cleanId = targetId.replace(/^#/, '');
  const smoother = ScrollSmoother.get();

  if (smoother) {
    const trigger = ScrollTrigger.getById(`trigger-${cleanId}`);
    
    if (trigger) {
      smoother.scrollTo(trigger.end, true);
    } else {
      const targetSelector = `#${cleanId}`;
      const targetElement = document.querySelector(targetSelector);
      if (targetElement) {
        smoother.scrollTo(targetElement, true, 'top top');
      }
    }
  } else {
    const element = document.getElementById(cleanId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }
};

export { gsap, ScrollTrigger, ScrollSmoother };
