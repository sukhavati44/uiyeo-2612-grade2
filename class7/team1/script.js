(function () {
  var scenes = document.querySelectorAll('.scene');
  var total = scenes.length;
  var state = { dress: null, wig: null, bag: null, crown: null, crown: null, flowers: [], danced: false };

  function $(id) { return document.getElementById(id); }

  function show(n) {
    if (n !== 3) stopMusic();
    scenes.forEach(function (s) { s.hidden = s.getAttribute('data-scene') !== String(n); });
    $('stepText').textContent = '장면 ' + n + ' / ' + total;
    $('bar').style.width = (n / total * 100) + '%';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* 사람 그림(SVG) */
  function bagSvg(bag) {
    if (bag === 'ribbon') return '<path d="M-52 152q0-20 14-20t14 20" fill="none" stroke="#d94a7a" stroke-width="3"/><rect x="-58" y="150" width="36" height="28" rx="6" fill="#ff9ec4" stroke="#fff8" stroke-width="2"/><path d="M-40 158l-12-7v14zM-40 158l12-7v14z" fill="#d94a7a"/><circle cx="-40" cy="158" r="3.5" fill="#a02858"/>';
    if (bag === 'heart') return '<path d="M-52 150q0-20 14-20t14 20" fill="none" stroke="#1d4ed8" stroke-width="3"/><path d="M-40 184c-22-14-26-26-18-32 6-4 14-1 18 6 4-7 12-10 18-6 8 6 4 18-18 32z" fill="#3b82f6" stroke="#fff8" stroke-width="2"/><path d="M-50 158q4-4 7-1" stroke="#fff" stroke-width="2" fill="none"/>';
    return '';
  }
  function crownSvg(crown) {
    if (crown === 'gold') return '<path d="M-17 36l-5-20 10 8 7-14 7 14 10-8-5 20z" fill="#e8b92c" stroke="#8a6a14" stroke-width="2"/><circle cx="-5" cy="30" r="2.5" fill="#b3261e"/><circle cx="5" cy="30" r="2.5" fill="#b3261e"/>';
    if (crown === 'diamond') return '<path d="M-17 36l-5-20 10 8 7-14 7 14 10-8-5 20z" fill="#d9e4ee" stroke="#6b8ba4" stroke-width="2"/><path d="M0 22l5 6-5 6-5-6z" fill="#8fe3ff" stroke="#2b8fb8" stroke-width="1.5"/><circle cx="-10" cy="30" r="2" fill="#8fe3ff"/><circle cx="10" cy="30" r="2" fill="#8fe3ff"/>';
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
  function king(wig, x, cls, crown) {
    return '<g transform="translate(' + x + ',0)"><g class="' + (cls || '') + '">' +
      '<ellipse cx="0" cy="68" rx="30" ry="36" fill="' + wig + '" stroke="#0004" stroke-width="1"/>' +
      '<path d="M-30 70c-10 30-4 56 8 66 4-20 2-40-2-56zM30 70c10 30 4 56-8 66-4-20-2-40 2-56z" fill="' + wig + '" stroke="#0004" stroke-width="1"/>' +
      '<circle cx="0" cy="76" r="20" fill="#f1cfaa"/>' +
      '<circle cx="-7" cy="74" r="2.5" fill="#2b1a10"/><circle cx="7" cy="74" r="2.5" fill="#2b1a10"/>' +
      '<path d="M-6 84q6 5 12 0" stroke="#a24a3a" stroke-width="2" fill="none"/>' +
      '<path d="M-26 100l26-8 26 8 12 98h-76z" fill="#14235c" stroke="#d9b24c" stroke-width="3"/>' +
      '<path d="M-10 98l10 20 10-20z" fill="#f4efe2"/><circle cx="0" cy="140" r="2.5" fill="#d9b24c"/><circle cx="0" cy="158" r="2.5" fill="#d9b24c"/><circle cx="0" cy="176" r="2.5" fill="#d9b24c"/>' +
      crownSvg(crown) + '</g></g>';
  }
  function scene(dress, wig, extra, cls, on) {
    var bag = state.bag;
    return '<svg viewBox="0 0 240 210" class="' + (cls || '') + '">' +
      '<rect width="240" height="210" fill="#7b1e2b"/>' + (extra || '') + me(dress || '#cccccc', 70, on ? 'a' : '', bag) + king(wig || '#cccccc', 170, on ? 'b' : '', state.crown) + '</svg>';
  }

  function drawDress() {
    $('dressup').innerHTML = scene(state.dress, state.wig);
    var ready = state.dress && state.wig;
    $('dressMsg').hidden = !ready;
    if (ready) $('dressMsg').textContent = '완성! 나: ' + state.dressName + ' 드레스' + (state.bag ? ', ' + state.bagName : '') + ' / 루이 14세: 남색 왕자복, ' + state.wigName + ' 가발' + (state.crown ? ', ' + state.crownName : '') + ' ✨';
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
  pickGroup('data-crown', 'crown', 'crownName');

  function drawBallet(on) {
    $('ballet').innerHTML = scene(state.dress || '#ff7eb6', state.wig || '#f7f7f2',
      on ? '<g class="spin"><text x="120" y="40" font-size="22" text-anchor="middle">✨ 🎵 ✨</text></g>' : '', on ? 'dance' : '', on);
  }
  /* 직접 합성한 클래식 (저작권 만료 곡, 단순 편곡). [음높이(Hz), 박] */
  var N = { C4:261.6, D4:293.7, E4:329.6, G4:392, A4:440, B4:493.9, C5:523.3, D5:587.3, E5:659.3, Ds5:622.3, Fs5:740, G5:784, Gs4:415.3 };
  var pieces = {
    elise: { tempo: 0.2, notes: [
      ['E5',1],['Ds5',1],['E5',1],['Ds5',1],['E5',1],['B4',1],['D5',1],['C5',1],['A4',3],
      ['C4',1],['E4',1],['A4',1],['B4',3],['E4',1],['Gs4',1],['B4',1],['C5',3],
      ['E4',1],['E5',1],['Ds5',1],['E5',1],['Ds5',1],['E5',1],['B4',1],['D5',1],['C5',1],['A4',3],
      ['C4',1],['E4',1],['A4',1],['B4',3],['E4',1],['C5',1],['B4',1],['A4',4]] },
    minuet: { tempo: 0.27, notes: [
      ['D5',2],['G4',1],['A4',1],['B4',1],['C5',1],['D5',2],['G4',2],['G4',2],
      ['E5',2],['C5',1],['D5',1],['E5',1],['Fs5',1],['G5',2],['G4',2],['G4',2],
      ['C5',2],['D5',1],['C5',1],['B4',1],['A4',1],['B4',2],['C5',1],['B4',1],['A4',1],['G4',1],
      ['Fs5',2],['G4',1],['A4',1],['B4',1],['G4',1],['B4',4]] }
  };
  var audio = null, loopTimer = null;
  function stopMusic() {
    if (loopTimer) { clearTimeout(loopTimer); loopTimer = null; }
    if (audio) { try { audio.close(); } catch (e) {} audio = null; }
  }
  function playMusic(key) {
    stopMusic();
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    try {
      audio = new AC();
      var ctx = audio, p = pieces[key], t = ctx.currentTime + 0.1;
      var total = 0;
      p.notes.forEach(function (n) {
        var dur = n[1] * p.tempo, o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'triangle'; o.frequency.value = N[n[0]];
        g.gain.setValueAtTime(0, t + total);
        g.gain.linearRampToValueAtTime(0.25, t + total + 0.02);
        g.gain.exponentialRampToValueAtTime(0.001, t + total + dur * 0.95);
        o.connect(g); g.connect(ctx.destination);
        o.start(t + total); o.stop(t + total + dur);
        total += dur;
      });
      loopTimer = setTimeout(function () { if (audio === ctx) playMusic(key); }, (total + 0.6) * 1000);
      return true;
    } catch (e) { return false; }
  }

  document.querySelectorAll('[data-music]').forEach(function (b) {
    b.addEventListener('click', function () {
      document.querySelectorAll('[data-music]').forEach(function (x) { x.classList.remove('done'); });
      b.classList.add('done');
      drawBallet(true);
      var ok = playMusic(b.getAttribute('data-music'));
      $('stopBtn').hidden = false;
      $('danceMsg').hidden = false;
      $('danceMsg').textContent = (ok ? '음악에 맞춰 ' : '소리는 나지 않지만 ') + '둘은 빙글빙글 발레를 췄어. 거울의 방에 박수 소리가 가득했지! 👏';
      $('to4').hidden = false;
    });
  });
  $('stopBtn').addEventListener('click', function () {
    stopMusic();
    drawBallet(false);
    document.querySelectorAll('[data-music]').forEach(function (x) { x.classList.remove('done'); });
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
      king(state.wig || '#f7f7f2', 170, 'king', state.crown) + '<text class="hanky" x="120" y="140" font-size="22">🤍</text>' +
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
    stopMusic();
    $('stopBtn').hidden = true;
    state = { dress: null, wig: null, bag: null, crown: null, flowers: [], danced: false };
    document.querySelectorAll('#dressMsg, #danceMsg, #stopBtn, #f-fight, #f-ignore, #f-cry, #quizResult, #to3, #to4, #to5, #to6, #to7').forEach(function (e) { e.hidden = true; });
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
