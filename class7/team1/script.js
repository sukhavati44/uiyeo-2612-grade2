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
      document.getElementById('to5').hidden = false;
    });
  });

  function resetAll() {
    seen = {};
    document.querySelectorAll('.result, #hint2, #to3, #to4, #to5').forEach(function (e) { e.hidden = true; });
    document.querySelectorAll('.choice').forEach(function (c) {
      c.disabled = false;
      c.classList.remove('done', 'right', 'wrong');
    });
  }
})();
