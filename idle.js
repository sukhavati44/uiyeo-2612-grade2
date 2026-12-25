// 전시 태블릿(바탕화면 아이콘으로 연 화면)에서 30초 동안 조작이 없으면 예술제 메인으로 돌아간다.
// 지도교사 게임은 주소가 달라서 메인이 붙여 준 kiosk 표시로 구별한다. 휴대전화·일반 브라우저에는 적용하지 않는다.
(() => {
  const home = '/uiyeo-2612-grade2/', LIMIT = 30, WARN = 10;
  if (!matchMedia('(display-mode: standalone)').matches && !navigator.standalone && !new URLSearchParams(location.search).has('kiosk')) return;
  const main = [home, home + 'index.html'].includes(location.pathname);
  if (main) document.querySelectorAll('a[href*="from=festival"]').forEach(a => { a.href += '&kiosk'; });
  let last = Date.now(), box;
  const touch = () => { last = Date.now(); if (box) { box.remove(); box = null; } };
  const watch = target => ['pointerdown', 'pointermove', 'pointerup', 'touchmove', 'keydown', 'wheel'].forEach(e => target.addEventListener(e, touch, { capture: true, passive: true }));
  const watchFrame = f => { try { watch(f.contentWindow); touch(); } catch {} };
  watch(window);
  document.querySelectorAll('iframe').forEach(watchFrame);
  document.addEventListener('load', e => { if (e.target.tagName === 'IFRAME') watchFrame(e.target); }, true);
  addEventListener('pageshow', touch);
  const timer = setInterval(() => {
    const left = LIMIT - Math.floor((Date.now() - last) / 1000);
    if (main) {
      if (left <= 0) { document.querySelectorAll('dialog[open]').forEach(d => d.close()); scrollTo({ top: 0, behavior: 'smooth' }); touch(); }
      return;
    }
    if (left <= 0) { clearInterval(timer); location.replace(home); return; }   // 한 번만 이동: 되풀이하면 느린 망에서 이동이 계속 취소된다
    if (left > WARN) return;
    if (!box) {
      box = document.createElement('div');
      box.setAttribute('role', 'alert');
      box.style.cssText = 'position:fixed;inset:0;z-index:2147483647;display:grid;place-content:center;gap:10px;padding:24px;text-align:center;background:#180d0bd9;color:#fff;font:700 26px/1.4 system-ui,"Malgun Gothic",sans-serif;word-break:keep-all';
      box.innerHTML = '<div>계속하려면 화면을 누르세요</div><div aria-hidden="true" style="font-size:18px;font-weight:400"><b></b>초 뒤 처음 화면으로 돌아갑니다</div>';
      let root = document.body;
      try { root = document.fullscreenElement?.contentDocument?.body || root; } catch {}   // 전체 화면 게임에서는 게임 안에 띄운다
      root.append(box);
    }
    box.querySelector('b').textContent = left;
  }, 500);
})();
