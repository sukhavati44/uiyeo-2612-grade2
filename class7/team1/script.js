(function () {
  var scenes = document.querySelectorAll('.scene');
  var total = scenes.length;
  var seen = {};

  function show(n) {
    scenes.forEach(function (s) { s.hidden = s.getAttribute('data-scene') !== String(n); });
    document.getElementById('stepText').textContent = '장면 ' + n + ' / ' + total;
    document.getElementById('bar').style.width = (n / total * 100) + '%';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  document.querySelectorAll('[data-go]').forEach(function (b) {
    b.addEventListener('click', function () {
      var n = Number(b.getAttribute('data-go'));
      if (n === 1) resetAll();
      show(n);
    });
  });

  document.querySelectorAll('[data-pick]').forEach(function (b) {
    b.addEventListener('click', function () {
      var k = b.getAttribute('data-pick');
      document.getElementById('r-' + k).hidden = false;
      b.classList.add('done');
      seen[k] = true;
      document.getElementById('hint2').hidden = false;
      if (Object.keys(seen).length >= 1) document.getElementById('to3').hidden = false;
    });
  });

  document.querySelectorAll('[data-story]').forEach(function (b) {
    b.addEventListener('click', function () {
      document.querySelectorAll('[id^="s-"]').forEach(function (e) { e.hidden = true; });
      document.getElementById('s-' + b.getAttribute('data-story')).hidden = false;
      document.getElementById('to4').hidden = false;
    });
  });

  var quizBtns = document.querySelectorAll('[data-ans]');
  quizBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      var ok = b.getAttribute('data-ans') === '1';
      quizBtns.forEach(function (x) { x.disabled = true; });
      b.classList.add(ok ? 'right' : 'wrong');
      quizBtns[1].classList.add('right');
      document.getElementById('quizHead').textContent = ok ? '⭕ 맞았어요!' : '❌ 아쉬워요, 다시 알아봐요!';
      document.getElementById('quizResult').hidden = false;
      document.getElementById('to6').hidden = false;
    });
  });


  var rounds = [
    { say: '베르사유 거울의 방에서 루이 14세가 당신을 보고 걸음을 멈췄어. "처음 보는 얼굴이구려. 그대는 이 궁전이 마음에 드시오?"',
      opts: [
        ['🪞 "거울이 태양처럼 빛나서 눈이 부셔요, 폐하."', 2, '왕이 흡족해 웃었어. "태양이라니, 내 별명을 아는군!"'],
        ['😅 "너무 커서 길을 잃었어요."', 1, '왕이 껄껄 웃었어. "솔직하구려. 내가 안내해 주겠소."'],
        ['🙈 아무 말도 못 하고 고개만 숙인다', 0, '왕이 어색하게 헛기침을 했어. "...수줍음이 많구려."']
      ] },
    { say: '왕이 손을 내밀었어. "곧 무도회가 열리오. 나와 함께 춤을 추겠소?"',
      opts: [
        ['💃 우아하게 손을 잡고 춤을 춘다', 2, '둘의 춤에 모두가 박수를 보냈어. 왕의 가발이 살짝 흔들려 둘 다 웃음이 터졌어!'],
        ['🌳 춤 대신 정원 산책을 청한다', 1, '왕이 반가워했어. "정원은 내 자랑이오!" 분수 앞에서 한참 이야기를 나눴어.'],
        ['🙅 "춤은 못 춰요."라고 거절한다', 0, '왕이 잠깐 놀라더니 말했어. "정직한 거절도 용기요. 다음엔 가르쳐 주겠소."']
      ] },
    { say: '밤이 깊었어. 왕이 작은 선물을 건넸어. "오늘 일을 기억해 줄 수 있겠소?"',
      opts: [
        ['🌹 꽃을 받으며 "오늘을 일기에 쓸게요."라고 답한다', 2, '왕이 미소 지었어. "나도 오늘을 기억하겠소."'],
        ['🎁 "저도 선물을 드리고 싶어요."라고 말한다', 1, '왕이 감동했어. "마음이 고맙구려."'],
        ['🥱 "졸려요, 집에 갈래요."라고 말한다', 0, '왕이 웃으며 마차를 불러 주었어. "잘 가시오, 다음에 또 봅시다."']
      ] }
  ];
  var endings = [
    [5, '💖 가상 결말: 궁정의 가장 빛나는 한 쌍', '무도회의 모든 사람이 두 사람을 부러워했어. 왕은 당신을 "나의 작은 태양"이라 불렀대. (물론 지어낸 이야기!)'],
    [3, '🌹 가상 결말: 다정한 친구 이상', '왕과 당신은 편지를 주고받게 되었어. 다음 만남이 기다려지는 사이가 되었어.'],
    [0, '🌙 가상 결말: 아쉬운 첫 만남', '이번엔 어색했지만 괜찮아. 다른 선택을 하면 이야기가 달라질 거야!']
  ];
  var heart = 0, round = 0;

  function startLove() {
    heart = 0; round = 0;
    var e = document.getElementById('loveEnd');
    if (e) e.hidden = true;
    renderRound();
  }

  function renderRound() {
    var stage = document.getElementById('loveStage');
    document.getElementById('heart').textContent = heart;
    stage.innerHTML = '';
    if (round >= rounds.length) { finishLove(); return; }
    var r = rounds[round];
    var p = document.createElement('p');
    p.textContent = r.say;
    stage.appendChild(p);
    var box = document.createElement('div');
    box.className = 'choices';
    r.opts.forEach(function (o) {
      var b = document.createElement('button');
      b.className = 'choice';
      b.textContent = o[0];
      b.addEventListener('click', function () {
        heart += o[1];
        document.getElementById('heart').textContent = heart;
        box.querySelectorAll('button').forEach(function (x) { x.disabled = true; });
        b.classList.add('done');
        var res = document.createElement('div');
        res.className = 'result';
        res.textContent = o[2];
        stage.appendChild(res);
        var nx = document.createElement('button');
        nx.className = 'next';
        nx.textContent = round + 1 < rounds.length ? '다음 이야기 →' : '결말 보기 →';
        nx.addEventListener('click', function () { round++; renderRound(); });
        stage.appendChild(nx);
      });
      box.appendChild(b);
    });
    stage.appendChild(box);
  }

  function finishLove() {
    var end = endings.filter(function (x) { return heart >= x[0]; })[0];
    document.getElementById('loveEndHead').textContent = end[1];
    document.getElementById('loveEndText').textContent = end[2];
    document.getElementById('loveEnd').hidden = false;
    document.getElementById('to5').hidden = false;
  }

  document.getElementById('loveRetry').addEventListener('click', function () {
    document.getElementById('to5').hidden = true;
    startLove();
  });
  startLove();

  function resetAll() {
    seen = {};
    startLove();
    document.querySelectorAll('.result, #hint2, #to3, #to4, #to5, #to6').forEach(function (e) { e.hidden = true; });
    document.querySelectorAll('.choice').forEach(function (c) {
      c.disabled = false;
      c.classList.remove('done', 'right', 'wrong');
    });
  }
})();
