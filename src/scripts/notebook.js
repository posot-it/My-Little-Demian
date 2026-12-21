/**
 * 공책 페이지 공통 동작
 *  - data-tab="이름"         : 클릭하면 #view-이름 섹션으로 탭 전환 (주소창에 #이름 이 남아 공유·뒤로가기 가능)
 *  - data-placeholder="문구" : 아직 연결 안 된 링크. 클릭하면 안내 문구를 토스트로 띄움
 *  - data-copy="텍스트"      : 클릭하면 텍스트를 클립보드에 복사
 */
export function switchTab(viewName, { scroll = true } = {}) {
  const target = document.getElementById(`view-${viewName}`);
  if (!target) return false;

  document.querySelectorAll('.view-section').forEach((sec) => sec.classList.remove('active'));
  target.classList.add('active');

  document.querySelectorAll('.tab-btn[data-tab]').forEach((btn) => {
    const on = btn.dataset.tab === viewName;
    btn.classList.toggle('active', on);
    btn.setAttribute('aria-selected', on ? 'true' : 'false');
  });

  if (scroll) window.scrollTo({ top: 0, behavior: 'smooth' });
  return true;
}

let toastTimer;
export function showToast(message) {
  let toast = document.getElementById('notebook-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'notebook-toast';
    toast.className = 'notebook-toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

function tabFromHash() {
  const name = decodeURIComponent(location.hash.slice(1));
  return name && document.getElementById(`view-${name}`) ? name : null;
}

const defaultTab = document.querySelector('.tab-btn[data-tab].active')?.dataset.tab;

/** 탭을 바꾸고 주소창(#이름)에도 남깁니다. 다른 스크립트에서도 씁니다. */
export function openTab(name, options) {
  if (!switchTab(name, options)) return false;
  const url = name === defaultTab ? location.pathname + location.search : `#${name}`;
  if (location.hash !== (name === defaultTab ? '' : `#${name}`)) history.pushState(null, '', url);
  return true;
}

document.addEventListener('click', (event) => {
  const el = event.target.closest('[data-tab], [data-placeholder], [data-copy]');
  if (!el) return;

  if (el.dataset.tab) {
    event.preventDefault();
    openTab(el.dataset.tab);
  } else if (el.dataset.placeholder) {
    event.preventDefault();
    showToast(`🚧 준비 중 · ${el.dataset.placeholder}`);
  } else if (el.dataset.copy) {
    const text = el.dataset.copy;
    navigator.clipboard
      .writeText(text)
      .then(() => showToast(`📋 복사했어요: ${text}`))
      .catch(() => showToast(`복사하지 못했어요. 직접 적어 주세요: ${text}`));
  }
});

window.addEventListener('popstate', () => {
  switchTab(tabFromHash() || defaultTab, { scroll: false });
});

const initial = tabFromHash();
if (initial) switchTab(initial, { scroll: false });
