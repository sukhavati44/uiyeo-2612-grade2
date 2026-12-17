(function () {
  var scenes = document.querySelectorAll('.scene');
  var total = scenes.length;
  var state = { dress: null, wig: null, bag: null, flowers: [], danced: false };

  function $(id) { return document.getElementById(id); }

  function show(n) {
    scenes.forEach(function (s) { s.hidden = s.getAttribute('data-scene') !== String(n); });
    $('stepText').textContent = '장면 ' + n + ' / ' + total;
    $('bar').style.width = (n / total * 100) + '%';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* 사람 그림(SVG) */
  function bagSvg(bag) {
    if (bag === 'handbag') return '<path d="M-52 150q0-22 14-22t14 22" fill="none" stroke="#6b3a1e" stroke-width="4"/><rect x="-58" y="148" width="40" height="30" rx="5" fill="#a0522d" stroke="#fff8" stroke-width="2"/><rect x="-42" y="158" width="8" height="6" fill="#d9b24c"/>';
    if (bag === 'pouch') return '<path d="M-50 148q-6-10-14-8M-30 148q4-10 12-8" stroke="#d94a7a" stroke-width="4" fill="none"/><path d="M-60 152q18-10 36 0l4 26q-22 8-44 0z" fill="#e8b4e8" stroke="#fff8" stroke-width="2"/><circle cx="-42" cy="150" r="5" fill="#d94a7a"/>';
    return '';
  }
  function me(dress, x, cls, bag) {
    return '<g transform="translate(' + x + ',0)"><g class="' + (cls || '') + '">' +
      '<ellipse cx="0" cy="70" rx="26" ry="30" fill="#5a3a22"/>' +
      '<circle cx="0" cy="75" r="20" fill="#f1cfaa"/>' +
      '<circle cx="-7" cy="73" r="2.5" fill="#2b1a10"/><circle cx="7" cy="73" r="2.5" fill="#2b1a10"/>' +
      '<path d="M-6 83q6 5 12 0" stroke="#a24a3a" stroke-width="2" fill="none"/>' +
      '<path d="M-22 98l22-6 22 6 18 100h-80z" fill="' + dress + '" stroke="#fff6" stroke-width="2"/>' +
      '<path d="M-14 100h28" stroke="#fff8" stroke-width="3"/>' + bagSvg(bag) + '</g></g>';
  }
  function king(wig, x, cls) {
    return '<g transform="translate(' + x + ',0)"><g class="' + (cls || '') + '">' +
      '<ellipse cx="0" cy="68" rx="30" ry="36" fill="' + wig + '" stroke="#0004" stroke-width="1"/>' +
      '<path d="M-30 70c-10 30-4 56 8 66 4-20 2-40-2-56zM30 70c10 30 4 56-8 66-4-20-2-40 2-56z" fill="' + wig + '" stroke="#0004" stroke-width="1"/>' +
      '<circle cx="0" cy="76" r="20" fill="#f1cfaa"/>' +
      '<circle cx="-7" cy="74" r="2.5" fill="#2b1a10"/><circle cx="7" cy="74" r="2.5" fill="#2b1a10"/>' +
      '<path d="M-6 84q6 5 12 0" stroke="#a24a3a" stroke-width="2" fill="none"/>' +
      '<path d="M-26 100l26-8 26 8 12 98h-76z" fill="#1f3f8f" stroke="#d9b24c" stroke-width="3"/>' +
      '<path d="M-10 98l10 20 10-20z" fill="#f4efe2"/></g></g>';
  }
  function scene(dress, wig, extra, cls, on) {
    var bag = state.bag;
    return '<svg viewBox="0 0 240 210" class="' + (cls || '') + '">' +
      '<rect width="240" height="210" fill="#7b1e2b"/>' + (extra || '') + me(dress || '#cccccc', 70, on ? 'a' : '', bag) + king(wig || '#cccccc', 170, on ? 'b' : '') + '</svg>';
  }

  function drawDress() {
    $('dressup').innerHTML = scene(state.dress, state.wig);
    var ready = state.dress && state.wig;
    $('dressMsg').hidden = !ready;
    if (ready) $('dressMsg').textContent = '완성! ' + state.dressName + ' 드레스와 ' + state.wigName + ' 가발' + (state.bag ? '과 ' + state.bagName + '까지' : '') + ', 오늘 데이트 룩이 멋져요 ✨';
    $('to3').hidden = !ready;
  }
  function pickGroup(attr, key, nameKey) {
    document.querySelectorAll('[' + attr + ']').forEach(function (b) {
      b.addEventListener('click', function () {
        document.querySelectorAll('[' + attr + ']').forEach(function (x) { x.classList.remove('done'); });
        b.classList.add('done');
        state[key] = b.getAttribute(attr);
        state[nameKey] = b.getAttribute('data-name');
        drawDress();
      });
    });
  }
  pickGroup('data-dress', 'dress', 'dressName');
  pickGroup('data-wig', 'wig', 'wigName');
  pickGroup('data-bag', 'bag', 'bagName');

  function drawBallet(on) {
    $('ballet').innerHTML = scene(state.dress || '#ff7eb6', state.wig || '#f7f7f2',
      on ? '<g class="spin"><text x="120" y="40" font-size="22" text-anchor="middle">✨ 🎵 ✨</text></g>' : '', on ? 'dance' : '', on);
  }
  $('danceBtn').addEventListener('click', function () {
    drawBallet(true);
    $('danceMsg').hidden = false;
    $('to4').hidden = false;
  });

  document.querySelectorAll('[data-f]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (!state.flowers.length) $('garden').innerHTML = '';
      state.flowers.push(b.getAttribute('data-f'));
      var s = document.createElement('span');
      s.className = 'f';
      s.textContent = b.getAttribute('data-f');
      $('garden').appendChild(s);
      b.classList.add('done');
      $('to5').hidden = false;
    });
  });

  function drawComfort() {
    $('comfort').innerHTML = '<svg viewBox="0 0 240 210"><rect width="240" height="210" fill="#2f5d34"/>' +
      me(state.dress || '#ff7eb6', 70, '', state.bag) +
      '<text class="tear" x="60" y="95" font-size="16">💧</text>' +
      king(state.wig || '#f7f7f2', 170, 'king') + '<text class="hanky" x="120" y="140" font-size="22">🤍</text>' +
      '<text class="heart" x="100" y="60" font-size="22">💗</text>' +
      '<text class="heart" x="125" y="70" font-size="22">💗</text>' +
      '<text class="heart" x="115" y="80" font-size="22">💗</text></svg>';
  }

  document.querySelectorAll('[data-fork]').forEach(function (b) {
    b.addEventListener('click', function () {
      var k = b.getAttribute('data-fork');
      ['fight', 'ignore', 'cry'].forEach(function (x) { $('f-' + x).hidden = x !== k; });
      document.querySelectorAll('[data-fork]').forEach(function (x) { x.classList.remove('done'); });
      b.classList.add('done');
      if (k === 'cry') drawComfort();
      $('to6').hidden = false;
    });
  });

  var quizBtns = document.querySelectorAll('[data-ans]');
  quizBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      var ok = b.getAttribute('data-ans') === '1';
      quizBtns.forEach(function (x) { x.disabled = true; });
      b.classList.add(ok ? 'right' : 'wrong');
      quizBtns[1].classList.add('right');
      $('quizHead').textContent = ok ? '⭕ 맞았어요!' : '❌ 아쉬워요, 다시 알아봐요!';
      $('quizResult').hidden = false;
      $('to7').hidden = false;
    });
  });

  function resetAll() {
    state = { dress: null, wig: null, bag: null, flowers: [], danced: false };
    document.querySelectorAll('#dressMsg, #danceMsg, #f-fight, #f-ignore, #f-cry, #quizResult, #to3, #to4, #to5, #to6, #to7').forEach(function (e) { e.hidden = true; });
    document.querySelectorAll('.choice').forEach(function (c) {
      c.disabled = false;
      c.classList.remove('done', 'right', 'wrong');
    });
    $('garden').innerHTML = '<span class="empty">아직 심은 꽃이 없어요</span>';
    drawDress();
    drawBallet(false);
  }

  document.querySelectorAll('[data-go]').forEach(function (b) {
    b.addEventListener('click', function () {
      var n = Number(b.getAttribute('data-go'));
      if (n === 1) resetAll();
      show(n);
    });
  });

  drawDress();
  drawBallet(false);
})();
