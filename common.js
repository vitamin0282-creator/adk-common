/* 디자인천사 샘플 사이트 공통 기능
 * 이 파일을 고치면 연결 코드(ADK-COMMON)가 들어 있는 모든 샘플에 함께 반영됩니다. (약 10~20분)
 * 문의하기 버튼과 최근 본 상품은 각 사이트의 Footer Code 안에 이미 들어 있습니다. 여기서 다시 만들지 마세요.
 * 문의하기 버튼의 글자·크기·위치와 자동 안내창은 아래 inquiry 에서 바꿉니다.
 *
 * 새 기능은 FEATURES 에 추가합니다.
 *   이름: { only: ['mail53595'], run: function (site) { ... } }
 *   only 를 빼면 모든 샘플에서 실행됩니다.
 */
(function () {
  'use strict';
  if (window.ADK_COMMON) return;

  var VERSION = '2026-12-28c';
  var FEATURES = {};

  /* 문의 안내창: 들어온 뒤 4초에 작은 안내창을 열고 10초 뒤 버튼으로 접습니다.
   * 페이지를 절반 넘게 내린 방문자에게 한 번 더 보여 주고, 방문자가 닫으면 그날은 다시 열지 않습니다. */
  FEATURES.inquiry = { run: function () {
    var root = document.querySelector('.adk');
    var box = root && root.querySelector('.adk-fl');
    var btn = root && root.querySelector('.adk-bt');
    if (!box || !btn || root.querySelector('.adk-au')) return;

    var LABEL = '이런 홈페이지 제작 문의';
    var OPEN_AFTER = 4000, FOLD_AFTER = 10000, REST = 20000;

    var css = document.createElement('style');
    css.textContent =
      '.adk .adk-fl{bottom:140px}' +
      '.adk .adk-bt{height:58px;padding:0 26px 0 21px;font-size:16.5px;font-weight:800!important}' +
      '.adk .adk-bt.nudge{animation:adknudge .9s ease}' +
      '@keyframes adknudge{0%,100%{transform:none}25%{transform:translateY(-7px)}50%{transform:none}70%{transform:translateY(-3px)}}' +
      '.adk .adk-au{display:none;position:relative;width:324px;max-width:calc(100vw - 28px);padding:20px 18px 18px;background:var(--pn);color:var(--pt);border-radius:calc(var(--r) + 4px);box-shadow:0 24px 60px -18px rgba(0,0,0,.5)}' +
      '.adk.au:not(.op) .adk-au{display:block;animation:adkin .3s ease}' +
      '.adk .adk-au p{font-size:14px;font-weight:600;color:var(--ps);padding-right:34px}' +
      '.adk .adk-au strong{display:block;margin-top:3px;font-family:var(--ff);font-size:20px;font-weight:800;line-height:1.35;letter-spacing:-.02em}' +
      '.adk .adk-au-x{position:absolute;top:6px;right:6px;width:44px;height:44px;display:flex;align-items:center;justify-content:center;color:var(--ps)}' +
      '.adk .adk-au-x svg{width:18px;height:18px}' +
      '.adk .adk-au-b{display:flex;gap:8px;margin-top:14px}' +
      '.adk .adk-au-b a{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:58px;border-radius:var(--r);font-size:16px;font-weight:800;line-height:1.3}' +
      '.adk .adk-au-b small{font-size:12.5px;font-weight:600}' +
      '.adk .adk-au-k{background:#FEE500!important;color:#191600!important}' +
      '.adk .adk-au-t{background:var(--a)!important;color:var(--at)!important}' +
      '@media(max-width:768px){.adk .adk-fl{bottom:112px}.adk .adk-bt{height:52px;font-size:15px;padding:0 20px 0 16px}.adk .adk-au{width:300px;padding:16px 14px 14px}.adk .adk-au strong{font-size:18px}.adk .adk-au-b a{min-height:54px}}' +
      '@media(prefers-reduced-motion:reduce){.adk .adk-bt.nudge,.adk.au .adk-au{animation:none!important}}';
    document.head.appendChild(css);

    // 아이콘은 그대로 두고 버튼 글자만 바꿉니다.
    [].forEach.call(btn.childNodes, function (n) {
      if (n.nodeType === 3 && n.textContent.trim()) n.textContent = LABEL;
    });
    btn.setAttribute('aria-label', LABEL);

    var pop = document.createElement('div');
    pop.className = 'adk-au';
    pop.setAttribute('role', 'region');
    pop.setAttribute('aria-label', '홈페이지 제작 문의 안내');
    pop.innerHTML =
      '<button type="button" class="adk-au-x" aria-label="안내창 닫기"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' +
      '<p>이 사이트, 디자인천사가 만들었습니다.</p><strong>이렇게 만들고 싶으신가요?</strong>' +
      '<div class="adk-au-b"><a class="adk-au-k" href="https://pf.kakao.com/_XMQQxd/chat" target="_blank" rel="noopener">카카오톡 상담<small>바로 채팅하기</small></a>' +
      '<a class="adk-au-t" href="tel:1544-1265">전화 상담<small>1544-1265</small></a></div>';
    box.insertBefore(pop, btn);

    // 저장소를 쓸 수 없는 브라우저에서는 이 페이지 안에서만 기억합니다.
    var memory = {};
    function get(store, key) { try { return window[store].getItem(key); } catch (e) { return memory[key] || null; } }
    function set(store, key, value) { memory[key] = value; try { window[store].setItem(key, value); } catch (e) {} }

    var now = new Date();
    var today = now.getFullYear() + '-' + (now.getMonth() + 1) + '-' + now.getDate();
    var holding = false, foldedAt = 0, timer;

    function fold() { clearTimeout(timer); foldedAt = Date.now(); root.classList.remove('au'); }
    function wait() { clearTimeout(timer); if (!holding) timer = setTimeout(fold, FOLD_AFTER); }
    function stop() { set('localStorage', 'adkInquiryClosed', today); fold(); }
    function busy() {
      var a = document.activeElement;
      return root.classList.contains('op') || root.classList.contains('au') ||
        getComputedStyle(box).display === 'none' || (a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName));
    }
    // 한 번 방문하는 동안 key 마다 한 번만 엽니다.
    function open(key) {
      if (get('localStorage', 'adkInquiryClosed') === today || get('sessionStorage', key) || busy()) return;
      set('sessionStorage', key, '1');
      root.classList.add('au');
      wait();
    }

    pop.addEventListener('pointerenter', function () { holding = true; clearTimeout(timer); });
    pop.addEventListener('pointerleave', function () { holding = false; wait(); });
    pop.addEventListener('focusin', function () { holding = true; clearTimeout(timer); });
    pop.addEventListener('focusout', function () { holding = false; wait(); });
    pop.querySelector('.adk-au-x').addEventListener('click', stop);
    [].forEach.call(pop.querySelectorAll('a'), function (a) { a.addEventListener('click', stop); });
    btn.addEventListener('click', function () { if (root.classList.contains('au')) fold(); });

    setTimeout(function () { open('adkInquiryFirst'); }, OPEN_AFTER);

    window.addEventListener('scroll', function () {
      var room = document.documentElement.scrollHeight - window.innerHeight;
      if (Date.now() - foldedAt > REST && room > 600 && window.pageYOffset > room / 2 && get('sessionStorage', 'adkInquiryFirst')) open('adkInquirySecond');
    }, { passive: true });

    setInterval(function () {
      if (document.hidden || busy()) return;
      btn.classList.remove('nudge');
      void btn.offsetWidth;
      btn.classList.add('nudge');
    }, 15000);
  } };

  /* 린데이 상품 목록: 둥근 모서리와 옅은 그림자를 주고, 고른 음식의 색으로 배경과 큰 제목이 물듭니다.
   * PC는 마우스를 올린 상품, 터치 화면은 가운데에 온 상품을 따릅니다. 색은 상품 사진의 윗부분에서 읽습니다. */
  FEATURES.dishColor = { only: ['mail20816'], run: function () {
    var GRID = '.le2 ul.grid, ul.iw-shop-grid';
    var CSS =
      '.le2 .grid,.iw-shop-grid{gap:64px 32px!important}' +
      '.iw-shop-grid{margin-top:52px!important}' +
      '.le2 .card .ph,.iw-shop-media{border-radius:14px!important;overflow:hidden;box-shadow:0 1px 2px rgba(20,38,30,.05),0 34px 60px -34px rgb(var(--dish,20 38 30)/.55);transition:box-shadow .7s ease,transform .7s cubic-bezier(.2,.7,.2,1)}' +
      '.le2 .card,.iw-shop-card{transition:opacity .6s ease}' +
      '.adk-on>li:not(.adk-me){opacity:.62}' +
      '.le2 .adk-me .ph,.adk-me .iw-shop-media{transform:translateY(-6px);box-shadow:0 1px 2px rgba(20,38,30,.05),0 48px 70px -34px rgb(var(--dish,20 38 30)/.75)}' +
      '.le2 .card .ph img,.iw-shop-card .iw-shop-thumbnail{transition:transform 1.4s cubic-bezier(.2,.7,.2,1)!important}' +
      '.le2 .adk-me .ph img,.adk-me .iw-shop-thumbnail{transform:scale(1.035)!important}' +
      '.le2 .card .info,.le2 .card .pr,.iw-shop-body,.iw-shop-body *{text-align:left!important;justify-content:flex-start!important}' +
      '.iw-shop-body,.iw-shop-body .iw-card-info-link,.iw-shop-body .iw-card-names,.iw-shop-body .iw-card-price{align-items:flex-start!important}' +
      '.iw-shop-body{padding:22px 2px 0!important}' +
      '.iw-shop-body .iw-shop-product-name{font-size:18px!important;font-weight:700!important;letter-spacing:-.02em;color:#17211c}' +
      '.iw-shop-card .iw-shop-product-badges{justify-content:flex-start!important}' +
      '.iw-shop-body .iw-shop-product-summary{display:block!important;max-height:none!important;font-size:14.5px!important;color:#5f6b65!important}' +
      '.le2 .card .info{padding:22px 2px 0!important}' +
      '.le2 .card .nm{font-size:18px!important;font-weight:700!important;letter-spacing:-.02em;color:#17211c}' +
      '.le2 .card .sm{display:block!important;font-size:14.5px!important;color:#5f6b65!important;margin-top:6px!important}' +
      '.le2 .card .pr{margin-top:12px!important;font-size:16px}' +
      '.le2 h3{transition:color .9s ease}' +
      '@media(max-width:768px){.iw-shop-grid{margin-top:28px!important}.le2 .grid,.iw-shop-grid{gap:36px 14px!important}.le2 .card .ph,.iw-shop-media{border-radius:12px!important}.le2 .card .info,.iw-shop-body{padding-top:15px!important}.le2 .card .nm,.iw-shop-body .iw-shop-product-name{font-size:15.5px!important}.le2 .card .sm,.iw-shop-body .iw-shop-product-summary{font-size:13px!important}.le2 .card .pr{font-size:14.5px;margin-top:9px!important}.adk-on>li:not(.adk-me){opacity:.8}}' +
      '@media(prefers-reduced-motion:reduce){.le2 *,.iw-shop-grid *{transition:none!important}.adk-me .ph,.adk-me .iw-shop-media{transform:none!important}}';
    var touch = window.matchMedia('(hover: none)').matches;

    function parent(e) { return e.parentElement || (e.getRootNode() && e.getRootNode().host) || null; }
    function rgb(c, fn) { return 'rgb(' + c.map(function (v) { return Math.round(fn(v)); }).join(',') + ')'; }

    // 사진 윗부분의 평균색
    function readColor(card) {
      var img = card.querySelector('img');
      if (!img || !img.src) return;
      fetch(img.src.split('?')[0] + '?w=80').then(function (r) { return r.blob(); }).then(createImageBitmap).then(function (bmp) {
        var cv = document.createElement('canvas'), x, d, s = [0, 0, 0];
        cv.width = cv.height = 20;
        x = cv.getContext('2d');
        x.drawImage(bmp, 0, 0, 20, 20);
        d = x.getImageData(0, 0, 20, 3).data;
        for (var i = 0; i < 60; i++) for (var k = 0; k < 3; k++) s[k] += d[i * 4 + k] / 60;
        card.adkColor = s.map(Math.round);
        card.style.setProperty('--dish', card.adkColor.join(' '));
      }).catch(function () {});
    }

    function setup(grid, root) {
      var node = grid, bg = null, now = null;
      while (node && !bg) { node = parent(node); if (node) bg = node.querySelector('._section_bg_color'); }
      var head = root.querySelector('.le2 h3');
      if (bg) bg.style.transition = 'background-color .9s ease';

      function pick(card) {
        if (card === now || (card && !card.adkColor)) return;
        now = card;
        [].forEach.call(grid.children, function (c) { c.classList.toggle('adk-me', c === card); });
        grid.classList.toggle('adk-on', !!card);
        if (!card) {
          if (bg) bg.style.removeProperty('background-color');
          if (head) head.style.removeProperty('color');
          return;
        }
        if (bg) bg.style.setProperty('background-color', rgb(card.adkColor, function (v) { return 255 - (255 - v) * .17; }), 'important');
        if (head) head.style.setProperty('color', rgb(card.adkColor, function (v) { return v * .62; }), 'important');
      }

      function prepare() {
        [].forEach.call(grid.children, function (c) {
          if (c.adkReady || !c.querySelector('img')) return;
          c.adkReady = true;
          var name = c.querySelector('.nm, .iw-shop-product-name');
          if (name) name.textContent = name.textContent.replace(/^\s*\[[^\]]+\]\s*/, '');
          readColor(c);
          if (!touch) c.addEventListener('mouseenter', function () { pick(c); });
        });
      }
      prepare();
      // 분류를 바꾸거나 더보기를 눌러 상품이 새로 그려질 때
      new MutationObserver(prepare).observe(grid, { childList: true });
      if (!touch) { grid.addEventListener('mouseleave', function () { pick(null); }); return; }

      var wait = false;
      window.addEventListener('scroll', function () {
        if (wait) return;
        wait = true;
        requestAnimationFrame(function () {
          wait = false;
          var mid = window.innerHeight * .45, r = grid.getBoundingClientRect(), best = null, min = 1e9;
          if (r.top > mid || r.bottom < mid) return pick(null);
          [].forEach.call(grid.children, function (c) {
            var b = c.getBoundingClientRect(), d = Math.abs((b.top + b.bottom) / 2 - mid) + (c === now ? -8 : 0);
            if (b.height && d < min) { min = d; best = c; }
          });
          pick(best);
        });
      }, { passive: true });
    }

    function scan(root) {
      [].forEach.call(root.querySelectorAll(GRID), function (g) {
        if (g.adkGrid || !g.children.length) return;
        g.adkGrid = true;
        var st = document.createElement('style');
        st.textContent = CSS;
        (root === document ? document.head : root).appendChild(st);
        setup(g, root);
      });
      [].forEach.call(root.querySelectorAll('*'), function (e) { if (e.shadowRoot) scan(e.shadowRoot); });
    }
    // 상품 위젯은 늦게 그려져서 잠시 동안 다시 찾습니다.
    var left = 16, timer = setInterval(function () { scan(document); if (--left < 1) clearInterval(timer); }, 500);
    scan(document);
  } };

  /* 게시판·구매평 페이지 여백: 목록이 상단 배너나 푸터에 붙어 있으면 위아래를 띄웁니다.
   * 섹션 설정에서 이미 충분히 띄운 곳은 건드리지 않습니다. */
  FEATURES.boardGap = { run: function () {
    if (!/^\/(review|notice|qna|evnet|event|faq)\/?$/.test(location.pathname)) return;
    var phone = window.matchMedia('(max-width: 768px)');

    function board() {
      return [].filter.call(document.querySelectorAll('[doz_type=section]'), function (s) {
        return s.getBoundingClientRect().height > 90 && s.querySelector('a[href*="bmode=view"],[class*=review],.board,.list-style');
      })[0];
    }
    // 섹션 안에서 실제로 보이는 내용의 맨 위와 맨 아래
    function edges(s) {
      var top = Infinity, bottom = -Infinity;
      [].forEach.call(s.querySelectorAll('*'), function (e) {
        var own = e.tagName === 'IMG' || e.tagName === 'INPUT' || [].some.call(e.childNodes, function (n) { return n.nodeType === 3 && n.textContent.trim(); });
        if (!own) return;
        var r = e.getBoundingClientRect(), c = getComputedStyle(e);
        if (r.width < 3 || r.height < 3 || c.visibility === 'hidden' || c.position === 'fixed') return;
        top = Math.min(top, r.top); bottom = Math.max(bottom, r.bottom);
      });
      return { top: top, bottom: bottom };
    }
    function fit() {
      var s = board();
      if (!s) return;
      // 다시 잴 때는 섹션 설정에 있던 여백으로 되돌린 뒤 잽니다.
      if (!s.adkPad) s.adkPad = [s.style.paddingTop, s.style.paddingBottom];
      s.style.setProperty('padding-top', s.adkPad[0]);
      s.style.setProperty('padding-bottom', s.adkPad[1]);
      var r = s.getBoundingClientRect(), e = edges(s), c = getComputedStyle(s);
      if (e.top === Infinity) return;
      var up = (phone.matches ? 40 : 70) - (e.top - r.top), down = (phone.matches ? 56 : 90) - (r.bottom - e.bottom);
      if (up > 10) s.style.setProperty('padding-top', Math.round(parseFloat(c.paddingTop) + up) + 'px', 'important');
      if (down > 10) s.style.setProperty('padding-bottom', Math.round(parseFloat(c.paddingBottom) + down) + 'px', 'important');
    }
    // 목록이 늦게 그려져서 몇 번 다시 잽니다.
    fit();
    [600, 1500, 3500].forEach(function (t) { setTimeout(fit, t); });
    if (phone.addEventListener) phone.addEventListener('change', fit);
  } };

  /* 상품 목록 페이지 여백: 목록의 쪽번호가 푸터에 붙어 있으면 아래를 띄웁니다.
   * 상품 목록은 커스텀 위젯(섀도 DOM) 안에 있어서 그 안까지 들어가 잽니다. 이미 충분히 띄운 곳은 건드리지 않습니다. */
  FEATURES.shopGap = { run: function () {
    if (/^\/(review|notice|qna|evnet|event|faq|shop_view|shop_cart|shop_payment)\/?$/.test(location.pathname)) return;
    var phone = window.matchMedia('(max-width: 768px)');
    function roots(s) {
      return [].filter.call(s.querySelectorAll('*'), function (e) { return e.shadowRoot && e.shadowRoot.querySelector('.iw-shop-list,.iw-shop-card'); });
    }
    function bottomOf(root) {
      var bottom = -Infinity;
      [].forEach.call(root.querySelectorAll('*'), function (e) {
        var own = e.tagName === 'IMG' || e.tagName === 'BUTTON' || [].some.call(e.childNodes, function (n) { return n.nodeType === 3 && n.textContent.trim(); });
        if (!own) return;
        var r = e.getBoundingClientRect(), c = getComputedStyle(e);
        if (r.width < 3 || r.height < 3 || c.visibility === 'hidden' || c.position === 'fixed') return;
        bottom = Math.max(bottom, r.bottom);
      });
      return bottom;
    }
    function deepBottom(root, box) {
      var bottom = -Infinity;
      (function walk(n) {
        [].forEach.call(n.querySelectorAll('*'), function (e) {
          if (e.shadowRoot) walk(e.shadowRoot);
          if (e.tagName === 'STYLE' || e.tagName === 'SCRIPT') return;
          var own = e.tagName === 'IMG' || e.tagName === 'BUTTON' || [].some.call(e.childNodes, function (t) { return t.nodeType === 3 && t.textContent.trim(); });
          if (!own) return;
          var q = e.getBoundingClientRect(), c = getComputedStyle(e);
          if (q.width < 3 || q.height < 3 || c.visibility === 'hidden' || c.position === 'fixed' || q.bottom > box.bottom + 2 || q.top < box.top - 2) return;
          bottom = Math.max(bottom, q.bottom);
        });
      })(root);
      return bottom;
    }
    function topOf(root) {
      var top = Infinity;
      [].forEach.call(root.querySelectorAll('img,a,button,h1,h2,h3,p,span'), function (e) {
        var r = e.getBoundingClientRect(), c = getComputedStyle(e);
        if (r.width < 3 || r.height < 3 || c.visibility === 'hidden' || c.position === 'fixed') return;
        top = Math.min(top, r.top);
      });
      return top;
    }
    function fit() {
      [].forEach.call(document.querySelectorAll('[doz_type=section],.section_wrap'), function (s) {
        if (s.closest('#doz_header_wrap') || s.closest('#doz_footer_wrap')) return;
        var hosts = roots(s);
        if (!hosts.length) return;
        // 목록 아래에 다른 내용이 이어지는 섹션(첫 화면 등)은 그대로 둡니다.
        var last = hosts[hosts.length - 1];
        if (s.adkShopPad === undefined) s.adkShopPad = s.style.paddingBottom;
        s.style.setProperty('padding-bottom', s.adkShopPad);
        var r = s.getBoundingClientRect(), b = bottomOf(last.shadowRoot);
        // 상품이 없는 목록은 위젯 안에 잴 글자가 없어서, 섹션 전체(안쪽 섀도 DOM 포함)에서 보이는 내용의 맨 아래를 씁니다.
        if (b === -Infinity) b = deepBottom(s, r);
        if (b !== -Infinity && r.bottom - last.getBoundingClientRect().bottom <= 40) {
          var down = (phone.matches ? 56 : 90) - (r.bottom - b);
          if (down > 10) s.style.setProperty('padding-bottom', Math.round(parseFloat(getComputedStyle(s).paddingBottom) + down) + 'px', 'important');
        }
        // 목록 맨 위가 상단 배너에 붙어 있으면 위도 띄웁니다(첫 화면 제외). 목록 위에 다른 내용이 있는 섹션은 그대로 둡니다.
        if (location.pathname.replace(/\/$/, '') === '') return;
        var first = hosts[0];
        if (s.adkShopTop === undefined) s.adkShopTop = s.style.paddingTop;
        s.style.setProperty('padding-top', s.adkShopTop);
        var st = s.getBoundingClientRect().top;
        if (first.getBoundingClientRect().top - st > 40) return;
        var t = topOf(first.shadowRoot), up = (phone.matches ? 36 : 60) - (t - st);
        if (t !== Infinity && up > 10) s.style.setProperty('padding-top', Math.round(parseFloat(getComputedStyle(s).paddingTop) + up) + 'px', 'important');
      });
    }
    fit();
    [600, 1500, 3500].forEach(function (t) { setTimeout(fit, t); });
    if (phone.addEventListener) phone.addEventListener('change', fit);
  } };

  /* 파트너 샘플 사이트(adkorea.best)의 "애드코리아 샘플사이트" 띠: 화면 맨 아래에 고정되어 회사 안내와 아래쪽 버튼을 가립니다.
   * 띠는 그대로 두고, 띠 높이만큼 페이지 아래를 비우고 떠 있는 버튼을 위로 올립니다. 띠가 없는 사이트에서는 아무 일도 하지 않습니다. */
  FEATURES.sampleBar = { run: function () {
    var lifted = [], basePad = null, count;

    function lift(root, h) {
      [].forEach.call(root.querySelectorAll('*'), function (e) {
        if (e.shadowRoot) lift(e.shadowRoot, h);
        if (e.id === 'doz_sample' || lifted.indexOf(e) >= 0) return;
        var c = getComputedStyle(e);
        if (c.position !== 'fixed' || c.display === 'none') return;
        var size = e.getBoundingClientRect().height, bottom = parseFloat(c.bottom);
        // 화면을 채우는 메뉴·팝업은 건드리지 않습니다.
        if (!size || size > window.innerHeight / 2 || !(bottom >= 0 && bottom < h + 20)) return;
        lifted.push(e);
        e.style.setProperty('bottom', Math.round(bottom + h) + 'px', 'important');
      });
    }
    function fit() {
      var bar = document.getElementById('doz_sample');
      if (!bar) return;
      // 섹션 설정의 기본 여백 5px 은 흰 줄로 보여서 없앱니다. 직접 정한 여백은 그대로 둡니다.
      [].forEach.call(document.querySelectorAll('[doz_type=section]'), function (s) {
        var p = getComputedStyle(s);
        if (p.paddingTop === '5px') s.style.setProperty('padding-top', '0', 'important');
        if (p.paddingBottom === '5px') s.style.setProperty('padding-bottom', '0', 'important');
      });
      var h = bar.getBoundingClientRect().height, c = getComputedStyle(bar);
      if (h < 20 || c.position !== 'fixed') return;
      if (basePad === null) basePad = parseFloat(getComputedStyle(document.body).paddingBottom) || 0;
      document.body.style.setProperty('padding-bottom', Math.round(basePad + h) + 'px', 'important');
      count = lifted.length;
      lift(document, h);
      // 문의하기 버튼이 올라온 버튼과 겹치지 않게 자리를 다시 잡게 합니다.
      if (lifted.length > count) window.dispatchEvent(new Event('resize'));
    }
    // 위젯이 늦게 그려져서 몇 번 다시 봅니다.
    fit();
    [800, 2500, 6000, 12000].forEach(function (t) { setTimeout(fit, t); });
  } };

  /* 모스모스 첫 화면: 마을 그림이 넓은 화면에서도 좌우 끝까지 차고, 도는 영어 띠(MOSSMOS)가 그림 구역 밖으로 나가지 않습니다. */
  FEATURES.mossHero = { only: ['mail69988', 'mosmos'], run: function () {
    var st = document.createElement('style');
    st.textContent = '.ms-hero{overflow:hidden}.ms-hero .ms-map{max-width:none}' +
      /* 그림과 둥근 소개 구역 사이의 크림색 틈을 없앱니다(둥근 모서리 높이만큼 겹침). */
      '.ms-arc{margin-top:-120px}@media (max-width:991px){.ms-arc{margin-top:-50px}}' +
      /* 저장되지 않는 보여 주기용 일정표는 숨깁니다. */
      '.ms-sch{display:none!important}';
    document.head.appendChild(st);
  } };

  /* 아임웹 기본 푸터(대표자 이메일, 호스팅 제공자 줄): 바탕과 글자가 둘 다 밝아서 흰 띠처럼 보이고 글자가 안 보이는 사이트가 있습니다.
   * 그럴 때만 바탕을 아래 회사 안내 띠(또는 글자와 반대되는 색)에 맞춥니다. 글자가 보이는 사이트는 건드리지 않습니다. */
  FEATURES.footerBand = { run: function () {
    function rgb(c) { var m = (c || '').match(/[\d.]+/g); return m ? m.map(Number) : null; }
    function lum(c) { return (0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]) / 255; }
    function line() {
      // 본문 마지막 섹션의 기본 아래 여백 5px 는 푸터 위에 밝은 줄로 보여서 없앱니다.
      var all = [].filter.call(document.querySelectorAll('.section_wrap'), function (x) { return !x.closest('#doz_header_wrap') && !x.closest('#doz_footer_wrap'); });
      var lastSec = all[all.length - 1];
      if (lastSec && !lastSec.style.paddingBottom && getComputedStyle(lastSec).paddingBottom === '5px') lastSec.style.setProperty('padding-bottom', '0', 'important');
    }
    function fit() {
      line();
      var f = document.querySelector('#doz_footer .footer-section');
      if (!f || f.adkBand) return;
      var leaf = [].filter.call(f.querySelectorAll('*'), function (e) { return !e.children.length && e.textContent.trim() && e.offsetHeight; })[0];
      if (!leaf) return;
      var bg = rgb(getComputedStyle(f).backgroundColor), fg = rgb(getComputedStyle(leaf).color);
      if (!bg || !fg) return;
      if (bg.length > 3 && bg[3] === 0) bg = [255, 255, 255];
      // 밝은 바탕에 밝은 글자일 때만 고칩니다.
      if (lum(bg) < 0.6 || lum(fg) < 0.6) return;
      var bar = document.querySelector('.adk-st'), to = bar ? rgb(getComputedStyle(bar).backgroundColor) : null;
      if (!to || (to.length > 3 && to[3] === 0) || Math.abs(lum(to) - lum(fg)) <= 0.35) to = lum(fg) > 0.5 ? [34, 34, 34] : [255, 255, 255];
      f.style.setProperty('background-color', 'rgb(' + to.slice(0, 3).join(',') + ')', 'important');
      f.adkBand = 1;
    }
    fit();
    [800, 2500].forEach(function (t) { setTimeout(fit, t); });
  } };

  var site = location.hostname.split('.')[0];
  window.ADK_COMMON = { version: VERSION, site: site, failed: [] };

  // 관리자와 편집 화면에서는 실행하지 않습니다.
  if (/^\/admin/.test(location.pathname) || window.top !== window.self) return;

  function start() {
    Object.keys(FEATURES).forEach(function (name) {
      var f = FEATURES[name];
      if (f.only && f.only.indexOf(site) < 0) return;
      // 기능 하나가 실패해도 나머지와 사이트는 그대로 동작합니다.
      try { f.run(site); } catch (e) { window.ADK_COMMON.failed.push(name + ': ' + e.message); }
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
