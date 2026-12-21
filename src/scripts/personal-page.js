/**
 * 개인 작업실 공책 전용 동작
 *  - data-random-game      : 🎲 Games 탭으로 가서 카드 하나를 룰렛처럼 골라 줌
 *  - data-filter-jump="분류" : (data-tab="games" 과 함께) Games 탭을 그 분류로 걸러서 열기
 *  - data-count / data-series-count : 카드 수를 세어 숫자를 자동으로 채움
 *  - data-youtube="영상ID"  : 브이로그 카드에 실제 유튜브 썸네일과 영상 링크를 붙임
 */
import { openTab, showToast } from './notebook.js';

const gamesView = document.getElementById('view-games');
const gameCards = gamesView ? [...gamesView.querySelectorAll('.project-card[data-cat]')] : [];
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* 숫자 자동 채우기: 카드를 추가하면 숫자도 같이 바뀝니다 */
const countIn = (cat) => gameCards.filter((c) => c.dataset.cat.split(' ').includes(cat)).length;
document.querySelectorAll('[data-count="games"]').forEach((el) => (el.textContent = gameCards.length));
document.querySelectorAll('[data-count="series"]').forEach((el) => {
  el.textContent = document.querySelectorAll('.series-spine').length;
});
document.querySelectorAll('[data-series-count]').forEach((el) => {
  el.textContent = `${countIn(el.dataset.seriesCount)}편`;
});

/* 분류 필터 칩 누르기 (cards.js 의 필터를 그대로 사용) */
function applyFilter(cat) {
  gamesView?.querySelector(`.filter-chip[data-filter="${cat}"]`)?.click();
}

document.addEventListener('click', (event) => {
  const jump = event.target.closest('[data-filter-jump]');
  if (jump) applyFilter(jump.dataset.filterJump);

  const dice = event.target.closest('[data-random-game]');
  if (dice) {
    event.preventDefault();
    rollDice();
  }
});

/* 🎲 아무거나 해보기 */
let rolling = false;
function rollDice() {
  if (rolling || !gameCards.length) return;
  rolling = true;
  openTab('games', { scroll: false });
  applyFilter('all');

  const pick = gameCards[Math.floor(Math.random() * gameCards.length)];
  const finish = () => {
    gameCards.forEach((c) => c.classList.remove('is-rolling'));
    pick.classList.add('is-picked');
    pick.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
    const title = pick.querySelector('.project-title')?.textContent.trim();
    showToast(`🎲 오늘은 이거! 「${title}」 · 플레이하기를 눌러 보세요`);
    pick.querySelector('[data-play]')?.focus({ preventScroll: true });
    setTimeout(() => pick.classList.remove('is-picked'), 2400);
    rolling = false;
  };

  gameCards.forEach((c) => c.classList.remove('is-picked'));
  if (reduceMotion) return finish();

  // 룰렛: 카드 사이를 점점 느리게 옮겨 다니다가 고른 카드에서 멈춤
  const steps = 10 + gameCards.indexOf(pick);
  let i = 0;
  const tick = () => {
    gameCards.forEach((c) => c.classList.remove('is-rolling'));
    if (i >= steps) return finish();
    gameCards[i % gameCards.length].classList.add('is-rolling');
    i += 1;
    setTimeout(tick, 60 + i * 12);
  };
  window.scrollTo({ top: gamesView.offsetTop - 12, behavior: 'smooth' });
  tick();
}

/* 브이로그 카드: data-youtube="영상ID" 가 있으면 실제 썸네일과 링크로 바꿈 */
document.querySelectorAll('.vlog-card[data-youtube]').forEach((card) => {
  const id = card.dataset.youtube.trim();
  if (!/^[\w-]{11}$/.test(id)) return;
  card.href = `https://www.youtube.com/watch?v=${id}`;
  const thumb = card.querySelector('.vlog-thumb');
  if (!thumb) return;
  const img = document.createElement('img');
  img.src = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
  img.alt = '';
  img.loading = 'lazy';
  img.className = 'vlog-img';
  thumb.classList.add('has-video');
  thumb.prepend(img);
});
