/**
 * Small, dependency-free interactions: card glow and tilt, magnetic buttons,
 * counting numbers and the experience timeline. All of it is skipped when the
 * visitor prefers reduced motion; glow, tilt and magnet need a precise pointer.
 */

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/* ---------- Glow that follows the cursor, plus a slight 3D tilt ---------- */
function initGlowAndTilt(): void {
  document.querySelectorAll<HTMLElement>('.card').forEach((card) => {
    const tilt = card.matches('.project, .tile') && !card.matches('[data-api-card]');

    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      card.style.setProperty('--mx', `${x}px`);
      card.style.setProperty('--my', `${y}px`);

      if (tilt) {
        const rotateX = clamp((y / rect.height - 0.5) * -4, -3, 3);
        const rotateY = clamp((x / rect.width - 0.5) * 4, -3, 3);
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-2px)`;
      }
    });

    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });
  });
}

/* ---------- Primary buttons lean towards the cursor ---------- */
function initMagnet(): void {
  document.querySelectorAll<HTMLElement>('.btn-primary').forEach((button) => {
    button.addEventListener('pointermove', (event) => {
      const rect = button.getBoundingClientRect();
      const dx = event.clientX - (rect.left + rect.width / 2);
      const dy = event.clientY - (rect.top + rect.height / 2);
      button.style.translate = `${clamp(dx * 0.2, -8, 8)}px ${clamp(dy * 0.3, -6, 6)}px`;
    });
    button.addEventListener('pointerleave', () => {
      button.style.translate = '';
    });
  });
}

/* ---------- Numbers count up when they scroll into view ---------- */
function initCounters(): void {
  const elements = [...document.querySelectorAll<HTMLElement>('[data-count]')];
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        const element = entry.target as HTMLElement;
        const match = (element.dataset.count ?? '').match(/^(\D*)(\d+)(.*)$/);
        if (!match) continue;
        const [, prefix, digits, suffix] = match;
        const target = Number(digits);
        const start = performance.now();
        const duration = 1100;

        const step = (now: number) => {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          element.textContent = `${prefix}${Math.round(target * eased)}${suffix}`;
          if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }
    },
    { threshold: 0.6 },
  );

  for (const element of elements) {
    const match = (element.dataset.count ?? '').match(/^(\D*)(\d+)(.*)$/);
    if (!match) continue;
    element.textContent = `${match[1]}0${match[3]}`;
    observer.observe(element);
  }
}

/* ---------- Timeline line draws itself; each job lights up ---------- */
function initTimeline(): void {
  const timeline = document.querySelector<HTMLElement>('[data-timeline]');
  if (!timeline) return;
  const items = [...timeline.querySelectorAll<HTMLElement>('[data-timeline-item]')];
  timeline.classList.add('animate');

  let ticking = false;
  const update = () => {
    ticking = false;
    const line = window.innerHeight * 0.75;
    const rect = timeline.getBoundingClientRect();
    timeline.style.setProperty('--draw', String(clamp((line - rect.top) / rect.height, 0, 1)));
    for (const item of items) {
      item.classList.toggle('lit', item.getBoundingClientRect().top + 24 < line);
    }
  };
  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  };

  update();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
}

if (!reduceMotion) {
  if (finePointer) {
    initGlowAndTilt();
    initMagnet();
  }
  initCounters();
  initTimeline();
}
