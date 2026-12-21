/**
 * 공책 페이지 카드 공통 동작 (연구 공책 · 개인 작업실)
 *  - data-filter="분류" : 카드(data-cat)를 분류별로 걸러 보기. data-cat 에 공백으로 여러 분류를 적을 수 있음
 *  - .reveal           : 화면에 들어올 때 살짝 떠오르는 효과
 */
document.querySelectorAll('[data-filter-target]').forEach((grid) => {
  const bar = grid.previousElementSibling?.classList.contains('filter-bar')
    ? grid.previousElementSibling
    : grid.parentElement;
  const chips = bar.querySelectorAll('.filter-chip[data-filter]');
  if (!chips.length) return;
  const cards = [...grid.querySelectorAll('.project-card[data-cat]')];
  const inCat = (card, f) => f === 'all' || card.dataset.cat.split(' ').includes(f);

  chips.forEach((chip) => {
    const f = chip.dataset.filter;
    const n = cards.filter((c) => inCat(c, f)).length;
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
        card.hidden = !inCat(card, f);
      });
    }),
  );
});

const revealTargets = document.querySelectorAll('.project-card, .entry-item, .topic-card, .vlog-card, .reveal-me');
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
