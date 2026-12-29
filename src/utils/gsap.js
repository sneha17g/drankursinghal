import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

/**
 * Standard reveal helper to keep animations subtle, smooth, and cohesive.
 */
export const REVEAL_EASE = 'power3.out';
export const DEFAULT_DURATION = 0.85;

/**
 * Wraps text nodes inside an element with masked word spans so GSAP can
 * stagger each word upward cleanly while preserving inline child spans/colors.
 */
function splitElementWords(element) {
  const wordSpans = [];
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  const textNodes = [];
  let node = walker.nextNode();
  while (node) {
    if (node.nodeValue && node.nodeValue.trim().length > 0) {
      textNodes.push(node);
    }
    node = walker.nextNode();
  }

  textNodes.forEach((textNode) => {
    const parent = textNode.parentNode;
    if (!parent) return;
    const frag = document.createDocumentFragment();
    const parts = textNode.nodeValue.split(/(\s+)/);

    parts.forEach((part) => {
      if (!part) return;
      if (/^\s+$/.test(part)) {
        frag.appendChild(document.createTextNode(part));
        return;
      }
      const mask = document.createElement('span');
      mask.className = 'inline-block overflow-hidden align-bottom pb-[0.06em]';
      const inner = document.createElement('span');
      inner.className = 'inline-block will-change-transform';
      inner.textContent = part;
      mask.appendChild(inner);
      frag.appendChild(mask);
      wordSpans.push(inner);
    });

    parent.replaceChild(frag, textNode);
  });

  return wordSpans;
}

/**
 * Registers GSAP ScrollTrigger word-by-word masked reveal animations for
 * standalone section headings (skipping headings already managed by
 * <SectionHeading />). Also safely restores original HTML on cleanup.
 */
export function initHeadingScrollReveals(scopeEl) {
  if (!scopeEl) return () => {};
  if (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    return () => {};
  }

  const originals = [];

  const ctx = gsap.context(() => {
    const headings = gsap.utils.toArray('h2', scopeEl).filter((el) => {
      if (el.closest('[data-section-heading]')) return false;
      if (el.closest('.no-scroll-reveal')) return false;
      if (el.closest('[role="dialog"]')) return false;
      return true;
    });

    headings.forEach((heading) => {
      const originalHTML = heading.innerHTML;
      originals.push([heading, originalHTML]);
      const words = splitElementWords(heading);

      if (words.length > 0) {
        gsap.fromTo(
          words,
          {
            yPercent: 115,
            opacity: 0,
            rotate: 1.5,
          },
          {
            yPercent: 0,
            opacity: 1,
            rotate: 0,
            duration: 0.72,
            stagger: 0.05,
            ease: REVEAL_EASE,
            scrollTrigger: {
              trigger: heading,
              start: 'top 88%',
              end: 'bottom 10%',
              toggleActions: 'play none restart reset',
            },
          },
        );
      } else {
        gsap.fromTo(
          heading,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: REVEAL_EASE,
            scrollTrigger: {
              trigger: heading,
              start: 'top 88%',
              end: 'bottom 10%',
              toggleActions: 'play none restart reset',
            },
          },
        );
      }
    });
  }, scopeEl);

  return () => {
    ctx.revert();
    originals.forEach(([el, html]) => {
      if (el && el.isConnected) {
        el.innerHTML = html;
      }
    });
  };
}
