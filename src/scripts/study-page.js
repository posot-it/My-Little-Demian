/**
 * 연구 공책 페이지 전용 동작
 *  - data-filter="분류" : Lab / Projects 카드(data-cat)를 분류별로 걸러 보기
 *  - .reveal           : 화면에 들어올 때 살짝 떠오르는 효과
 */
const grid = document.querySelector('[data-filter-target]');
const chips = document.querySelectorAll('.filter-chip[data-filter]');

if (grid && chips.length) {
  const cards = [...grid.querySelectorAll('.project-card[data-cat]')];

  chips.forEach((chip) => {
    const f = chip.dataset.filter;
    const n = f === 'all' ? cards.length : cards.filter((c) => c.dataset.cat === f).length;
    const count = chip.querySelector('.filter-count');
    if (count) count.textContent = n;
  });

  chips.forEach((chip) =>
    chip.addEventListener('click', () => {
      const f = chip.dataset.filter;
      chips.forEach((c) => {
        const on = c === chip;
        c.classList.toggle('active', on);
        c.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      cards.forEach((card) => {
        card.hidden = !(f === 'all' || card.dataset.cat === f);
      });
    }),
  );
}

const revealTargets = document.querySelectorAll('.project-card, .entry-item, .topic-card');
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          io.unobserve(e.target);
        }
      });
    },
    { rootMargin: '0px 0px -40px 0px' },
  );
  revealTargets.forEach((el, i) => {
    el.classList.add('reveal');
    el.style.setProperty('--reveal-delay', `${(i % 3) * 60}ms`);
    io.observe(el);
  });
}
