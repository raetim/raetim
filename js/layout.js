/* ------------------------------------------------------------
   공통 레이아웃 (모든 페이지에서 가장 먼저 불러옵니다)
   - 메뉴 버튼 / 메뉴 패널 / 푸터 / (raetim) 배경 / 우측 하단 SNS 를 한 곳에서 만듭니다.
   - 메뉴 항목이나 SNS 링크를 바꾸려면 아래 MENUS, SNS 만 고치면 됩니다.
   - 각 html 의 <body> 에 아래 두 가지를 적어주세요.
       data-site="raetim" 또는 "raemin"   : 어느 쪽 사이트인지
       data-home                           : 그 사이트의 메인 페이지일 때만 (메뉴의 main 을 숨김)
------------------------------------------------------------ */
(function () {
  var body = document.body;
  var site = body.dataset.site || 'raetim';
  var isHome = body.hasAttribute('data-home');

  /* [이름, 주소, 추가 class, 위치]
     위치: top = 메인 화면 안의 목록(사이드바 위쪽), bottom = 따로 열리는 화면(사이드바 아래쪽),
           panel = 모바일 메뉴에만 나오는 "main" */
  var MENUS = {
    raetim: [
      ['main', 'index.html', '', 'panel'],
      ['news', 'news.html', '', 'top'],
      ['music', 'music.html', '', 'top', ['music.html', 'album.html']],
      ['video', 'video.html', '', 'top'],
      ['profile', 'profile.html', '', 'bottom'],
      ['@raemin2scence', 'raemin2scence.html', 'menu-raemin', 'bottom']
    ],
    raemin: [
      ['main', 'raemin2scence.html', '', 'panel'],
      ['about', 'about.html', '', 'top'],
      ['mv', 'works.html?type=mv&v=20261123l', '', 'top'],
      ['illust', 'works.html?type=illust&v=20261123l', '', 'top'],
      ['contact', 'contact.html', '', 'top'],
      ['@raetim', 'index.html', 'menu-raetim', 'top']
    ]
  };
  var homeHref = site === 'raetim' ? 'index.html' : 'raemin2scence.html';
  /* 같은 페이지 안의 이동은 #주소 만 쓰도록 바꿔줍니다 */
  function localize(href) {
    return (isHome && href.indexOf(homeHref + '#') === 0) ? href.slice(homeHref.length) : href;
  }

  /* raetim 사이트 우측 하단 고정 SNS */
  var SNS = [
    {href:'https://instagram.com/r.ae.t.im', label:'Instagram', ext:true, svg:'<path d="M7.2 3.5H16.8A3.7 3.7 0 0 1 20.5 7.2V16.8A3.7 3.7 0 0 1 16.8 20.5H7.2A3.7 3.7 0 0 1 3.5 16.8V7.2A3.7 3.7 0 0 1 7.2 3.5Z"/><circle cx="12" cy="12" r="4.1"/><path d="M17 7.1L17.05 7.1"/>'},
    {href:'https://youtube.com/@raetim', label:'YouTube', ext:true, svg:'<path d="M3.2 7.2Q3.2 5.6 4.8 5.4C9 4.8 15 4.8 19.2 5.4Q20.8 5.6 20.8 7.2L20.8 16.8Q20.8 18.4 19.2 18.6C15 19.2 9 19.2 4.8 18.6Q3.2 18.4 3.2 16.8Z"/><path d="M10 9.4L15 12L10 14.6Z"/>'},
    {href:'https://soundcloud.com/raetim', label:'SoundCloud', ext:true, svg:'<path d="M3.2 13.4V16.6"/><path d="M5.6 11.8V17.2"/><path d="M8 18V10"/><path d="M8 10Q10 7.8 13.2 8.2Q15.6 8.5 16.4 10.6Q20.8 10.2 20.8 14.2Q20.6 18 17 18H8"/>'},
    {href:'mailto:raetim@naver.com', label:'Email', ext:false, svg:'<path d="M3.4 5.8H20.6V18.2H3.4Z"/><path d="M3.6 6.4L12 12.8L20.4 6.4"/>'}
  ];

  var items = MENUS[site].filter(function (m) { return !(isHome && m[3] === 'panel'); });

  var html = '';
  if (site === 'raetim') {
    html += '<div class="site-bg"></div>';
    /* 손그림 같은 거친 가장자리 + 마커가 마른 듯한 질감 */
    html += '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>' +
      '<filter id="snsRough" x="-15%" y="-15%" width="130%" height="130%">' +
      '<feTurbulence type="fractalNoise" baseFrequency="0.07" numOctaves="2" seed="2" result="warp"/>' +
      '<feDisplacementMap in="SourceGraphic" in2="warp" scale="1.6" xChannelSelector="R" yChannelSelector="G"/>' +
      '</filter></defs></svg>';
    html += '<div class="side-social">' + SNS.map(function (s) {
      return '<a href="' + s.href + '" aria-label="' + s.label + '"' +
        (s.ext ? ' target="_blank" rel="noopener"' : '') +
        '><svg viewBox="0 0 24 24"><g filter="url(#snsRough)">' + s.svg + '</g></svg></a>';
    }).join('') + '</div>';
  }
  html += '<nav id="siteNav"><button class="menu-btn" id="menuBtn" aria-label="메뉴 열기">' +
    '<span></span><span></span><span></span></button></nav>';
  html += '<div class="menu-panel" id="menuPanel">' + items.map(function (m) {
    return '<a href="' + localize(m[1]) + '" class="menu-link' + (m[2] ? ' ' + m[2] : '') + '">' + m[0] + '</a>';
  }).join('') + '</div>';
  /* 왼쪽 사이드바 (넓은 화면에서만 보임): 위쪽 = 메인 화면 안의 목록, 아래쪽 = 따로 열리는 화면 */
  var logoSrc = site === 'raetim' ? 'images/logo-raetim.png?side' : 'images/logo-raemin2sence.png';
  var here = location.pathname.split('/').pop() || homeHref;
  function sideLinks(pos) {
    return MENUS[site].filter(function (m) { return m[3] === pos; }).map(function (m) {
      var cur = m[4] ? [].concat(m[4]).indexOf(here) >= 0 : (m[1].indexOf('#') < 0 && m[1].split('?')[0] === here);
      if (cur && m[1].indexOf('type=') >= 0) {   /* works.html?type=mv / illust 는 종류까지 같아야 현재 위치 */
        var want = (m[1].match(/type=(\w+)/) || [])[1];
        cur = want === (new URLSearchParams(location.search).get('type') || 'mv');
      }
      return '<a href="' + localize(m[1]) + '" class="side-link' + (m[2] ? ' ' + m[2] : '') +
        (cur ? ' is-current' : '') + '" data-key="' + m[0] + '">' + m[0] + '</a>';
    }).join('');
  }
  html += '<aside class="site-sidebar" id="siteSidebar">' +
    '<a class="side-logo" href="' + (isHome ? '#' : homeHref) + '" aria-label="' + site + '">' +
    '<img src="' + logoSrc + '" alt="' + site + '"></a>' +
    '<div class="side-menu">' +
    '<div class="side-group">' + sideLinks('top') + '</div>' +
    '<div class="side-group side-group-bottom">' + sideLinks('bottom') + '</div>' +
    '</div></aside>';
  body.insertAdjacentHTML('afterbegin', html);
  var sb = document.getElementById('siteSidebar');
  if (sb && !sb.querySelector('.is-current')) sb.classList.add('side-none');

  /* 푸터: 스크롤 영역 맨 아래 */
  var wrap = document.querySelector('.scroll-wrap') || body;
  wrap.insertAdjacentHTML('beforeend',
    '<footer><img class="footer-logo" src="images/' + (site === 'raemin' ? 'footer-logo-dark.png' : 'footer-logo.png') + '" alt="raetim"></footer>');

  /* 로딩 화면: 불러오는 데 시간이 걸릴 때(0.4초 넘게)만 나타나고, 다 불러오면 서서히 사라짐 */
  var loader = document.getElementById('pageLoader');
  if (loader) {
    var hidden = false, shown = false, shownAt = 0;
    var SHOW_AFTER = 400;
    var showTimer = setTimeout(function () {
      if (hidden) return;
      shown = true; shownAt = Date.now();
      var from = window.__loaderFrom;   /* 다른 사이트에서 왔으면 이전 사이트 배경색에서 시작해서 부드럽게 바뀜 */
      if (from) {
        loader.style.background = from;
        loader.classList.add('show');
        requestAnimationFrame(function () { requestAnimationFrame(function () {
          loader.style.transition = 'opacity .25s ease, background-color 1.1s ease';
          loader.style.background = '';
        }); });
      } else {
        loader.classList.add('show');
      }
    }, Math.max(0, SHOW_AFTER - (window.performance ? performance.now() : 0)));
    var removeLoader = function () { if (loader.parentNode) loader.parentNode.removeChild(loader); };
    var doHide = function () {
      if (hidden) return; hidden = true;
      clearTimeout(showTimer);
      if (!shown) { removeLoader(); return; }   /* 금방 불러왔으면 로딩 화면은 아예 보이지 않음 */
      var minShow = window.__loaderFrom ? 1400 : 700;   /* 한 번 나타나면 깜빡이지 않게 잠깐은 유지 */
      var wait = Math.max(0, minShow - (Date.now() - shownAt));
      setTimeout(function () {
        loader.style.transition = '';
        loader.classList.remove('show');
        setTimeout(removeLoader, 800);
      }, wait);
    };
    /* 글꼴과 페이지 안의 모든 이미지(자바스크립트로 나중에 붙는 것 포함)가 준비될 때까지 기다림 */
    var imgsReady = function () {
      var list = Array.prototype.slice.call(document.images).filter(function (im) { return !im.complete; });
      return Promise.all(list.map(function (im) {
        return new Promise(function (r) { im.addEventListener('load', r); im.addEventListener('error', r); });
      }));
    };
    var waitAll = function () {
      var fonts = (document.fonts && document.fonts.ready) ? document.fonts.ready : Promise.resolve();
      fonts.then(imgsReady).then(function () {
        setTimeout(function () {
          imgsReady().then(doHide);   /* 한 번 더 확인: 뒤늦게 추가된 이미지 */
        }, 150);
      });
    };
    if (document.readyState === 'complete') waitAll();
    else window.addEventListener('load', waitAll);
    setTimeout(doHide, 12000);   /* 너무 오래 걸리면 그냥 열기 */
  }

  /* 메뉴 동작 */
  document.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  var menuBtn = document.getElementById('menuBtn');
  var menuPanel = document.getElementById('menuPanel');
  function closeMenu() {
    menuPanel.classList.remove('open');
    menuBtn.classList.remove('open');
  }
  menuBtn.addEventListener('click', function () {
    var willOpen = !menuPanel.classList.contains('open');
    menuPanel.classList.toggle('open', willOpen);
    menuBtn.classList.toggle('open', willOpen);
  });
  document.querySelectorAll('.menu-link').forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });
  menuPanel.addEventListener('click', function (e) {
    if (e.target === menuPanel) closeMenu();
  });
})();
