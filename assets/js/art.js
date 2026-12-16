/* =========================================================================
   GÓC NGHỀ — Hình minh hoạ (SVG vẽ bằng code, không cần file ảnh)
   Khi nhóm có tranh vẽ Krita/IbisPaint, có thể thay bằng thẻ <img>.
   ========================================================================= */
(function () {
  'use strict';

  function shade(hex, amt) {
    var n = parseInt(hex.slice(1), 16);
    var r = Math.max(0, Math.min(255, (n >> 16) + amt));
    var g = Math.max(0, Math.min(255, ((n >> 8) & 255) + amt));
    var b = Math.max(0, Math.min(255, (n & 255) + amt));
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }

  /* ---------- Nhân vật ---------- */
  function avatar(look) {
    var s = look.skin, h = look.hair, sh = look.shirt;
    var kid = look.kid, old = look.old;
    var headY = kid ? 112 : 100, headR = kid ? 50 : 52;
    var out = [];
    out.push('<svg viewBox="0 0 220 260" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">');
    // back hair (long / ponytail)
    if (look.style === 'long') out.push('<path d="M52 ' + (headY - 6) + ' Q50 200 70 215 L150 215 Q170 200 168 ' + (headY - 6) + ' Z" fill="' + h + '"/>');
    if (look.style === 'ponytail') out.push('<path d="M150 ' + (headY - 20) + ' Q190 ' + (headY + 10) + ' 165 ' + (headY + 70) + ' Q160 ' + (headY + 30) + ' 145 ' + (headY + 5) + ' Z" fill="' + h + '"/>');
    if (look.style === 'bun') out.push('<circle cx="110" cy="' + (headY - headR - 4) + '" r="20" fill="' + h + '"/>');
    // body
    out.push('<path d="M30 260 Q34 ' + (headY + 78) + ' 110 ' + (headY + 70) + ' Q186 ' + (headY + 78) + ' 190 260 Z" fill="' + sh + '"/>');
    if (look.collar) out.push('<path d="M92 ' + (headY + 70) + ' L110 ' + (headY + 98) + ' L128 ' + (headY + 70) + ' Z" fill="#F4F6FA"/>');
    if (look.tie) out.push('<path d="M104 ' + (headY + 74) + ' L116 ' + (headY + 74) + ' L120 ' + (headY + 130) + ' L110 ' + (headY + 142) + ' L100 ' + (headY + 130) + ' Z" fill="' + look.tie + '"/>');
    // neck
    out.push('<rect x="96" y="' + (headY + 36) + '" width="28" height="38" rx="10" fill="' + shade(s, -18) + '"/>');
    // ears
    out.push('<ellipse cx="' + (110 - headR) + '" cy="' + (headY + 6) + '" rx="9" ry="12" fill="' + shade(s, -10) + '"/>');
    out.push('<ellipse cx="' + (110 + headR) + '" cy="' + (headY + 6) + '" rx="9" ry="12" fill="' + shade(s, -10) + '"/>');
    // head
    out.push('<ellipse cx="110" cy="' + headY + '" rx="' + headR + '" ry="' + (headR + 6) + '" fill="' + s + '"/>');
    // front hair
    var top = headY - headR - 6;
    switch (look.style) {
      case 'spiky':
        out.push('<path d="M58 ' + (headY - 8) + ' L62 ' + (top + 4) + ' L78 ' + (top + 14) + ' L86 ' + (top - 6) + ' L100 ' + (top + 10) + ' L112 ' + (top - 8) + ' L124 ' + (top + 10) + ' L138 ' + (top - 4) + ' L146 ' + (top + 14) + ' L160 ' + (top + 6) + ' L162 ' + (headY - 8) + ' Q150 ' + (top + 30) + ' 110 ' + (top + 26) + ' Q70 ' + (top + 30) + ' 58 ' + (headY - 8) + ' Z" fill="' + h + '"/>');
        break;
      case 'bob':
        out.push('<path d="M54 ' + (headY + 30) + ' Q48 ' + (top) + ' 110 ' + (top - 2) + ' Q172 ' + (top) + ' 166 ' + (headY + 30) + ' L154 ' + (headY + 30) + ' Q158 ' + (top + 34) + ' 120 ' + (top + 22) + ' Q86 ' + (top + 40) + ' 66 ' + (headY + 30) + ' Z" fill="' + h + '"/>');
        break;
      case 'long':
      case 'ponytail':
        out.push('<path d="M56 ' + (headY + 4) + ' Q54 ' + (top) + ' 110 ' + (top - 2) + ' Q166 ' + (top) + ' 164 ' + (headY + 4) + ' Q150 ' + (top + 24) + ' 104 ' + (top + 22) + ' Q74 ' + (top + 28) + ' 56 ' + (headY + 4) + ' Z" fill="' + h + '"/>');
        break;
      case 'bun':
        out.push('<path d="M58 ' + (headY - 2) + ' Q56 ' + (top) + ' 110 ' + (top - 2) + ' Q164 ' + (top) + ' 162 ' + (headY - 2) + ' Q140 ' + (top + 20) + ' 110 ' + (top + 18) + ' Q80 ' + (top + 20) + ' 58 ' + (headY - 2) + ' Z" fill="' + h + '"/>');
        break;
      default: // short
        out.push('<path d="M58 ' + (headY - 4) + ' Q56 ' + (top - 2) + ' 110 ' + (top - 4) + ' Q164 ' + (top - 2) + ' 162 ' + (headY - 4) + ' Q156 ' + (top + 18) + ' 130 ' + (top + 16) + ' Q100 ' + (top + 26) + ' 58 ' + (headY - 4) + ' Z" fill="' + h + '"/>');
    }
    if (look.cap) out.push('<path d="M56 ' + (top + 18) + ' Q60 ' + (top - 14) + ' 110 ' + (top - 14) + ' Q160 ' + (top - 14) + ' 164 ' + (top + 18) + ' Z" fill="' + look.cap + '"/><path d="M150 ' + (top + 14) + ' Q190 ' + (top + 16) + ' 196 ' + (top + 26) + ' L150 ' + (top + 24) + ' Z" fill="' + shade(look.cap, -30) + '"/>');
    // brows, eyes, mouth
    var ey = headY + 6;
    out.push('<path d="M82 ' + (ey - 16) + ' Q92 ' + (ey - 21) + ' 100 ' + (ey - 16) + ' M120 ' + (ey - 16) + ' Q128 ' + (ey - 21) + ' 138 ' + (ey - 16) + '" stroke="' + shade(h, 10) + '" stroke-width="4" fill="none" stroke-linecap="round"/>');
    out.push('<ellipse cx="91" cy="' + ey + '" rx="5" ry="6.5" fill="#1D1B26"/><ellipse cx="129" cy="' + ey + '" rx="5" ry="6.5" fill="#1D1B26"/>');
    out.push('<circle cx="93" cy="' + (ey - 2) + '" r="1.6" fill="#fff"/><circle cx="131" cy="' + (ey - 2) + '" r="1.6" fill="#fff"/>');
    if (old) out.push('<path d="M80 ' + (ey + 12) + ' q6 4 12 0 M128 ' + (ey + 12) + ' q6 4 12 0" stroke="' + shade(s, -40) + '" stroke-width="2" fill="none"/>');
    out.push('<ellipse cx="78" cy="' + (ey + 18) + '" rx="9" ry="5" fill="#F08A7E" opacity=".35"/><ellipse cx="142" cy="' + (ey + 18) + '" rx="9" ry="5" fill="#F08A7E" opacity=".35"/>');
    out.push('<path d="M98 ' + (ey + 26) + ' Q110 ' + (ey + 36) + ' 122 ' + (ey + 26) + '" stroke="#8A3B32" stroke-width="4" fill="none" stroke-linecap="round"/>');
    if (look.glasses) out.push('<g fill="none" stroke="#2A2340" stroke-width="3.5"><circle cx="91" cy="' + ey + '" r="15"/><circle cx="129" cy="' + ey + '" r="15"/><path d="M106 ' + ey + ' H114"/></g>');
    out.push('</svg>');
    return out.join('');
  }

  /* ---------- Bối cảnh ---------- */
  var W = 800, H = 450;
  function wrap(inner, sky) {
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<rect width="' + W + '" height="' + H + '" fill="' + sky + '"/>' + inner + '</svg>';
  }
  function desks(color) {
    var d = '';
    for (var i = 0; i < 4; i++) {
      var x = 30 + i * 200;
      d += '<rect x="' + x + '" y="372" width="170" height="20" rx="4" fill="' + color + '"/>' +
           '<rect x="' + (x + 12) + '" y="392" width="12" height="60" fill="' + shade(color, -30) + '"/>' +
           '<rect x="' + (x + 146) + '" y="392" width="12" height="60" fill="' + shade(color, -30) + '"/>';
    }
    return d;
  }

  var BG = {
    classroom: function () {
      return wrap(
        '<rect y="330" width="800" height="120" fill="#B9A27E"/>' +
        '<rect x="150" y="60" width="500" height="220" rx="6" fill="#6B4E2E"/>' +
        '<rect x="162" y="72" width="476" height="196" fill="#2F5446"/>' +
        '<text x="196" y="128" font-family="Patrick Hand, cursive" font-size="34" fill="#EAF2E6" opacity=".9">Khí hậu Việt Nam</text>' +
        '<path d="M200 160 h220 M200 196 h160" stroke="#EAF2E6" stroke-width="3" opacity=".5" stroke-linecap="round"/>' +
        '<path d="M470 230 q30 -70 60 -20 t60 -10" stroke="#F6D77B" stroke-width="4" fill="none" opacity=".8"/>' +
        '<rect x="22" y="70" width="96" height="150" fill="#CFE7EE"/><path d="M70 70 v150 M22 145 h96" stroke="#E4DCC8" stroke-width="8"/>' +
        '<rect x="682" y="70" width="96" height="150" fill="#CFE7EE"/><path d="M730 70 v150 M682 145 h96" stroke="#E4DCC8" stroke-width="8"/>' +
        '<circle cx="400" cy="34" r="16" fill="#fff" stroke="#6B4E2E" stroke-width="3"/><path d="M400 34 v-9 M400 34 h7" stroke="#2A2340" stroke-width="2"/>' +
        '<rect x="162" y="268" width="476" height="10" fill="#8A6A44"/>' +
        desks('#C98B4F'), '#E8E2CC');
    },
    staffroom: function () {
      var books = '';
      var cols = ['#C8553D', '#3D6FB6', '#F2C14E', '#5B8C5A', '#7E5AA6', '#E2725B'];
      for (var r = 0; r < 3; r++) for (var i = 0; i < 9; i++) {
        books += '<rect x="' + (530 + i * 24) + '" y="' + (92 + r * 70) + '" width="18" height="52" fill="' + cols[(i + r) % cols.length] + '"/>';
      }
      return wrap(
        '<rect y="340" width="800" height="110" fill="#9E8A6A"/>' +
        '<rect x="516" y="70" width="240" height="230" fill="#7A5A3A"/>' + books +
        '<path d="M516 146 h240 M516 216 h240" stroke="#5E4329" stroke-width="6"/>' +
        '<rect x="60" y="60" width="200" height="140" fill="#D6EBF2"/><path d="M160 60 v140 M60 130 h200" stroke="#F3EFE4" stroke-width="8"/>' +
        '<rect x="300" y="90" width="150" height="110" fill="#F7F3E6" stroke="#C9BFA5" stroke-width="4"/>' +
        '<text x="318" y="122" font-family="Patrick Hand, cursive" font-size="20" fill="#3D6FB6">Lịch báo giảng</text>' +
        '<path d="M318 142 h110 M318 160 h90 M318 178 h100" stroke="#B8AFC9" stroke-width="3"/>' +
        '<rect x="40" y="300" width="460" height="24" rx="4" fill="#B5763F"/>' +
        '<rect x="70" y="324" width="16" height="120" fill="#8A5A30"/><rect x="452" y="324" width="16" height="120" fill="#8A5A30"/>' +
        '<rect x="120" y="270" width="70" height="30" rx="3" fill="#FCFBF7"/><rect x="210" y="282" width="44" height="18" rx="9" fill="#F2C14E"/>',
        '#EDE6D3');
    },
    night: function () {
      return wrap(
        '<rect y="330" width="800" height="120" fill="#2A2547"/>' +
        '<rect x="90" y="60" width="240" height="180" fill="#121A3A"/><path d="M210 60 v180 M90 150 h240" stroke="#3B3566" stroke-width="8"/>' +
        '<circle cx="280" cy="100" r="20" fill="#F6E7A8"/><circle cx="290" cy="94" r="18" fill="#121A3A"/>' +
        '<circle cx="130" cy="90" r="2" fill="#fff"/><circle cx="170" cy="200" r="1.6" fill="#fff"/><circle cx="250" cy="190" r="2" fill="#fff"/>' +
        '<path d="M520 120 L600 120 L640 220 L480 220 Z" fill="#F2C14E" opacity=".9"/>' +
        '<path d="M560 220 v80" stroke="#C9B37A" stroke-width="8"/><rect x="520" y="300" width="80" height="12" rx="4" fill="#C9B37A"/>' +
        '<path d="M380 450 L560 222 L740 450 Z" fill="#F6E7A8" opacity=".08"/>' +
        '<rect x="380" y="312" width="360" height="18" rx="4" fill="#5A4A7A"/>' +
        '<rect x="610" y="280" width="34" height="56" rx="6" fill="#1A1630" stroke="#8C7FCC" stroke-width="3"/><rect x="616" y="288" width="22" height="34" fill="#BDE3FF"/>',
        '#3A3466');
    },
    street: function () {
      var houses = '', cols = ['#F2C14E', '#E2725B', '#8FBF9F', '#F7E1B5', '#C8A2C8', '#7FB3D5'];
      for (var i = 0; i < 9; i++) {
        var x = i * 92 - 10, hgt = 150 + ((i * 37) % 80);
        houses += '<rect x="' + x + '" y="' + (320 - hgt) + '" width="90" height="' + hgt + '" fill="' + cols[i % cols.length] + '"/>' +
          '<rect x="' + (x + 18) + '" y="' + (340 - hgt) + '" width="22" height="30" fill="#2F4A5A" opacity=".6"/><rect x="' + (x + 52) + '" y="' + (340 - hgt) + '" width="22" height="30" fill="#2F4A5A" opacity=".6"/>' +
          '<rect x="' + (x + 10) + '" y="' + (300 - hgt + 90) + '" width="70" height="8" fill="#6B4E2E" opacity=".5"/>';
      }
      return wrap(
        houses +
        '<path d="M0 120 Q200 100 400 130 T800 115" stroke="#2A2340" stroke-width="2" fill="none" opacity=".5"/>' +
        '<rect y="320" width="800" height="130" fill="#6E6A72"/><path d="M0 385 H800" stroke="#EDE7D8" stroke-width="6" stroke-dasharray="40 30"/>' +
        '<rect x="470" y="250" width="300" height="110" rx="18" fill="#FBFAF4"/><rect x="470" y="300" width="300" height="20" fill="#3FA7A3"/>' +
        '<rect x="492" y="266" width="230" height="30" rx="4" fill="#9CC9DB"/><circle cx="530" cy="362" r="22" fill="#2A2340"/><circle cx="710" cy="362" r="22" fill="#2A2340"/>' +
        '<text x="500" y="345" font-family="Be Vietnam Pro, sans-serif" font-size="16" font-weight="700" fill="#0E4F4C">MÂY TRẮNG TRAVEL</text>',
        '#CDE8F0');
    },
    bay: function () {
      return wrap(
        '<circle cx="640" cy="90" r="40" fill="#FFE6A6"/>' +
        '<path d="M40 300 Q60 150 110 160 Q150 170 160 300 Z" fill="#6E8F7C"/>' +
        '<path d="M170 300 Q190 200 230 210 Q260 220 262 300 Z" fill="#87A893"/>' +
        '<path d="M470 300 Q500 120 560 130 Q610 140 620 300 Z" fill="#5E806E"/>' +
        '<path d="M630 300 Q650 210 690 215 Q730 225 740 300 Z" fill="#87A893"/>' +
        '<path d="M330 300 Q345 240 370 245 Q392 252 396 300 Z" fill="#A4BFAE"/>' +
        '<rect y="296" width="800" height="154" fill="#3F8FA6"/>' +
        '<path d="M0 330 q40 -8 80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0" stroke="#A9D9E4" stroke-width="3" fill="none" opacity=".6"/>' +
        '<path d="M0 390 q40 -8 80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0" stroke="#A9D9E4" stroke-width="3" fill="none" opacity=".4"/>' +
        '<path d="M250 360 L430 360 L410 395 L270 395 Z" fill="#8A5A30"/><rect x="290" y="330" width="100" height="30" fill="#F4EBD6"/>' +
        '<path d="M300 330 L340 250 L340 330 Z" fill="#C8553D"/>',
        '#F4D9B5');
    },
    hoian: function () {
      var lanterns = '', cols = ['#E2483D', '#F2A23A', '#F2C14E', '#C8553D'];
      for (var i = 0; i < 10; i++) {
        var x = 40 + i * 80, y = 70 + (i % 3) * 22;
        lanterns += '<path d="M' + x + ' 40 V' + (y - 20) + '" stroke="#5A3A1E" stroke-width="2"/>' +
          '<ellipse cx="' + x + '" cy="' + y + '" rx="20" ry="24" fill="' + cols[i % 4] + '"/>' +
          '<rect x="' + (x - 8) + '" y="' + (y - 28) + '" width="16" height="6" fill="#5A3A1E"/><rect x="' + (x - 8) + '" y="' + (y + 22) + '" width="16" height="6" fill="#5A3A1E"/>';
      }
      return wrap(
        '<rect x="0" y="130" width="330" height="210" fill="#F0C64E"/><rect x="0" y="120" width="340" height="24" fill="#7A3E28"/>' +
        '<rect x="60" y="200" width="60" height="140" fill="#5A7A5A"/><rect x="200" y="200" width="60" height="90" fill="#5A7A5A"/>' +
        '<rect x="420" y="150" width="380" height="190" fill="#F3D27A"/><rect x="410" y="138" width="400" height="22" fill="#7A3E28"/>' +
        '<rect x="480" y="210" width="70" height="130" fill="#7A3E28"/><rect x="620" y="210" width="110" height="70" fill="#5A7A5A"/>' +
        '<path d="M340 340 L420 340 L420 330 L340 330 Z" fill="#B88B5A"/>' +
        '<rect y="340" width="800" height="110" fill="#CDB892"/>' +
        '<path d="M0 340 h800" stroke="#A48B62" stroke-width="4"/>' + lanterns +
        '<path d="M0 40 H800" stroke="#5A3A1E" stroke-width="3"/>',
        '#FBE9C6');
    },
    restaurant: function () {
      var lamps = '';
      for (var i = 0; i < 4; i++) {
        var x = 120 + i * 190;
        lamps += '<path d="M' + x + ' 0 V70" stroke="#3A2A1E" stroke-width="3"/><path d="M' + (x - 34) + ' 100 Q' + x + ' 50 ' + (x + 34) + ' 100 Z" fill="#F2A23A"/>' +
          '<ellipse cx="' + x + '" cy="102" rx="34" ry="6" fill="#FFE6A6"/>';
      }
      return wrap(
        '<rect y="0" width="800" height="300" fill="#7A3E28"/>' +
        '<path d="M0 60 H800 M0 140 H800" stroke="#6A3420" stroke-width="2"/>' + lamps +
        '<rect x="300" y="140" width="200" height="120" fill="#5A2C1C" stroke="#D9A45B" stroke-width="6"/>' +
        '<text x="322" y="196" font-family="Patrick Hand, cursive" font-size="28" fill="#F6D77B">Thực đơn</text>' +
        '<path d="M322 216 h150 M322 236 h120" stroke="#F6D77B" stroke-width="2" opacity=".6"/>' +
        '<rect y="300" width="800" height="150" fill="#5A3A28"/>' +
        '<ellipse cx="200" cy="360" rx="150" ry="30" fill="#F4EBD6"/><ellipse cx="600" cy="360" rx="150" ry="30" fill="#F4EBD6"/>' +
        '<circle cx="160" cy="352" r="16" fill="#fff" stroke="#C8553D" stroke-width="3"/><circle cx="240" cy="356" r="14" fill="#fff" stroke="#5B8C5A" stroke-width="3"/>' +
        '<circle cx="600" cy="352" r="18" fill="#fff" stroke="#C8553D" stroke-width="3"/>',
        '#7A3E28');
    },
    office: function () {
      return wrap(
        '<rect x="40" y="40" width="300" height="230" fill="#BFD9EA"/><path d="M190 40 v230 M40 155 h300" stroke="#F4F6FA" stroke-width="8"/>' +
        '<rect x="70" y="180" width="40" height="90" fill="#8FA8BE"/><rect x="120" y="140" width="50" height="130" fill="#7F98AE"/><rect x="230" y="170" width="60" height="100" fill="#8FA8BE"/>' +
        '<rect x="420" y="70" width="320" height="190" rx="6" fill="#1F2B44"/><rect x="432" y="82" width="296" height="166" fill="#2E4E7A"/>' +
        '<path d="M470 200 q60 -80 140 -60 q70 20 90 80" stroke="#7FB3D5" stroke-width="3" fill="none"/>' +
        '<g transform="translate(600 140)"><circle r="34" fill="none" stroke="#F2C14E" stroke-width="5" stroke-dasharray="40 16"/><circle r="8" fill="#F2C14E"/></g>' +
        '<rect y="300" width="800" height="150" fill="#C9C2B2"/><rect x="380" y="290" width="400" height="20" rx="4" fill="#8C7A64"/>' +
        '<rect x="560" y="260" width="40" height="30" fill="#2A2340"/>',
        '#E6E9EE');
    },
    bank: function () {
      return wrap(
        '<rect y="0" width="800" height="250" fill="#E8EEF6"/>' +
        '<g transform="translate(400 90)"><path d="M0 -40 Q22 -10 0 20 Q-22 -10 0 -40 Z" fill="#F2C14E"/><path d="M0 20 Q-30 0 -44 -22 Q-10 -18 0 20 Z" fill="#E2A93A"/><path d="M0 20 Q30 0 44 -22 Q10 -18 0 20 Z" fill="#E2A93A"/></g>' +
        '<text x="400" y="150" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-weight="700" font-size="22" fill="#1F3B66">Ngân hàng Sen Vàng</text>' +
        '<rect x="620" y="40" width="140" height="70" rx="6" fill="#1F2B44"/><text x="690" y="88" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="36" font-weight="700" fill="#F25C54">0237</text>' +
        '<rect x="40" y="40" width="140" height="160" fill="#BFD9EA"/><path d="M110 40 v160" stroke="#F4F6FA" stroke-width="6"/>' +
        '<rect y="250" width="800" height="200" fill="#B9C3D2"/>' +
        '<rect x="0" y="250" width="800" height="90" fill="#1F3B66"/><rect x="0" y="244" width="800" height="12" fill="#C9D3E2"/>' +
        '<path d="M200 250 V340 M400 250 V340 M600 250 V340" stroke="#2E4E7A" stroke-width="4"/>' +
        '<rect x="80" y="214" width="70" height="30" rx="3" fill="#2A2340"/><rect x="460" y="220" width="60" height="24" fill="#FCFBF7"/>',
        '#E8EEF6');
    },
    cafe: function () {
      return wrap(
        '<rect y="0" width="800" height="300" fill="#E7D3B5"/>' +
        '<rect x="60" y="50" width="220" height="150" rx="4" fill="#2D3A2E"/>' +
        '<text x="84" y="96" font-family="Patrick Hand, cursive" font-size="30" fill="#F4EBD6">Cà phê sữa đá</text>' +
        '<text x="84" y="134" font-family="Patrick Hand, cursive" font-size="26" fill="#F4EBD6" opacity=".8">Bạc xỉu · Trà đào</text>' +
        '<path d="M380 0 V90" stroke="#3A2A1E" stroke-width="2"/><circle cx="380" cy="100" r="16" fill="#FFE6A6"/>' +
        '<path d="M560 0 V70" stroke="#3A2A1E" stroke-width="2"/><circle cx="560" cy="80" r="16" fill="#FFE6A6"/>' +
        '<rect x="460" y="150" width="280" height="120" fill="#C5E1D2"/><path d="M600 150 v120" stroke="#E7D3B5" stroke-width="6"/>' +
        '<path d="M470 150 h260 l-20 24 h-220 z" fill="#4E7A3E"/>' +
        '<rect y="300" width="800" height="150" fill="#8A5A30"/>' +
        '<rect x="120" y="320" width="220" height="16" rx="4" fill="#5E3B1E"/><rect x="460" y="320" width="220" height="16" rx="4" fill="#5E3B1E"/>' +
        '<rect x="200" y="290" width="22" height="30" rx="3" fill="#F4EBD6"/><rect x="540" y="292" width="20" height="28" rx="3" fill="#F4EBD6"/>',
        '#E7D3B5');
    }
  };

  /* ---------- Bìa vở (màn hình chọn nghề) ---------- */
  function coverIcon(id) {
    var icons = {
      giaovien: '<path d="M14 40 h52 v6 h-52z" fill="currentColor"/><rect x="18" y="14" width="44" height="26" rx="2" fill="none" stroke="currentColor" stroke-width="4"/><path d="M26 24 h18 M26 31 h12" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>',
      dulich: '<path d="M40 12 v36" stroke="currentColor" stroke-width="4"/><path d="M40 14 L64 24 L40 34 Z" fill="currentColor"/><path d="M14 58 q13 -8 26 0 t26 0" stroke="currentColor" stroke-width="4" fill="none"/>',
      nganhang: '<path d="M40 10 L68 24 H12 Z" fill="currentColor"/><path d="M18 28 v20 M32 28 v20 M48 28 v20 M62 28 v20" stroke="currentColor" stroke-width="5"/><path d="M12 54 h56" stroke="currentColor" stroke-width="5"/>'
    };
    return '<svg viewBox="0 0 80 64" aria-hidden="true">' + (icons[id] || '') + '</svg>';
  }

  window.GN_ART = { avatar: avatar, bg: BG, coverIcon: coverIcon };
})();
