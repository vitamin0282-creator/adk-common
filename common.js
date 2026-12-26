/* 디자인천사 샘플 사이트 공통 기능
 * 이 파일을 고치면 연결 코드(ADK-COMMON)가 들어 있는 모든 샘플에 함께 반영됩니다. (약 10~20분)
 * 문의하기 버튼과 최근 본 상품은 각 사이트의 Footer Code 안에 이미 들어 있습니다. 여기서 다시 만들지 마세요.
 *
 * 새 기능은 FEATURES 에 추가합니다.
 *   이름: { only: ['mail53595'], run: function (site) { ... } }
 *   only 를 빼면 모든 샘플에서 실행됩니다.
 */
(function () {
  'use strict';
  if (window.ADK_COMMON) return;

  var VERSION = '2026-12-26';
  var FEATURES = {};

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
