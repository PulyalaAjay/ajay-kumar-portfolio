import { useEffect, useState } from 'react';

/**
 * Observes page sections and returns the currently active section ID
 * for highlighting navigation links while scrolling.
 */
export function useActiveSection(sectionIds) {
  const [activeId, setActiveId] = useState(sectionIds[0] || 'home');

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length) return;

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const navOffset = 120;

      // Pick the last section whose top has passed the sticky navbar offset
      let current = elements[0].id;
      for (const el of elements) {
        if (el.offsetTop - navOffset <= scrollY) {
          current = el.id;
        }
      }

      // If scrolled to the very bottom of the page, highlight the last section
      if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 24) {
        current = elements[elements.length - 1].id;
      }

      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sectionIds]);

  return activeId;
}
