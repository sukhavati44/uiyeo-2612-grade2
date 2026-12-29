// 모둠 작품의 돌아가기 버튼과, 전시 태블릿 자동 복귀.
// 전시 태블릿(바탕화면 아이콘으로 연 화면)에서 30초 동안 조작이 없으면 예술제 메인으로 돌아간다.
// 지도교사 게임은 주소가 달라서 메인이 붙여 준 kiosk 표시로 구별한다. 휴대전화·일반 브라우저에는 적용하지 않는다.
(() => {
  const home = '/uiyeo-2612-grade2/', LIMIT = 30, WARN = 10;
  // 모둠 작품 위에 돌아가기 줄을 붙인다(모든 기기). 화면을 그만큼 내려서 작품을 가리지 않는다.
  if (location.pathname.startsWith(home + 'class7/')) {
    const bar = document.createElement('nav'), back = document.createElement('a');
    bar.style.cssText = 'position:fixed;top:0;left:0;right:0;height:52px;z-index:2147483000;display:flex;align-items:center;padding:0 10px;background:#7a1f2b';
    back.style.cssText = 'display:flex;align-items:center;min-height:42px;padding:0 18px;border-radius:21px;background:#fff;color:#7a1f2b;font:700 17px/1 system-ui,"Malgun Gothic",sans-serif;text-decoration:none';
    back.href = home;
    back.textContent = '← 예술제로 돌아가기';
    back.addEventListener('click', e => { if (e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); location.replace(home); });
    bar.append(back);
    document.body.append(bar);
    document.documentElement.style.cssText += ';padding-top:52px;scroll-padding-top:52px';
    // 스크롤할 때 위에 붙는 그림·점수판이 이 줄에 가리지 않게 한다.
    document.querySelectorAll('body *').forEach(e => { if (getComputedStyle(e).position === 'sticky') e.style.top = '52px'; });
  }
  if (!matchMedia('(display-mode: standalone)').matches && !navigator.standalone && !new URLSearchParams(location.search).has('kiosk')) return;
  // 전시 중 화면이 꺼지지 않게 한다. 화면을 껐다 켜거나 절전으로 풀리면 다시 건다.
  let lock;
  const awake = async () => {
    if (document.hidden || (lock && !lock.released)) return;
    try { lock = await navigator.wakeLock.request('screen'); } catch {}   // 지원하지 않거나 절전 중이면 태블릿 설정대로 꺼진다
  };
  awake();
  document.addEventListener('visibilitychange', awake);
  document.addEventListener('click', awake);
  const main = [home, home + 'index.html'].includes(location.pathname);
  if (main) document.querySelectorAll('a[href*="from=festival"]').forEach(a => { a.href += '&kiosk'; });
  // 시작 화면을 누른 뒤, 화면이 켜져 있을 때만 튼다. 브라우저가 자동재생을 막으면 다음에 화면을 누를 때 튼다.
  const music = () => {
    if (document.hidden || !sessionStorage.getItem('started')) return;
    document.getElementById('bgm').play().catch(e => { if (e.name === 'NotAllowedError') document.addEventListener('click', music, { once: true }); });
  };
  if (main) {
    // 앱을 고정한 채 첫 화면에서 뒤로가기를 하면 앱이 닫히려다 멈춘다. 메인 기록을 여러 겹 깔고, 뒤로 가면 맨 위로 되돌린다.
    // 크롬은 사용자가 누르기 전에 만든 기록을 건너뛰므로 반드시 누른 순간에 깐다. 그래서 처음 한 번은 시작 화면을 누르게 한다.
    const TOP = 6;
    const guard = () => { if (history.state?.guard === TOP) return; history.replaceState({ guard: 0 }, ''); for (let i = 1; i <= TOP; i++) history.pushState({ guard: i }, ''); };
    const up = () => { const g = history.state?.guard; if (g < TOP) history.go(TOP - g); };
    addEventListener('popstate', up);
    addEventListener('pageshow', up);
    document.addEventListener('click', guard, true);
    if (!sessionStorage.getItem('started')) {
      const start = document.createElement('button');
      start.textContent = '화면을 눌러 시작하세요';
      start.style.cssText = 'position:fixed;inset:0;width:100%;z-index:2147483000;border:0;background:#7a1f2bf2;color:#fff;font:700 32px/1.4 system-ui,"Malgun Gothic",sans-serif';
      start.onclick = () => { sessionStorage.setItem('started', '1'); start.remove(); music(); };
      document.body.append(start);
    }
    addEventListener('pageshow', music);
  }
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
      if (left <= 0) { document.querySelectorAll('dialog[open]').forEach(d => d.close()); scrollTo({ top: 0, behavior: 'smooth' }); music(); touch(); }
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
