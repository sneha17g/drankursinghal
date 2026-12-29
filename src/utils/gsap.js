import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

/**
 * Standard reveal helper to keep animations subtle, smooth, and cohesive.
 */
export const REVEAL_EASE = 'power3.out';
export const DEFAULT_DURATION = 0.85;
