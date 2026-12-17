(function () {
  var scenes = document.querySelectorAll('.scene');
  var total = scenes.length;
  var state = { dress: null, wig: null, bag: null, crown: null, ballet: false, flowers: [], danced: false };

  function $(id) { return document.getElementById(id); }

  function show(n) {
    if (n !== 3) stopMusic();
    if (n === 5) startWalk();
    scenes.forEach(function (s) { s.hidden = s.getAttribute('data-scene') !== String(n); });
    $('stepText').textContent = '장면 ' + n + ' / ' + total;
    $('bar').style.width = (n / total * 100) + '%';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  var ME_X = 64, KING_X = 178;
  function pair(opts) {
    opts = opts || {};
    return Art.me({ dress: state.dress || '#cccccc', bag: state.bag, ballet: opts.ballet, x: ME_X, cls: opts.a }) +
      Art.king({ wig: state.wig || '#cccccc', crown: state.crown, x: KING_X, cls: opts.b });
  }

  function drawDress() {
    $('dressup').innerHTML = '<svg viewBox="0 0 240 210">' + Art.palaceBg(240) + pair() + '</svg>';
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

  var CURT = '<g class="curt l"><rect width="122" height="210" fill="#a3202b"/><path d="M20 0V210M45 0V210M70 0V210M95 0V210" stroke="#7a1520" stroke-width="3"/><rect x="118" width="4" height="210" fill="#e8b92c"/></g>' +
    '<g class="curt r"><rect x="118" width="122" height="210" fill="#a3202b"/><path d="M144 0V210M169 0V210M194 0V210M219 0V210" stroke="#7a1520" stroke-width="3"/><rect x="118" width="4" height="210" fill="#e8b92c"/></g>';
  function drawBallet(on) {
    if (!$('bsvg')) {
      $('ballet').innerHTML = '<svg id="bsvg" viewBox="0 0 240 210">' + Art.palaceBg(240) + '<g id="chars"></g><text class="notes" x="120" y="46" font-size="20" text-anchor="middle" opacity="0">🎵 ✨ 🎶</text>' + CURT + '</svg>';
    }
    $('chars').innerHTML = pair({ ballet: state.ballet, a: on ? 'a' : '', b: on ? 'b' : '' });
    $('bsvg').classList.toggle('dance', !!on);
  }
  $('changeBtn').addEventListener('click', function () {
    var btn = $('changeBtn');
    btn.disabled = true;
    $('bsvg').classList.add('closed');
    $('danceMsg').hidden = false;
    $('danceMsg').textContent = '🎭 무대 커튼이 닫혔어요. 갈아입는 중…';
    setTimeout(function () { state.ballet = true; drawBallet(false); }, 1200);
    setTimeout(function () {
      $('bsvg').classList.remove('closed');
      $('danceMsg').textContent = '짜잔! 예쁜 발레복으로 갈아입었어요 🩰 이제 음악을 골라 보세요.';
      $('musicBox').hidden = false;
    }, 1900);
  });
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
      $('danceMsg').textContent = (ok ? '음악에 맞춰 ' : '소리는 나지 않지만 ') + '발레복을 입은 내가 왕과 함께 빙글빙글 춤을 췄어. 박수 소리가 가득했지! 👏';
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
      var sp = document.createElement('span');
      sp.className = 'f';
      sp.textContent = b.getAttribute('data-f');
      $('garden').appendChild(sp);
      b.classList.add('done');
      $('finishGarden').hidden = false;
      if (!$('showcase').hidden) drawGarden();
    });
  });
  function drawGarden() {
    $('gardenArt').innerHTML = Art.gardenArt(state.flowers);
    var names = {}, order = [];
    document.querySelectorAll('[data-f]').forEach(function (b) { names[b.getAttribute('data-f')] = b.getAttribute('data-n'); });
    var cnt = {};
    state.flowers.forEach(function (f) { if (!cnt[f]) { cnt[f] = 0; order.push(f); } cnt[f]++; });
    $('gardenCap').textContent = '🖼 나의 정원 작품 · 심은 꽃: ' + order.map(function (f) { return f + ' ' + names[f] + ' ×' + cnt[f]; }).join(', ');
  }
  $('finishGarden').addEventListener('click', function () {
    drawGarden();
    $('showcase').hidden = false;
    $('to5').hidden = false;
    $('showcase').scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  /* 정원 산책 → 다른 애인 만나기 애니메이션 */
  var walkTimer = null;
  function fig(str) { return '<g transform="translate(0,36) scale(.82)">' + str + '</g>'; }
  function startWalk() {
    if (walkTimer) clearTimeout(walkTimer);
    $('fork').hidden = true; $('forkQ').hidden = true;
    $('walkMsg').textContent = '정원을 함께 걷는 중… 🌿';
    $('walk').innerHTML = '<svg viewBox="0 0 320 210">' + Art.gardenBg(320) +
      '<g class="wk-l">' +
        fig(Art.me({ dress: state.dress || '#ff7eb6', bag: state.bag, x: 82, cls: 'bob' }) + Art.king({ wig: state.wig || '#f7f7f2', crown: state.crown, x: 188, cls: 'bob' })) +
      '</g><g class="wk-r">' + fig(Art.other({ x: 316, cls: 'bob' })) + '</g>' +
      '<text class="bang" x="262" y="62" font-size="28">❗</text></svg>';
    walkTimer = setTimeout(function () {
      $('walkMsg').textContent = '앗! 왕 곁에서 낯선 사람(다른 애인)을 발견했어요. (가상 이야기)';
      $('forkQ').hidden = false;
      $('fork').hidden = false;
    }, 3600);
  }

  function drawComfort() {
    $('comfort').innerHTML = '<svg viewBox="0 0 240 210">' + Art.gardenBg(240) +
      Art.me({ dress: state.dress || '#ff7eb6', bag: state.bag, x: ME_X }) +
      '<text class="tear" x="46" y="86" font-size="16">💧</text>' +
      Art.king({ wig: state.wig || '#f7f7f2', crown: state.crown, x: KING_X, cls: 'king' }) + '<text class="hanky" x="112" y="150" font-size="22">🤍</text>' +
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
    $('musicBox').hidden = true;
    $('changeBtn').disabled = false;
    if (walkTimer) clearTimeout(walkTimer);
    $('bsvg') && $('bsvg').remove();
    $('showcase').hidden = true; $('finishGarden').hidden = true;
    state = { dress: null, wig: null, bag: null, crown: null, ballet: false, flowers: [], danced: false };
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
