/**
 * 공책 페이지 공통 동작
 *  - data-tab="이름"         : 클릭하면 #view-이름 섹션으로 탭 전환
 *  - data-placeholder="문구" : 아직 연결 안 된 링크. 클릭하면 안내 문구를 띄움
 *  - data-copy="텍스트"      : 클릭하면 텍스트를 클립보드에 복사
 */
function switchTab(viewName) {
  const target = document.getElementById(`view-${viewName}`);
  if (!target) return;

  document.querySelectorAll('.view-section').forEach((sec) => sec.classList.remove('active'));
  target.classList.add('active');

  document.querySelectorAll('.tab-btn[data-tab]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tab === viewName);
  });

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.addEventListener('click', (event) => {
  const el = event.target.closest('[data-tab], [data-placeholder], [data-copy]');
  if (!el) return;

  if (el.dataset.tab) {
    switchTab(el.dataset.tab);
  } else if (el.dataset.placeholder) {
    alert(el.dataset.placeholder);
  } else if (el.dataset.copy) {
    const text = el.dataset.copy;
    navigator.clipboard.writeText(text).then(() => {
      alert(`이메일 주소가 복사되었습니다: ${text}`);
    });
  }
});
