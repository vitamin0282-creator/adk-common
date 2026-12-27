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

  var VERSION = '2026-12-27b';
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
