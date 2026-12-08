/*!
 * ZYS-01 // DESKTOP PET  ·  v1.0
 * 为 https://yongsenzhang.github.io/cv1/ 定制的网页桌宠
 * ------------------------------------------------------------------
 * 设计语言完全取自原站：
 *   底色 #171419 / 米白 #f7f4ed / 芥末黄 #f2c45f / 玫红 #ff3f87
 *   字体 Space Grotesk + DM Mono，星形 ★ 母题，唱片轨道隐喻
 *
 * 安装（两种任选）：
 *   1) 把本文件放到站点根目录，在 </body> 前加：
 *      <script src="desktop-pet.js" defer></script>
 *   2) 或直接把整个文件内容粘进现有 script.js（放在最后）
 *
 * 操作：
 *   单击桌宠      打开指令菜单
 *   拖动桌宠      改位置（自动记忆）
 *   Alt + P       打开 / 关闭菜单
 *   Alt + H       隐藏 / 显示桌宠
 *   悬停元素      桌宠会给出中文提示并框住目标
 *   选中指令      桌宠飞过去，替你按下那个真实按钮
 * ------------------------------------------------------------------
 */
(function () {
  'use strict';

  if (window.__ZYS_PET__) return;
  window.__ZYS_PET__ = true;

  /* ============================ 配置 ============================ */
  const CFG = {
    storeKey: 'zys-pet-v1',      // 位置记忆
    hints: true,                 // 悬停提示
    greetDelay: 1100,            // 首次打招呼延时
    hintCooldown: 900,           // 提示冷却，避免刷屏
    flyMs: 580,                  // 飞行时长
    pressMs: 220                 // 按压时长
  };

  const ACCENT = '#f2c45f';
  const RM = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  const q = (s, r) => (r || document).querySelector(s);
  const qa = (s, r) => Array.prototype.slice.call((r || document).querySelectorAll(s));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const pad2 = n => String(n).padStart(2, '0');

  /* ============================ 样式 ============================ */
  const CSS = `
  :host { all: initial; }
  .pet-stage{
    position:fixed; inset:0; z-index:60; pointer-events:none;
    font-family:'DM Mono', ui-monospace, SFMono-Regular, Menlo, Consolas,
                'PingFang SC','Hiragino Sans GB','Microsoft YaHei', sans-serif;
    -webkit-font-smoothing:antialiased; color:#f7f4ed;
    --line:rgba(255,255,255,.24);
    --accent:#f2c45f; --rose:#ff3f87; --paper:#171419; --ink:#f7f4ed; --muted:#e3d2da;
  }
  .pet-stage *{ box-sizing:border-box; }

  /* 定位锚点：位置由 transform 驱动，飞行时的过渡就挂在这里 */
  .pet-anchor{
    position:absolute; left:0; top:0; width:0; height:0;
    transition:transform ${CFG.flyMs}ms cubic-bezier(.2,.75,.2,1);
    will-change:transform;
  }
  .pet-anchor.is-drag{ transition:none; }

  /* ---------------------------- 本体 ---------------------------- */
  .pet-body{
    position:absolute; left:0; top:0; width:64px; height:64px; margin:-32px 0 0 -32px;
    pointer-events:auto; cursor:grab; touch-action:none;
    animation:pet-float 5.6s ease-in-out infinite;
    -webkit-tap-highlight-color:transparent;
  }
  .pet-anchor.is-drag .pet-body{ animation:none; cursor:grabbing; }
  .pet-anchor.is-drag .pet-orbit{ animation-play-state:paused; }

  .pet-art{
    position:absolute; inset:0; transform-origin:50% 76%;
    transition:transform .3s cubic-bezier(.2,.7,.2,1);
  }
  .pet-anchor.is-drag .pet-art{ transform:scale(1.08) rotate(-5deg); }
  .pet-art.is-fly{ transform:scale(1.12) rotate(9deg); }
  .pet-art.is-press{ transform:scale(.84,1.1) translateY(4px); }

  .pet-star{ position:absolute; inset:0; width:100%; height:100%;
    filter:drop-shadow(0 0 9px rgba(242,196,95,.55)) drop-shadow(0 8px 16px rgba(0,0,0,.5)); }
  .pet-face{ position:absolute; inset:0; width:100%; height:100%; pointer-events:none; }
  .eyes-track{ transform:translate(var(--ex,0px), var(--ey,0px)); transition:transform .35s ease-out; }

  .pet-orbit{
    position:absolute; inset:-11px; border-radius:50%;
    border:1px solid rgba(255,63,135,.45);
    animation:pet-orbit 9s linear infinite;
    pointer-events:none;
  }
  .pet-orbit i{
    position:absolute; top:-3.5px; left:50%; width:7px; height:7px; margin-left:-3.5px;
    border-radius:50%; background:#ff9abb;
    box-shadow:0 0 8px #ff9abb, 0 0 18px rgba(255,63,135,.85);
  }

  .pet-tag{
    position:absolute; left:50%; top:100%; margin-top:3px; transform:translateX(-50%);
    font-size:8px; letter-spacing:.18em; color:rgba(247,244,237,.5);
    white-space:nowrap; pointer-events:none; text-transform:uppercase;
    opacity:0; transition:opacity .3s;
  }
  .pet-body:hover .pet-tag, .pet-anchor.is-open .pet-tag{ opacity:1; }
  .pet-tag.is-right{ left:auto; right:-4px; transform:none; }

  /* --------------------------- 气泡 ---------------------------- */
  .pet-bubble{
    position:absolute; bottom:54px; width:250px; padding:10px 12px 11px;
    background:linear-gradient(180deg, rgba(23,20,25,.97), rgba(14,12,16,.98));
    border:1px solid var(--line); border-radius:2px;
    box-shadow:0 16px 38px rgba(0,0,0,.5), inset 0 0 0 1px rgba(255,255,255,.04);
    opacity:0; transform:translateY(9px); pointer-events:none;
    transition:opacity .28s ease, transform .36s cubic-bezier(.2,.7,.2,1);
  }
  .pet-bubble.is-on{ opacity:1; transform:none; }
  .pet-bubble:after{
    content:''; position:absolute; bottom:-5px; left:var(--tail,50%); width:9px; height:9px;
    margin-left:-5px; background:#100e13;
    border-right:1px solid var(--line); border-bottom:1px solid var(--line);
    transform:rotate(45deg);
  }
  .bubble-kicker{ display:block; margin-bottom:5px; color:var(--accent);
    font-size:8px; letter-spacing:.18em; text-transform:uppercase; }
  .bubble-text{ display:block; color:var(--ink); font-size:11.5px; line-height:1.65; letter-spacing:.01em; }
  .bubble-text b{ color:var(--accent); font-weight:500; }

  /* --------------------------- 菜单 ---------------------------- */
  .pet-menu{
    position:absolute; bottom:54px; width:250px; padding:6px;
    background:rgba(18,16,20,.975); border:1px solid var(--line);
    box-shadow:0 20px 46px rgba(0,0,0,.58), inset 0 0 0 1px rgba(255,255,255,.04);
    opacity:0; transform:translateY(10px) scale(.97); transform-origin:bottom center;
    pointer-events:none; transition:opacity .22s ease, transform .3s cubic-bezier(.2,.7,.2,1);
  }
  .pet-menu.is-on{ opacity:1; transform:none; pointer-events:auto; }
  .pet-menu-head{
    display:flex; justify-content:space-between; padding:5px 8px 8px;
    color:var(--accent); font-size:8px; letter-spacing:.18em;
    border-bottom:1px solid rgba(255,255,255,.12); margin-bottom:3px;
  }
  .pet-cmd{
    display:grid; grid-template-columns:20px 1fr auto; align-items:center; gap:8px;
    width:100%; padding:7px 8px; border:0; background:none; color:var(--ink);
    font:inherit; font-size:9.5px; letter-spacing:.07em; text-align:left; cursor:pointer;
    transition:background .16s, color .16s;
  }
  .pet-cmd:hover, .pet-cmd:focus-visible{ background:var(--accent); color:#171419; outline:none; }
  .pet-cmd:active{ background:#e0ae4d; }
  .cmd-no{ font-size:8px; opacity:.55; }
  .cmd-zh{ font-size:9.5px; letter-spacing:0; opacity:.62; }
  .pet-cmd:hover .cmd-no, .pet-cmd:hover .cmd-zh{ opacity:.85; }
  .pet-menu-foot{
    display:flex; justify-content:space-between; padding:8px 8px 3px; margin-top:3px;
    border-top:1px solid rgba(255,255,255,.12);
    color:rgba(247,244,237,.42); font-size:7.5px; letter-spacing:.16em;
  }

  /* ------------------- 高亮框 + 按压波纹 ----------------------- */
  .pet-spot{
    position:fixed; border:1px solid rgba(242,196,95,.85); border-radius:2px;
    box-shadow:0 0 0 3px rgba(242,196,95,.12), 0 0 20px rgba(255,63,135,.22);
    pointer-events:none; transition:all .3s cubic-bezier(.2,.7,.2,1); opacity:0;
  }
  .pet-spot.is-on{ opacity:1; }
  .pet-spot:before, .pet-spot:after{ content:''; position:absolute; width:7px; height:7px; border:1px solid var(--accent); }
  .pet-spot:before{ top:-3px; left:-3px; border-right:0; border-bottom:0; }
  .pet-spot:after{ bottom:-3px; right:-3px; border-left:0; border-top:0; }
  .spot-tag{
    position:absolute; left:-1px; top:-18px; padding:2px 6px 3px;
    background:var(--accent); color:#171419;
    font-size:7.5px; letter-spacing:.14em; text-transform:uppercase; white-space:nowrap;
  }

  .pet-ripple{ position:fixed; width:0; height:0; pointer-events:none; }
  .pet-ripple i{
    position:absolute; left:0; top:0; width:16px; height:16px; margin:-8px 0 0 -8px;
    border:1px solid var(--accent); border-radius:50%;
    animation:pet-ripple .78s cubic-bezier(.2,.7,.2,1) forwards;
  }
  .pet-ripple b{
    position:absolute; left:0; top:0; margin:-9px 0 0 -9px; color:var(--accent);
    font-size:17px; line-height:1; animation:pet-burst .72s ease-out forwards;
    text-shadow:0 0 10px rgba(255,63,135,.85);
  }

  /* ---------------------------- 动画 --------------------------- */
  @keyframes pet-float{
    0%,100%{ transform:translateY(0); }
    50%{ transform:translateY(-7px); }
  }
  @keyframes pet-orbit{
    from{ transform:rotate(-22deg) scaleY(.36); }
    to{ transform:rotate(338deg) scaleY(.36); }
  }
  @keyframes pet-blink{
    0%,90%,100%{ transform:scaleY(1); }
    94%{ transform:scaleY(.08); }
  }
  @keyframes pet-ripple{
    0%{ transform:scale(.25); opacity:.95; }
    100%{ transform:scale(6.5); opacity:0; }
  }
  @keyframes pet-burst{
    0%{ transform:scale(.3) rotate(-25deg); opacity:0; }
    40%{ transform:scale(1.15) rotate(6deg); opacity:1; }
    100%{ transform:scale(.6) rotate(22deg); opacity:0; }
  }
  .eyes-blink{ transform-box:fill-box; transform-origin:center; animation:pet-blink 4.8s infinite; }

  @media (prefers-reduced-motion: reduce){
    .pet-body, .pet-orbit, .eyes-blink{ animation:none !important; }
    .pet-anchor{ transition-duration:80ms; }
  }
  @media (max-width:720px){
    .pet-body{ width:56px; height:56px; margin:-28px 0 0 -28px; }
    .pet-bubble, .pet-menu{ width:min(232px, calc(100vw - 28px)); }
  }
  `;

  /* ============================ 结构 ============================ */
  const STAR_PATH =
    'M50 5 L62.5 34.6 L94.4 37.5 L69.6 58.6 L77.6 90.2 L50 72.2 L22.4 90.2 L30.4 58.6 L5.6 37.5 L37.5 34.6 Z';

  const MARKUP = `
  <div class="pet-stage" part="stage">
    <div class="pet-anchor">
      <div class="pet-menu" role="menu" aria-label="桌宠指令"></div>

      <div class="pet-bubble" role="status" aria-live="polite">
        <span class="bubble-kicker"></span>
        <span class="bubble-text"></span>
      </div>

      <div class="pet-body" role="button" tabindex="0"
           aria-label="桌宠助手 ZYS-01，单击打开指令菜单，可拖动">
        <div class="pet-art">
          <div class="pet-orbit"><i></i></div>

          <svg class="pet-star" viewBox="0 0 100 100" aria-hidden="true">
            <defs>
              <linearGradient id="zysPg" x1="16%" y1="4%" x2="84%" y2="98%">
                <stop offset="0" stop-color="#fff6d5"/>
                <stop offset=".33" stop-color="#f2c45f"/>
                <stop offset=".70" stop-color="#ff9d5c"/>
                <stop offset="1" stop-color="#ff3f87"/>
              </linearGradient>
              <radialGradient id="zysGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0" stop-color="#f2c45f" stop-opacity=".5"/>
                <stop offset="1" stop-color="#f2c45f" stop-opacity="0"/>
              </radialGradient>
            </defs>
            <circle cx="50" cy="50" r="49" fill="url(#zysGlow)"/>
            <path d="${STAR_PATH}" fill="url(#zysPg)"
                  stroke="rgba(255,246,214,.55)" stroke-width="1.2" stroke-linejoin="round"/>
            <path d="M50 14 L57.5 31.5" stroke="rgba(255,255,255,.7)" stroke-width="1.7"
                  stroke-linecap="round" opacity=".65"/>
          </svg>

          <svg class="pet-face" viewBox="0 0 100 100" aria-hidden="true">
            <g class="eyes-track">
              <g class="eyes-blink">
                <rect x="35" y="41" width="9" height="10" rx="4.5" fill="#241722"/>
                <rect x="56" y="41" width="9" height="10" rx="4.5" fill="#241722"/>
                <circle cx="38" cy="44" r="1.6" fill="#fff8e6"/>
                <circle cx="59" cy="44" r="1.6" fill="#fff8e6"/>
              </g>
              <path d="M43.5 58 Q50 64 56.5 58" fill="none" stroke="#241722"
                    stroke-width="2.6" stroke-linecap="round"/>
            </g>
          </svg>
        </div>
        <div class="pet-tag">ZYS-01 · ASSIST</div>
      </div>
    </div>

    <div class="pet-spot"><span class="spot-tag"></span></div>
  </div>`;

  function mount() {
    const host = document.createElement('div');
    host.id = 'zys-pet-host';
    const shadow = host.attachShadow({ mode: 'open' });
    shadow.innerHTML = '<style>' + CSS + '</style>' + MARKUP;
    document.body.appendChild(host);

    /* ---------------------------- 引用 ---------------------------- */
    const stage   = shadow.querySelector('.pet-stage');
    const anchor  = shadow.querySelector('.pet-anchor');
    const body    = shadow.querySelector('.pet-body');
    const art     = shadow.querySelector('.pet-art');
    const face    = shadow.querySelector('.pet-face');
    const bubble  = shadow.querySelector('.pet-bubble');
    const bubKick = shadow.querySelector('.bubble-kicker');
    const bubText = shadow.querySelector('.bubble-text');
    const menu    = shadow.querySelector('.pet-menu');
    const tagEl   = shadow.querySelector('.pet-tag');
    const spot    = shadow.querySelector('.pet-spot');
    const spotTag = shadow.querySelector('.spot-tag');

    /* ---------------------------- 状态 ---------------------------- */
    const S = {
      x: 0, y: 0,                 // 当前中心点（视口坐标）
      home: null,                 // 停靠点
      dragging: false,
      moved: false,
      menuOpen: false,
      tour: false,
      bubbleTimer: 0,
      lastHintAt: 0,
      hoverEl: null
    };

    const defaultHome = () => {
      const w = innerWidth, h = innerHeight, small = w < 720;
      return { x: w - (small ? 48 : 70), y: h - (small ? 96 : 112) };
    };
    const bound = (x, y) => ({
      x: clamp(x, 38, innerWidth - 38),
      y: clamp(y, 48, innerHeight - 48)
    });

    try {
      const saved = JSON.parse(localStorage.getItem(CFG.storeKey) || 'null');
      if (saved && typeof saved.x === 'number') {
        S.home = bound(saved.x, saved.y);
      }
    } catch (e) { /* 忽略隐私模式报错 */ }
    if (!S.home) S.home = defaultHome();
    S.x = S.home.x; S.y = S.home.y;

    /* ------------------------- 位置与浮层布局 --------------------- */
    function place(x, y, animate) {
      const p = bound(x, y);
      S.x = p.x; S.y = p.y;
      if (!animate || RM) {
        anchor.style.transition = 'none';
        anchor.style.transform = 'translate3d(' + p.x + 'px,' + p.y + 'px,0)';
        void anchor.offsetWidth;
        anchor.style.transition = '';
      } else {
        anchor.style.transform = 'translate3d(' + p.x + 'px,' + p.y + 'px,0)';
      }
      layoutFloaters();
    }

    function layoutFloaters() {
      const w = innerWidth;
      const maxLeft = Math.max(12, w - 262);
      const menuLeft = clamp(S.x - 125, 12, maxLeft);
      const bubLeft  = clamp(S.x - 125, 12, maxLeft);
      menu.style.left = (menuLeft - S.x) + 'px';
      bubble.style.left = (bubLeft - S.x) + 'px';
      // 气泡小尖角对准桌宠，但要留在气泡宽度之内
      const bw = bubble.offsetWidth || 250;
      bubble.style.setProperty('--tail', clamp(S.x - bubLeft, 16, bw - 16) + 'px');
      // 靠右时脚标改为右对齐，避免被裁掉
      tagEl.classList.toggle('is-right', S.x > w - 92);
    }

    /* ---------------------------- 说话 ---------------------------- */
    function say(kicker, text, ms) {
      bubKick.textContent = kicker;
      bubText.innerHTML = text;
      bubble.classList.add('is-on');
      clearTimeout(S.bubbleTimer);
      if (ms !== 0) S.bubbleTimer = setTimeout(() => bubble.classList.remove('is-on'), ms || 3200);
    }
    function hush() {
      clearTimeout(S.bubbleTimer);
      bubble.classList.remove('is-on');
    }

    /* ---------------------------- 高亮框 -------------------------- */
    function spotOn(el, label) {
      const r = el.getBoundingClientRect();
      if (r.width < 2 || r.height < 2) return;
      spot.style.left = (r.left - 7) + 'px';
      spot.style.top = (r.top - 7) + 'px';
      spot.style.width = (r.width + 14) + 'px';
      spot.style.height = (r.height + 14) + 'px';
      spotTag.textContent = label || '';
      spot.classList.add('is-on');
    }
    function spotOff() { spot.classList.remove('is-on'); }

    function rippleAt(x, y) {
      const n = document.createElement('div');
      n.className = 'pet-ripple';
      n.style.left = x + 'px';
      n.style.top = y + 'px';
      n.innerHTML = '<i></i><b>★</b>';
      stage.appendChild(n);
      setTimeout(() => n.remove(), 900);
    }

    function look(el) {
      const r = el.getBoundingClientRect();
      const dx = (r.left + r.width / 2) - S.x;
      const dy = (r.top + r.height / 2) - S.y;
      const d = Math.hypot(dx, dy) || 1;
      const k = Math.min(3.4, d / 45);
      face.style.setProperty('--ex', (dx / d * k).toFixed(2) + 'px');
      face.style.setProperty('--ey', (dy / d * k).toFixed(2) + 'px');
    }

    /* --------------------------- 飞行 / 按压 ---------------------- */
    async function flyTo(el, lift) {
      const r = el.getBoundingClientRect();
      const tx = clamp(r.left + r.width / 2, 42, innerWidth - 42);
      const ty = clamp(r.top + (typeof lift === 'number' ? lift : -34), 50, innerHeight - 50);
      art.classList.add('is-fly');
      place(tx, ty, true);
      await wait(RM ? 80 : CFG.flyMs);
      art.classList.remove('is-fly');
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    }

    async function press(el, label) {
      const r = el.getBoundingClientRect();
      spotOn(el, label || readLabel(el));
      rippleAt(r.left + r.width / 2, r.top + r.height / 2);
      art.classList.add('is-press');
      await wait(RM ? 40 : CFG.pressMs);
      art.classList.remove('is-press');
      try { el.click(); } catch (e) { /* 某些元素不可点，忽略 */ }
      await wait(RM ? 60 : 620);
      spotOff();
    }

    function goHome(delay) {
      setTimeout(() => {
        if (S.dragging || S.menuOpen || S.tour) return;
        place(S.home.x, S.home.y, true);
        face.style.setProperty('--ex', '0px');
        face.style.setProperty('--ey', '0px');
      }, delay || 0);
    }

    const isVisible = el => {
      if (!el || !el.getClientRects().length) return false;
      const r = el.getBoundingClientRect();
      if (r.width < 2 || r.height < 2) return false;
      const cs = getComputedStyle(el);
      return cs.visibility !== 'hidden' && cs.display !== 'none' && Number(cs.opacity) > 0.05;
    };

    const key = code => {
      document.dispatchEvent(new KeyboardEvent('keydown', { code: code, key: code, bubbles: true }));
    };

    /* ----------------------- 执行一个真实点击 ---------------------- */
    async function runOn(el, fallback, missing) {
      if (el && isVisible(el)) {
        await flyTo(el);
        await press(el);
        if (!S.tour) goHome(140);
        return true;
      }
      if (fallback) {
        say('FALLBACK', fallback.tip || '目标不在视野内，改用快捷键');
        fallback.fn();
        if (!S.tour) goHome(140);
        return true;
      }
      say('NOTICE', missing || '这一刻找不到那个按钮', 2400);
      goHome(140);
      return false;
    }

    const act = (sel, fallback, missing) => runOn(sel ? q(sel) : null, fallback, missing);

    /* ---------------------------- 指令表 -------------------------- */
    const ACTIONS = [
      {
        id: 'enter', label: 'ENTER ARCHIVE', zh: '进入档案',
        visible: () => !!q('#entryScreen'),
        run: () => act('#entryPlanet', { fn: () => key('Enter'), tip: '改用 ENTER 键' })
      },
      {
        id: 'play', label: 'PLAY / PAUSE', zh: '播放·暂停',
        run: () => act('#playMain', { fn: () => key('Space'), tip: '改用空格键' })
      },
      {
        id: 'prev', label: 'PREV TRACK', zh: '上一章',
        run: () => step(-1)
      },
      {
        id: 'next', label: 'NEXT TRACK', zh: '下一章',
        run: () => step(1)
      },
      {
        id: 'top', label: 'BACK TO TOP', zh: '回到顶部',
        run: () => act('.brand', { fn: () => scrollTo({ top: 0, behavior: 'smooth' }) })
      },
      {
        id: 'gallery', label: 'OPEN GALLERY', zh: '打开作品图',
        run: () => act('.portfolio-thumb', null, '这一章没有可展开的图片')
      },
      {
        id: 'talk', label: "LET'S TALK", zh: '联系方式',
        run: () => act('#talkLink', null, '没找到 LET\'S TALK 入口')
      },
      {
        id: 'tour', label: 'AUTO TOUR', zh: '自动导览',
        run: () => toggleTour()
      },
      {
        id: 'close', label: 'CLOSE VIEWER', zh: '关闭阅览器',
        visible: () => !!q('#portfolioLightbox.open'),
        run: () => act('#lightboxClose', { fn: () => key('Escape'), tip: '改用 ESC 键' })
      }
    ];

    function step(dir) {
      const tracks = qa('.track');
      if (!tracks.length) {
        key(dir > 0 ? 'ArrowRight' : 'ArrowLeft');
        return Promise.resolve(false);
      }
      const cur = q('.track.active');
      const i = cur ? tracks.indexOf(cur) : -1;
      const n = i < 0 ? 0 : (i + dir + tracks.length) % tracks.length;
      return runOn(tracks[n], null, '这一章还没加载出来');
    }

    /* ---------------------------- 自动导览 ------------------------ */
    async function toggleTour() {
      if (S.tour) { stopTour('导览已停止'); return; }
      const tracks = qa('.track');
      if (!tracks.length) { say('TOUR', '没有可以导览的章节', 2600); return; }
      S.tour = true;
      S.menuOpen && closeMenu();
      say('AUTO TOUR', '开始自动导览，点我一下即可停止', 2200);
      for (let i = 0; i < tracks.length && S.tour; i++) {
        const btn = tracks[i];
        if (!btn || !isVisible(btn)) continue;
        const name = readLabel(btn) || ('TRACK ' + pad2(i + 1));
        say('TRACK ' + pad2(i + 1) + ' / ' + pad2(tracks.length), '正在翻阅 <b>' + name + '</b>');
        await flyTo(btn);
        await press(btn, name);
        await wait(RM ? 200 : 1100);
      }
      if (S.tour) say('TOUR END', '全部章节看完了，需要我回到哪一章？', 3600);
      stopTour();
    }
    function stopTour(msg) {
      S.tour = false;
      if (msg) say('TOUR', msg, 2200);
      goHome(200);
    }

    /* ---------------------------- 菜单 ---------------------------- */
    function buildMenu() {
      const list = ACTIONS.filter(a => !a.visible || a.visible());
      let html = '<div class="pet-menu-head"><span>ASSISTANT</span><span>' +
                 pad2(list.length) + ' CMDS</span></div>';
      list.forEach((a, i) => {
        html += '<button class="pet-cmd" role="menuitem" data-id="' + a.id + '">' +
                '<span class="cmd-no">' + pad2(i + 1) + '</span>' +
                '<span class="cmd-label">' + a.label + '</span>' +
                '<span class="cmd-zh">' + a.zh + '</span></button>';
      });
      html += '<div class="pet-menu-foot"><span>ALT + P</span><span>DRAG TO MOVE</span></div>';
      menu.innerHTML = html;
    }

    function openMenu() {
      buildMenu();
      S.menuOpen = true;
      anchor.classList.add('is-open');
      menu.classList.add('is-on');
      bubble.classList.remove('is-on');
      layoutFloaters();
    }
    function closeMenu() {
      S.menuOpen = false;
      anchor.classList.remove('is-open');
      menu.classList.remove('is-on');
    }
    const toggleMenu = () => (S.menuOpen ? closeMenu() : openMenu());

    menu.addEventListener('click', e => {
      const btn = e.target.closest('.pet-cmd');
      if (!btn) return;
      const a = ACTIONS.find(x => x.id === btn.dataset.id);
      if (!a) return;
      closeMenu();
      a.run();
    });

    /* ---------------------------- 拖动 ---------------------------- */
    let drag0 = null;

    body.addEventListener('pointerdown', e => {
      if (e.button !== undefined && e.button !== 0) return;
      drag0 = { px: e.clientX, py: e.clientY, x: S.x, y: S.y };
      S.dragging = true;
      S.moved = false;
      try { body.setPointerCapture(e.pointerId); } catch (err) {}
      anchor.classList.add('is-drag');
      hush();
      closeMenu();
      e.preventDefault();
    });

    body.addEventListener('pointermove', e => {
      if (!S.dragging || !drag0) return;
      const dx = e.clientX - drag0.px;
      const dy = e.clientY - drag0.py;
      if (Math.abs(dx) + Math.abs(dy) > 3) S.moved = true;
      place(drag0.x + dx, drag0.y + dy, false);
    });

    const endDrag = () => {
      if (!S.dragging) return;
      S.dragging = false;
      drag0 = null;
      anchor.classList.remove('is-drag');
      S.home = { x: S.x, y: S.y };
      try { localStorage.setItem(CFG.storeKey, JSON.stringify(S.home)); } catch (e) {}
    };
    body.addEventListener('pointerup', e => {
      const wasMoved = S.moved;
      endDrag();
      if (!wasMoved) toggleMenu();
      else {
        say('DOCKED', '新位置已记住，下次打开还在这里', 1800);
        try { body.releasePointerCapture(e.pointerId); } catch (err) {}
      }
    });
    body.addEventListener('pointercancel', endDrag);

    /* --------------------------- 键盘 ----------------------------- */
    body.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleMenu(); }
    });

    document.addEventListener('keydown', e => {
      if (e.altKey && e.code === 'KeyP') { e.preventDefault(); toggleMenu(); }
      if (e.altKey && e.code === 'KeyH') {
        e.preventDefault();
        const hidden = stage.style.display === 'none';
        stage.style.display = hidden ? '' : 'none';
        if (hidden) say('ZYS-01', '我回来了', 1800);
      }
      if (e.key === 'Escape' && S.menuOpen) closeMenu();
    });

    /* ------------------------ 悬停提示系统 ------------------------ */
    const HOVER_SEL = 'a[href], button, .track, .portfolio-thumb, input[type="range"], [role="button"]';

    document.addEventListener('click', e => {
      const button = e.target && e.target.closest ? e.target.closest('.work-seed-button') : null;
      if (!button) return;
      const stage = button.closest('.film-stage--work');
      if (!stage || !stage.classList.contains('is-planted')) return;
      say('CHAPTER 03 · SEED PLANTED', '向下滑动，看看种子如何继续生长。', 4200);
    });

    function readLabel(el) {
      let t = '';
      if (el.classList && el.classList.contains('track')) {
        const b = el.querySelector('b, strong, .track-title');
        if (b) t = b.textContent;
      }
      if (!t) t = el.getAttribute('aria-label') || el.getAttribute('title') || el.textContent || '';
      t = t.replace(/\s+/g, ' ').trim();
      return t.length > 28 ? t.slice(0, 28) + '…' : t;
    }

    function hintFor(el, label) {
      const L = (label || '').toUpperCase();
      if (el.id === 'entryPlanet') return '按它就进入档案，我替你按下 <b>Z</b> 也行。';
      if (L.indexOf('PLAY') > -1) return '开始播放开场白，唱片会转起来。';
      if (L.indexOf('PAUSE') > -1) return '先暂停，唱片停转，唱臂抬起。';
      if (L.indexOf('TALK') > -1) return "打开联系方式，想聊就点。";
      if (L.indexOf('CV /') > -1) return '回到页面顶部，也就是第 01 章。';
      if (el.classList.contains('track')) return '切换章节，内容面板会跟着换。';
      if (el.classList.contains('portfolio-thumb')) return '放大这张作品图，← → 可以翻页。';
      if (el.type === 'range') return '拖动进度条可以跳着听。';
      if (L.indexOf('CLOSE') > -1) return '关掉阅览器，回到章节。';
      return label ? ('可以点它 · ' + label) : '';
    }

    document.addEventListener('pointerover', e => {
      if (!CFG.hints || S.dragging || S.menuOpen || S.tour) return;
      if (e.pointerType === 'touch') return;
      const el = e.target && e.target.closest ? e.target.closest(HOVER_SEL) : null;
      if (!el || el === S.hoverEl) return;
      if (el.closest('#zys-pet-host')) return;
      if (!isVisible(el)) return;
      S.hoverEl = el;

      const label = readLabel(el);
      if (!label) return;
      look(el);
      spotOn(el, label);

      const now = Date.now();
      if (now - S.lastHintAt < CFG.hintCooldown) return;
      S.lastHintAt = now;
      const text = hintFor(el, label);
      if (text) {
        const tag = label.replace(/^[^0-9A-Za-z\u4e00-\u9fa5]+/, '').toUpperCase().slice(0, 18);
        say('TIP · ' + tag, text, 3000);
      }
    }, true);

    document.addEventListener('pointerout', e => {
      const el = S.hoverEl;
      if (!el) return;
      const to = e.relatedTarget;
      if (to && el.contains(to)) return;
      S.hoverEl = null;
      spotOff();
    }, true);

    /* ------------------------- 阅览器联动 ------------------------- */
    const lb = q('#portfolioLightbox');
    if (lb && window.MutationObserver) {
      new MutationObserver(() => {
        if (lb.classList.contains('open')) {
          say('VIEWER OPEN', '按 <b>← →</b> 翻图，<b>ESC</b> 关闭。要我帮忙就点我。', 3600);
        }
      }).observe(lb, { attributes: true, attributeFilter: ['class'] });
    }

    /* ---------------------------- 自适应 -------------------------- */
    addEventListener('resize', () => {
      const p = bound(S.x, S.y);
      place(p.x, p.y, false);
      S.home = bound(S.home.x, S.home.y);
    });

    /* ---------------------------- 启动 ---------------------------- */
    place(S.x, S.y, false);

    setTimeout(() => {
      if (S.hoverEl || S.menuOpen) return;
      if (q('#entryScreen')) {
        say('STANDBY', '按 <b>Z</b> 进入档案。不想找按钮就点我，我飞过去替你按。', 5200);
      } else {
        say('ZYS-01', '点我：跳章节、播放、看图、自动导览。', 4200);
      }
    }, CFG.greetDelay);
  }

  if (document.body) mount();
  else document.addEventListener('DOMContentLoaded', mount, { once: true });
})();
