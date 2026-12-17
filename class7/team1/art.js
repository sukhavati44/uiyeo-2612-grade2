/* 인라인 SVG 삽화 (외부 이미지 없음) */
window.Art = (function () {
  var SKIN = '#f6d2b0', GOLD = '#e8b92c', GOLD_D = '#b98a1f';
  function g(x, cls, body) {
    return '<g transform="translate(' + x + ',0)"><g class="' + (cls || '') + '">' + body + '</g></g>';
  }

  function bag(b) {
    if (b === 'ribbon') return '<path d="M-52 152q0-20 14-20t14 20" fill="none" stroke="#d94a7a" stroke-width="3"/><rect x="-58" y="150" width="36" height="28" rx="6" fill="#ff9ec4" stroke="#fff" stroke-width="2"/><path d="M-40 158l-12-7v14zM-40 158l12-7v14z" fill="#d94a7a"/><circle cx="-40" cy="158" r="3.5" fill="#a02858"/>';
    if (b === 'heart') return '<path d="M-52 150q0-20 14-20t14 20" fill="none" stroke="#1d4ed8" stroke-width="3"/><path d="M-40 184c-22-14-26-26-18-32 6-4 14-1 18 6 4-7 12-10 18-6 8 6 4 18-18 32z" fill="#3b82f6" stroke="#fff" stroke-width="2"/><path d="M-50 158q4-4 7-1" stroke="#fff" stroke-width="2" fill="none"/><circle cx="-30" cy="162" r="2" fill="#bcd7ff"/>';
    return '';
  }

  function crown(c) {
    if (c === 'gold') return '<path d="M-17 36l-5-20 10 8 7-14 7 14 10-8-5 20z" fill="' + GOLD + '" stroke="#8a6a14" stroke-width="2"/><circle cx="-5" cy="30" r="2.5" fill="#b3261e"/><circle cx="5" cy="30" r="2.5" fill="#b3261e"/>';
    if (c === 'diamond') return '<path d="M-17 36l-5-20 10 8 7-14 7 14 10-8-5 20z" fill="#d9e4ee" stroke="#6b8ba4" stroke-width="2"/><path d="M0 22l5 6-5 6-5-6z" fill="#8fe3ff" stroke="#2b8fb8" stroke-width="1.5"/><circle cx="-10" cy="30" r="2" fill="#8fe3ff"/><circle cx="10" cy="30" r="2" fill="#8fe3ff"/>';
    return '';
  }

  /* 여자 캐릭터: 진짜 드레스 / 발레복 */
  function me(o) {
    var D = o.dress || '#cccccc', H = o.hair || '#5a3a22', s = '';
    s += '<path d="M-23 60c-6 34-2 58 6 72h34c8-14 12-38 6-72z" fill="' + H + '"/>';
    if (o.ballet) {
      // 발레복: 튜튜 + 레오타드 + 토슈즈
      s += '<path d="M-8 140V190M8 140V190" stroke="#f9cfc6" stroke-width="9" stroke-linecap="round"/>';
      s += '<ellipse cx="-8" cy="195" rx="7" ry="4" fill="#ffb3c7"/><ellipse cx="8" cy="195" rx="7" ry="4" fill="#ffb3c7"/>';
      s += '<path d="M-8 178l-5 17M8 178l5 17" stroke="#ff7fa6" stroke-width="1.5"/>';
      s += '<path d="M-14 100Q-38 98 -42 76" stroke="' + SKIN + '" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M14 100Q38 98 42 76" stroke="' + SKIN + '" stroke-width="6" fill="none" stroke-linecap="round"/>';
      s += '<path d="M-14 95Q0 103 14 95L17 126H-17Z" fill="' + D + '"/><path d="M-14 95Q0 108 14 95" fill="' + SKIN + '"/><path d="M-14 95Q0 108 14 95" fill="none" stroke="#fff" stroke-width="2"/>';
      s += '<ellipse cx="0" cy="138" rx="50" ry="11" fill="' + D + '" opacity=".55"/><ellipse cx="0" cy="133" rx="45" ry="10" fill="#fff" opacity=".35"/><ellipse cx="0" cy="130" rx="40" ry="9" fill="' + D + '" opacity=".85"/><ellipse cx="0" cy="127" rx="34" ry="7" fill="' + D + '"/>';
      s += '<path d="M-44 134q6 6 12 0t12 0t12 0t12 0t12 0t12 0t12 0" fill="none" stroke="#fff" stroke-width="2" opacity=".8"/>';
      s += '<circle cx="-24" cy="132" r="1.8" fill="#fff"/><circle cx="-8" cy="136" r="1.8" fill="#fff"/><circle cx="12" cy="133" r="1.8" fill="#fff"/><circle cx="28" cy="130" r="1.8" fill="#fff"/>';
      s += '<rect x="-17" y="122" width="34" height="4" rx="2" fill="#fff" opacity=".8"/>';
    } else {
      // 드레스: 종 모양 치마, 주름, 레이스 단, 허리 리본
      s += '<path d="M-20 120C-34 150-52 178-64 200H64C52 178 34 150 20 120Z" fill="' + D + '"/>';
      s += '<path d="M-20 120C-10 150-12 178-16 200H16C12 178 10 150 20 120Z" fill="#fff" opacity=".2"/>';
      s += '<path d="M-14 124Q-26 160 -46 200M-6 124Q-10 160 -26 200M0 124V200M6 124Q10 160 26 200M14 124Q26 160 46 200" stroke="#000" stroke-width="1.5" fill="none" opacity=".14"/>';
      s += '<path d="M-56 178Q0 192 56 178" stroke="' + GOLD + '" stroke-width="3" fill="none"/>';
      s += '<path d="M-64 200q8-9 16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0" fill="none" stroke="#fff" stroke-width="3.5"/>';
      s += '<circle cx="-30" cy="170" r="3" fill="#fff" opacity=".8"/><circle cx="26" cy="160" r="3" fill="#fff" opacity=".8"/><circle cx="2" cy="184" r="3" fill="#fff" opacity=".8"/>';
      s += (o.bag ? '<path d="M-22 106Q-38 118 -38 136" stroke="' + SKIN + '" stroke-width="6" fill="none" stroke-linecap="round"/>' : '<path d="M-22 106Q-28 122 -26 138" stroke="' + SKIN + '" stroke-width="6" fill="none" stroke-linecap="round"/>');
      s += '<path d="M22 106Q28 122 26 138" stroke="' + SKIN + '" stroke-width="6" fill="none" stroke-linecap="round"/>';
      s += '<path d="M-16 94Q0 100 16 94L21 122H-21Z" fill="' + D + '"/>';
      s += '<path d="M-16 94Q0 110 16 94" fill="' + SKIN + '"/><path d="M-16 94Q0 110 16 94" fill="none" stroke="#fff" stroke-width="2.5"/>';
      s += '<circle cx="-20" cy="100" r="8" fill="' + D + '"/><circle cx="20" cy="100" r="8" fill="' + D + '"/><circle cx="-20" cy="100" r="8" fill="#fff" opacity=".18"/><circle cx="20" cy="100" r="8" fill="#fff" opacity=".18"/>';
      s += '<rect x="-21" y="117" width="42" height="6" rx="3" fill="' + GOLD + '"/><path d="M0 120l-11-7v14zM0 120l11-7v14z" fill="' + GOLD + '"/><circle cx="0" cy="120" r="3" fill="' + GOLD_D + '"/>';
      s += bag(o.bag);
      if (o.bag) s += '<circle cx="-38" cy="135" r="4" fill="' + SKIN + '"/>';
    }
    // 머리
    s += '<rect x="-4" y="90" width="8" height="10" fill="' + SKIN + '"/>';
    s += '<circle cx="0" cy="75" r="19" fill="' + SKIN + '"/>';
    s += '<path d="M-21 74C-23 46 23 46 21 74C14 62-14 62-21 74Z" fill="' + H + '"/>';
    s += '<circle cx="0" cy="49" r="9" fill="' + H + '"/><path d="M0 54l-10-6v12zM0 54l10-6v12z" fill="#ff6fa5"/><circle cx="0" cy="54" r="2.5" fill="#d94a7a"/>';
    s += '<ellipse cx="-7" cy="77" rx="2.6" ry="3.2" fill="#2b1a10"/><ellipse cx="7" cy="77" rx="2.6" ry="3.2" fill="#2b1a10"/><circle cx="-6" cy="76" r="1" fill="#fff"/><circle cx="8" cy="76" r="1" fill="#fff"/>';
    s += '<path d="M-11 74l-2-2M11 74l2-2" stroke="#2b1a10" stroke-width="1.4"/>';
    s += '<circle cx="-12" cy="84" r="3.6" fill="#ff8fa3" opacity=".5"/><circle cx="12" cy="84" r="3.6" fill="#ff8fa3" opacity=".5"/>';
    s += '<path d="M-5 85q5 4 10 0" stroke="#b34a5a" stroke-width="2" fill="none" stroke-linecap="round"/>';
    s += '<circle cx="-19" cy="82" r="2" fill="' + GOLD + '"/><circle cx="19" cy="82" r="2" fill="' + GOLD + '"/>';
    return g(o.x, o.cls, s);
  }

  /* 루이 14세 (왕자복) */
  function king(o) {
    var W = o.wig || '#cccccc', s = '';
    var ws = ' fill="' + W + '" stroke="#0003" stroke-width="1"';
    s += '<path d="M-34 60C-48 100-44 136-30 150H30C44 136 48 100 34 60Z"' + ws + '/>';
    [[-38, 92], [-40, 112], [-36, 132], [38, 92], [40, 112], [36, 132]].forEach(function (p) {
      s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="9"' + ws + '/>';
    });
    s += '<ellipse cx="0" cy="56" rx="32" ry="24"' + ws + '/>';
    [[-21, 40], [0, 35], [21, 40]].forEach(function (p) { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="10"' + ws + '/>'; });
    // 코트
    s += '<path d="M-28 98L0 92 28 98 34 142 46 200H-46L-34 142Z" fill="#14235c" stroke="' + GOLD + '" stroke-width="2.5"/>';
    s += '<path d="M-12 98L-8 200M12 98L8 200" stroke="' + GOLD + '" stroke-width="2" opacity=".85"/>';
    s += '<path d="M-26 101L26 152" stroke="#b3261e" stroke-width="8"/><path d="M-26 99L26 150M-26 103L26 154" stroke="' + GOLD + '" stroke-width="1.5"/>';
    s += '<rect x="-33" y="141" width="66" height="5" fill="' + GOLD + '"/><circle cx="0" cy="143" r="4" fill="#b3261e" stroke="' + GOLD_D + '"/>';
    [160, 174, 188].forEach(function (y) { s += '<circle cx="0" cy="' + y + '" r="2.6" fill="' + GOLD + '"/>'; });
    s += '<path d="M-30 102Q-44 130 -40 156M30 102Q44 130 40 156" stroke="#14235c" stroke-width="11" fill="none" stroke-linecap="round"/>';
    s += '<circle cx="-40" cy="158" r="6.5" fill="#fff"/><circle cx="40" cy="158" r="6.5" fill="#fff"/><circle cx="-40" cy="164" r="4" fill="' + SKIN + '"/><circle cx="40" cy="164" r="4" fill="' + SKIN + '"/>';
    s += '<ellipse cx="-29" cy="100" rx="10" ry="5" fill="' + GOLD + '"/><ellipse cx="29" cy="100" rx="10" ry="5" fill="' + GOLD + '"/>';
    // 얼굴 + 가발 앞머리
    s += '<rect x="-4" y="90" width="8" height="8" fill="' + SKIN + '"/>';
    s += '<circle cx="0" cy="76" r="19" fill="' + SKIN + '"/>';
    s += '<path d="M-21 72Q-9 58 0 67Q9 58 21 72Q12 50 0 50Q-12 50 -21 72Z"' + ws + '/>';
    s += '<ellipse cx="-7" cy="77" rx="2.4" ry="3" fill="#2b1a10"/><ellipse cx="7" cy="77" rx="2.4" ry="3" fill="#2b1a10"/><circle cx="-6" cy="76" r="1" fill="#fff"/><circle cx="8" cy="76" r="1" fill="#fff"/>';
    s += '<path d="M-11 71q4-3 8 0M3 71q4-3 8 0" stroke="#4a2f1f" stroke-width="1.6" fill="none"/>';
    s += '<circle cx="-12" cy="84" r="3.2" fill="#ff8fa3" opacity=".4"/><circle cx="12" cy="84" r="3.2" fill="#ff8fa3" opacity=".4"/>';
    s += '<path d="M-9 83Q-4 80 0 83Q4 80 9 83" stroke="#4a2f1f" stroke-width="2" fill="none"/><path d="M-4 88q4 3 8 0" stroke="#b34a5a" stroke-width="1.8" fill="none" stroke-linecap="round"/>';
    // 레이스 장식
    s += '<path d="M-12 96L0 128L12 96Q0 103 -12 96Z" fill="#fff" stroke="#cfc6b0"/><path d="M-9 104l4 4M-5 100l6 8M5 100l-6 8M9 104l-4 4" stroke="#d8d0bb" stroke-width="1"/>';
    s += crown(o.crown);
    return g(o.x, o.cls, s);
  }

  function other(o) {
    return me({ dress: '#9b7bd6', hair: '#c2571a', x: o.x, cls: o.cls });
  }

  /* 배경 */
  function twinkle(x, y, d) { return '<text class="tw" style="animation-delay:' + d + 's" x="' + x + '" y="' + y + '" font-size="10">✨</text>'; }

  function palaceBg(w) {
    var s = '<rect width="' + w + '" height="210" fill="#f8dd82"/>';
    s += '<rect y="120" width="' + w + '" height="60" fill="#f0c95c"/>';
    var i, wins = [w * 0.12, w * 0.5, w * 0.88];
    wins.forEach(function (x) {
      s += '<path d="M' + (x - 15) + ' 150V70a15 15 0 0 1 30 0V150z" fill="#fff6c9" stroke="' + GOLD_D + '" stroke-width="3"/><path d="M' + x + ' 55V150M' + (x - 15) + ' 100H' + (x + 15) + '" stroke="#d9a93a" stroke-width="2"/>';
    });
    [0, w - 16].forEach(function (x) {
      s += '<rect x="' + x + '" y="26" width="16" height="150" fill="#e8bd4a" stroke="' + GOLD_D + '" stroke-width="2"/><rect x="' + (x - 3) + '" y="26" width="22" height="8" fill="' + GOLD + '" stroke="' + GOLD_D + '"/><path d="M' + (x + 5) + ' 34V176M' + (x + 11) + ' 34V176" stroke="' + GOLD_D + '" stroke-width="1" opacity=".6"/>';
    });
    for (i = 0; i < Math.ceil(w / 20); i++) {
      s += '<rect x="' + (i * 20) + '" y="178" width="20" height="16" fill="' + (i % 2 ? '#fff3c4' : '#d9a93a') + '"/><rect x="' + (i * 20) + '" y="194" width="20" height="16" fill="' + (i % 2 ? '#d9a93a' : '#fff3c4') + '"/>';
    }
    s += '<path d="M0 0h' + w + 'v22';
    for (i = 0; i < w / 40; i++) s += 'q-20 16-40 0';
    s += 'z" fill="#a3202b"/>';
    s += '<path d="M0 22';
    for (i = 0; i < w / 40; i++) s += 'q20 16 40 0';
    s += '" fill="none" stroke="' + GOLD + '" stroke-width="3"/>';
    var cx = w / 2;
    s += '<path d="M' + cx + ' 22V40" stroke="' + GOLD_D + '" stroke-width="2"/><circle cx="' + cx + '" cy="42" r="5" fill="' + GOLD + '"/><path d="M' + (cx - 16) + ' 46h32l-6 9h-20z" fill="' + GOLD + '" stroke="' + GOLD_D + '"/>';
    s += '<circle cx="' + (cx - 14) + '" cy="44" r="2.5" fill="#fff3a0"/><circle cx="' + (cx + 14) + '" cy="44" r="2.5" fill="#fff3a0"/>';
    s += twinkle(cx - 30, 52, 0) + twinkle(cx + 26, 58, .7) + twinkle(w * 0.3, 90, 1.3) + twinkle(w * 0.72, 100, .4);
    return s;
  }

  function gardenBg(w) {
    var s = '<rect width="' + w + '" height="210" fill="#ffe9a8"/>';
    s += '<rect y="52" width="' + w + '" height="76" fill="#f2c24f" stroke="' + GOLD_D + '" stroke-width="2"/>';
    var i;
    for (i = 0; i < Math.floor(w / 26); i++) {
      s += '<path d="M' + (10 + i * 26) + ' 118V80a7 7 0 0 1 14 0V118z" fill="#fff6c9" stroke="' + GOLD_D + '" stroke-width="1.5"/>';
    }
    s += '<path d="M' + (w / 2 - 34) + ' 52a34 34 0 0 1 68 0z" fill="' + GOLD + '" stroke="' + GOLD_D + '" stroke-width="2"/><path d="M' + (w / 2) + ' 18V8l10 4-10 4" fill="#b3261e"/>';
    s += '<rect y="124" width="' + w + '" height="26" fill="#3f8f4a"/>';
    for (i = 0; i < w / 14; i++) s += '<circle cx="' + (i * 14 + 7) + '" cy="124" r="8" fill="#3f8f4a"/>';
    s += '<rect y="150" width="' + w + '" height="60" fill="#79c36a"/>';
    s += '<path d="M' + (w * 0.2) + ' 210L' + (w * 0.42) + ' 150H' + (w * 0.58) + 'L' + (w * 0.8) + ' 210z" fill="#f3dca0"/>';
    var fl = ['🌷', '🌼', '🌹'];
    for (i = 0; i < 8; i++) s += '<text x="' + (8 + i * (w / 8)) + '" y="' + (i % 2 ? 166 : 182) + '" font-size="11">' + fl[i % 3] + '</text>';
    s += twinkle(30, 40, 0) + twinkle(w - 40, 36, .8);
    return s;
  }

  /* 정원 작품: 고른 꽃으로 꾸민 베르사유풍 정원 */
  function gardenArt(picks) {
    var s = '<svg viewBox="0 0 240 190" role="img" aria-label="내가 꾸민 정원 작품">';
    s += '<rect width="240" height="190" fill="#ffe9a8"/>';
    s += '<rect y="40" width="240" height="56" fill="#f2c24f" stroke="' + GOLD_D + '" stroke-width="2"/>';
    var i;
    for (i = 0; i < 9; i++) s += '<path d="M' + (8 + i * 26) + ' 90V62a7 7 0 0 1 14 0V90z" fill="#fff6c9" stroke="' + GOLD_D + '" stroke-width="1.5"/>';
    s += '<path d="M86 40a34 34 0 0 1 68 0z" fill="' + GOLD + '" stroke="' + GOLD_D + '" stroke-width="2"/><path d="M120 6V-2l10 4-10 4" fill="#b3261e"/>';
    s += '<rect y="96" width="240" height="22" fill="#2f7d3c"/>';
    for (i = 0; i < 18; i++) s += '<circle cx="' + (i * 14 + 7) + '" cy="96" r="8" fill="#2f7d3c"/>';
    s += '<rect y="118" width="240" height="72" fill="#68b85d"/>';
    s += '<path d="M96 118h48l30 72H66z" fill="#f3dca0"/>';
    s += '<rect x="8" y="124" width="92" height="60" rx="8" fill="#5a3b22" opacity=".55"/><rect x="140" y="124" width="92" height="60" rx="8" fill="#5a3b22" opacity=".55"/>';
    var cols = [[22, 40, 58, 76, 92], [148, 164, 182, 200, 216]], rows = [140, 158, 176], k = 0, pool = picks.length ? picks : ['🌷'];
    cols.forEach(function (cs) {
      rows.forEach(function (y, ri) {
        cs.forEach(function (x) {
          s += '<text class="' + (k % 3 === 0 ? 'sw' : '') + '" x="' + (x + (ri % 2 ? 8 : 0) - 4) + '" y="' + y + '" font-size="15" text-anchor="middle" style="animation-delay:' + ((k % 5) * .3) + 's">' + pool[k % pool.length] + '</text>';
          k++;
        });
      });
    });
    s += '<ellipse cx="120" cy="170" rx="22" ry="7" fill="#bfe3ff" stroke="' + GOLD + '" stroke-width="3"/><rect x="117" y="148" width="6" height="22" fill="' + GOLD + '"/><ellipse cx="120" cy="148" rx="9" ry="3" fill="#bfe3ff" stroke="' + GOLD + '" stroke-width="2"/>';
    [[-8, 0], [0, .4], [8, .8]].forEach(function (p) { s += '<circle class="dr" cx="' + (120 + p[0]) + '" cy="140" r="2" fill="#fff" style="animation-delay:' + p[1] + 's"/>'; });
    s += twinkle(30, 30, 0) + twinkle(204, 24, .6) + twinkle(120, 112, 1.1);
    return s + '</svg>';
  }

  return { me: me, king: king, other: other, palaceBg: palaceBg, gardenBg: gardenBg, gardenArt: gardenArt };
})();
