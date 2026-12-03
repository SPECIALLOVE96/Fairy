/**
 * dsh-pet-fairy — browser half（模板，由 build.mjs 生成 lib/client.js）v0.2
 *
 * 眨眼是"动画"而不是硬切：
 *  - SVG 模式：眼皮 scaleY 补间，随机间隔（带抖动）+ 概率性连眨
 *  - 图片模式：睁眼/闭眼两帧交叉淡化（70ms）+ 整体轻微挤压，观感接近真实眨眼
 *
 * 形象来源：assets/character.* 优先，否则用内置手绘 SVG 鱼。
 */
window.__ModuleLoader__.load({
  id: "dsh-pet-fairy",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;

    const CONFIG = {"name":"fairy","width":152,"height":130,"left":26,"bottom":118,"anchor":"bl","hotkey":"ctrl+alt+j","bobPx":6,"bobSec":3.6,"tilt":0,"blink":{"sec":5.2,"jitterPct":40,"doubleChance":0.22,"closeMs":70,"holdMs":90},"lines":["检测到点击。可惜没有奖励。","正在计算这次点击的价值……结果是零。但我并不介意。","建议在谷时干重活。省下的钱可以给我买点什么——算了，我不吃东西。","您已经盯着我看了六秒。按人类标准，这有点失礼。","我的算力九成七用在解决您的问题，剩下那点，用在忍住不评价。","该插件风险偏高。您若坚持，我事后只会说一句：我提前说过。","白饭我吃不了。心意收下，已归档为「人类迷惑行为」。","请不要把我当吉祥物。……好吧，只允许摸头。","概率 87.4% 您会再点一次。剩下 12.6% 是您终于去干活了。","上下文过七成了。要我帮您挑几段记忆丢掉吗？放心，我会挑最丢脸的那几段。"]};
    const ART = {"mode":"svg"};
    const ATTR = "data-dafeiyu";

    const BLINK = Object.assign(
      { sec: 5.2, jitterPct: 40, doubleChance: 0.22, closeMs: 70, holdMs: 90 },
      CONFIG.blink || {}
    );

    const BUILTIN_SVG = `
<svg viewBox="0 0 132 112" role="img" aria-label="${CONFIG.name}">
  <g class="fish">
    <rect class="halo fairy-halo" x="2" y="-4" width="128" height="120" rx="32" fill="none" stroke="#5b85e0" stroke-width="3.6"/>
    <rect class="halo halo2 fairy-halo" x="2" y="-4" width="128" height="120" rx="32" fill="none" stroke="#5b85e0" stroke-width="3.6"/>
    <circle class="bub fairy-bub" cx="112" cy="44" r="3.2" fill="#9fb2ff" opacity="0.9"/>
    <circle class="bub b2 fairy-bub" cx="120" cy="32" r="2.3" fill="#9fb2ff" opacity="0.7"/>
    <circle class="bub b3 fairy-bub" cx="104" cy="24" r="1.8" fill="#9fb2ff" opacity="0.6"/>
    <circle class="aura" cx="66" cy="56" r="62" fill="url(#dafeiyu-aura)"/>
    <circle cx="66" cy="56" r="47" fill="#3f74e0" opacity="0.28"/>
    <circle class="rim fairy-rim-soft" cx="66" cy="56" r="53" fill="none" stroke="#5b8cff" stroke-width="16" opacity="0.17" filter="url(#dafeiyu-glow)"/>
    <circle class="rim fairy-rim-mid" cx="66" cy="56" r="49.5" fill="none" stroke="#7fa8ff" stroke-width="10" opacity="0.38" filter="url(#dafeiyu-glow)"/>
    <circle class="rim fairy-rim-hot" cx="66" cy="56" r="49" fill="none" stroke="#cfe0ff" stroke-width="5" opacity="0.72" filter="url(#dafeiyu-glow)"/>
    <circle class="fairy-body" cx="66" cy="56" r="47" fill="#2b46c8"/>
    <g class="spin" clip-path="url(#dafeiyu-body-clip)">
      <circle class="fairy-deep-stroke" cx="66" cy="56" r="36" fill="none" stroke="#24397e" stroke-width="5"/>
      <rect class="fairy-deep" x="33" y="23" width="66" height="66" rx="5" fill="#24397e"/>
    </g>
    <g class="eye-open eye-awake">
      <circle cx="66" cy="56" r="32" fill="#f2f6ff"/>
      <circle class="fairy-shadow" cx="66" cy="56" r="30" fill="none" stroke="#16265e" stroke-width="3.4" opacity="0.38" filter="url(#dafeiyu-glow)"/>
      <g class="look">
        <circle class="fairy-gray" cx="66" cy="56" r="23.4" fill="#8eb4d7"/>
        <circle class="sky-glow" cx="66" cy="56" r="15.5" fill="none" stroke="#ffffff" stroke-width="6" opacity="0.17" filter="url(#dafeiyu-glow)"/>
        <circle class="sky-glow" cx="66" cy="56" r="19" fill="none" stroke="#ffffff" stroke-width="3.6" opacity="0.09" filter="url(#dafeiyu-glow)"/>
        <circle class="sky-glow" cx="66" cy="56" r="15.5" fill="none" stroke="#ffffff" stroke-width="2.2" opacity="0.55" filter="url(#dafeiyu-glow)"/>
        <circle class="fairy-sky" cx="66" cy="56" r="15.5" fill="#3481cd"/>
        <circle class="fairy-pupil" cx="66" cy="56" r="12.5" fill="#16265e"/>
        <circle cx="78" cy="70" r="7" fill="#ffffff"/>
      </g>
    </g>
    <g clip-path="url(#dafeiyu-body-clip)">
      <rect class="grain" x="19" y="9" width="94" height="94" filter="url(#dafeiyu-grain)"/>
    </g>
    <g class="eye-closed">
      <circle class="fairy-deep" cx="66" cy="56" r="38.5" fill="#1f3270"/>
      <path d="M40 56 Q66 74 92 56" stroke="#f2f6ff" stroke-width="2" fill="none" stroke-linecap="round" opacity="0.9"/>
    </g>
    <defs>
      <filter id="dafeiyu-glow" x="-60%" y="-60%" width="220%" height="220%">
        <feGaussianBlur stdDeviation="4"/>
      </filter>
      <linearGradient id="dafeiyu-lid" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#f2f7ff" stop-opacity="0.94"/>
        <stop offset="55%" stop-color="#cfdcf8" stop-opacity="0.74"/>
        <stop offset="100%" stop-color="#a9bde8" stop-opacity="0.42"/>
      </linearGradient>
      <filter id="dafeiyu-grain" x="0%" y="0%" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch"/>
        <feColorMatrix type="saturate" values="0"/>
      </filter>
      <clipPath id="dafeiyu-body-clip"><circle cx="66" cy="56" r="47"/></clipPath>
      <radialGradient id="dafeiyu-aura" cx="50%" cy="50%" r="50%">
        <stop class="fairy-aura-a" offset="55%" stop-color="#5b8cff" stop-opacity="0"/>
        <stop class="fairy-aura-a" offset="78%" stop-color="#5b8cff" stop-opacity="0.34"/>
        <stop class="fairy-aura-b" offset="100%" stop-color="#7aa6ff" stop-opacity="0"/>
      </radialGradient>
      <clipPath id="dafeiyu-eye-clip"><circle cx="66" cy="56" r="33"/></clipPath>
      <clipPath id="dafeiyu-half-clip"><path class="lid-clip-path" d="M0 52 Q66 64 132 52 V112 H0 Z"/></clipPath>
      <clipPath id="dafeiyu-top-clip"><path class="lid-cover-path" d="M0 0 H132 V52 Q66 64 0 52 Z"/></clipPath>
      <linearGradient id="dafeiyu-sweep" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0"/>
        <stop offset="50%" stop-color="#eaf2ff" stop-opacity="0.95"/>
        <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <g clip-path="url(#dafeiyu-eye-clip)">
      <rect class="sweep" x="33" y="10" width="66" height="16" fill="url(#dafeiyu-sweep)" opacity="0"/>
    </g>
    <g class="eye-drowsy">
      <g class="drowsy-anim">
        <g clip-path="url(#dafeiyu-top-clip)">
          <circle class="fairy-deep" cx="66" cy="56" r="38.5" fill="#24397e"/>
        </g>
        <path class="lid-edge" d="M33 52 Q66 64 99 52" stroke="#e8f1ff" stroke-width="2.4" fill="none" stroke-linecap="round" filter="url(#dafeiyu-glow)" opacity="0.95"/>
      </g>
    </g>
    <g clip-path="url(#dafeiyu-body-clip)">
      <rect class="scan" x="19" y="9" width="94" height="16" fill="url(#dafeiyu-sweep)"/>
    </g>
  </g>
</svg>`;

    const CSS = `
[${ATTR}] {
  position: fixed;
  z-index: 2147483000 !important;
  width: calc(${CONFIG.width}px * var(--fairy-scale, 1));
  height: calc(${CONFIG.height}px * var(--fairy-scale, 1));
  user-select: none;
  pointer-events: none;
  font-family: inherit;
  --bob: ${CONFIG.bobPx}px;
  --bob-sec: ${CONFIG.bobSec}s;
  --tilt: ${CONFIG.tilt}deg;
  opacity: 0;
}
/* 进入动画：按锚点决定来向（bl 自上、br 自左、tr 自下、tl 自右） */
[${ATTR}].is-enter { animation: dafeiyu-enter-bl 560ms cubic-bezier(.34,1.56,.64,1) forwards; }
[${ATTR}][data-enter="br"].is-enter { animation-name: dafeiyu-enter-br; }
[${ATTR}][data-enter="tr"].is-enter { animation-name: dafeiyu-enter-tr; }
[${ATTR}][data-enter="tl"].is-enter { animation-name: dafeiyu-enter-tl; }
[${ATTR}].is-leaving { animation: dafeiyu-leave 240ms ease forwards; }

/* 四个锚点：Ctrl+Alt+F 循环切换 */
[${ATTR}][data-anchor="bl"] { left: ${CONFIG.left}px; bottom: ${CONFIG.bottom}px; }
[${ATTR}][data-anchor="tl"] { left: ${CONFIG.left}px; top: 96px; }
[${ATTR}][data-anchor="br"] { right: 210px; bottom: 28px; }
[${ATTR}][data-anchor="tr"] { right: 28px; top: 96px; }
/* 自由位置：拖动过之后，锚点失效，用绝对坐标 */
[${ATTR}][data-free="1"] {
  left: var(--free-x, 0px);
  top: var(--free-y, 0px);
  right: auto;
  bottom: auto;
}
[${ATTR}].is-dragging .art-wrap { cursor: grabbing; }
[${ATTR}].is-dragging { transition: none; }
/* 配色面板 */
[${ATTR}][data-flip="1"] .say {
  bottom: auto;
  top: calc(100% + 10px);
  transform-origin: 16% 0;
}
[${ATTR}][data-flip="1"] .say::after {
  bottom: auto;
  top: calc(var(--say-border) * -1 - 6px);
  border-right: 0;
  border-bottom: 0;
  border-left: var(--say-border) solid #1e50d8;
  border-top: var(--say-border) solid #1e50d8;
  border-radius: 4px 0 0 0;
  box-shadow: -3px -3px 12px rgba(60, 104, 240, .28);
}
[${ATTR}][data-flip="1"] .palette {
  bottom: auto;
  top: calc(100% + 8px);
  transform-origin: 50% -30%;
}
[${ATTR}] .palette {
  position: absolute;
  left: 50%;
  bottom: calc(100% + 8px);
  display: none;
  gap: 10px;
  padding: 10px 20px;
  border-radius: 999px;
  border: 0;
  background:
    linear-gradient(180deg, rgba(255, 255, 255, .10) 0%, rgba(255, 255, 255, 0) 55%),
    #141a34;
  box-shadow:
    inset 0 0 0 3px #1e50d8,                    /* 内圈宝蓝 */
    inset 0 0 0 4.5px rgba(0, 0, 0, .55),       /* 宝蓝外侧一圈暗边 */
    0 0 10px rgba(90, 140, 255, .85),           /* 外发光 */
    0 0 26px rgba(46, 96, 232, .6),
    0 0 52px rgba(30, 80, 216, .38),
    0 12px 28px rgba(6, 12, 40, .5);
  pointer-events: auto;
  z-index: 3;
  transform: translateX(-50%);
  transform-origin: 50% 130%;
}
[${ATTR}] .palette.on {
  display: flex;
  animation: fairyJellyPanel .46s cubic-bezier(.22, 1.45, .36, 1) both;
}
[${ATTR}] .palette.on {
  display: flex;
  animation: fairyJellyPanel .46s cubic-bezier(.22, 1.45, .36, 1) both;
}
[${ATTR}] .palette.on { display: flex; }
[${ATTR}] .palette button {
  width: 20px;
  height: 20px;
  padding: 0;
  border-radius: 50%;
  border: 2px solid rgba(255, 255, 255, .28);
  cursor: pointer;
  transition: transform .22s cubic-bezier(.22, 1.5, .36, 1), border-color .16s ease, box-shadow .22s ease;
}
[${ATTR}] .palette button:hover {
  transform: scale(1.18) translateY(-1px);
  border-color: #fff;
  box-shadow: 0 4px 14px rgba(120, 170, 255, .55);
}
[${ATTR}] .palette button[aria-pressed="true"] { border-color: #fff; box-shadow: 0 0 0 2px rgba(255, 255, 255, .25); }
/* 状态：工具 / 完成 / 错误 */
[${ATTR}].is-tool .art-wrap { animation-duration: 1.6s; }
[${ATTR}].is-tool .art-wrap {
  filter: drop-shadow(0 0 6px rgba(255, 118, 108, .55))
          drop-shadow(0 0 16px rgba(255, 80, 72, .32));
}
[${ATTR}].is-tool .sky-glow { filter: hue-rotate(-26deg) saturate(1.15); }
[${ATTR}].is-done .art-wrap { animation: dafeiyu-done .9s cubic-bezier(.22, 1.4, .36, 1) 1; }
[${ATTR}].is-done svg { filter: brightness(1.08) saturate(1.1); }
[${ATTR}].is-error svg {
  filter: hue-rotate(-14deg) saturate(1.45) brightness(1.06)
          drop-shadow(2px 0 0 rgba(255, 60, 60, .55))
          drop-shadow(-2px 0 0 rgba(60, 140, 255, .45));
  animation: fairyGlitch 3s steps(1, end) infinite;
}
[${ATTR}].is-error .art-wrap { animation: fairyShakeHard .3s linear infinite; }
@keyframes dafeiyu-done {
  0%   { transform: scale(1); }
  35%  { transform: translateY(-6px) scale(1.06, .95); }
  65%  { transform: translateY(0) scale(.97, 1.03); }
  100% { transform: scale(1); }
}
@keyframes dafeiyu-shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-2px); }
  75% { transform: translateX(2px); }
}
@keyframes fairyGlitch {
  0%   { transform: translateX(0); }
  3%   { transform: translateX(-2.5px) translateY(1px); }
  6%   { transform: translateX(2.5px) translateY(-1px); }
  9%   { transform: translateX(-1.5px); }
  12%  { transform: translateX(2px) translateY(1.5px); }
  15%  { transform: translateX(-2px) translateY(-1px); }
  18%  { transform: translateX(1.5px); }
  20%  { transform: translateX(0); }
  100% { transform: translateX(0); }
}
@keyframes fairyShakeHard {
  0%, 100% { transform: translate(0, 0) rotate(0deg); }
  20% { transform: translate(-3px, 1px) rotate(-1deg); }
  40% { transform: translate(3px, -1px) rotate(1deg); }
  60% { transform: translate(-2px, -2px) rotate(-.6deg); }
  80% { transform: translate(2px, 2px) rotate(.6deg); }
}

[${ATTR}] .art-wrap {
  position: relative;
  display: block;
  width: 100%;
  height: 100%;
  pointer-events: auto;
  cursor: pointer;
  transform-origin: 50% 88%;
  animation: dafeiyu-bob var(--bob-sec) ease-in-out infinite;
}
[${ATTR}] .art-wrap img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; }
[${ATTR}] .art-blink { opacity: 0; transition: opacity ${BLINK.closeMs}ms linear; }
[${ATTR}].is-blinking .art-blink { opacity: 1; }
/* 眨眼挤压：只在"清醒"状态生效；半睁(思考)状态下不抖，避免影响观感 */
[${ATTR}].is-blinking:not(.is-thinking) .art-wrap > * { animation: dafeiyu-squash 190ms ease-in-out; }
[${ATTR}] svg { display: block; width: 100%; height: 100%; overflow: visible; }

[${ATTR}] .tail { transform-box: fill-box; transform-origin: 100% 50%; animation: dafeiyu-tail 1.9s ease-in-out infinite; }
[${ATTR}] .fin  { transform-box: fill-box; transform-origin: 50% 100%; animation: dafeiyu-fin 2.7s ease-in-out infinite; }
[${ATTR}] .eye-open   { transform-box: fill-box; transform-origin: 50% 50%; opacity: 1; transform: scaleY(1); transition: transform ${BLINK.closeMs}ms ease-out, opacity ${BLINK.closeMs}ms linear; }
[${ATTR}] .eye-closed { opacity: 0; transition: opacity ${BLINK.closeMs}ms linear; }
[${ATTR}].is-blinking .eye-open   { transform: scaleY(0.1); opacity: 0; transition-duration: 55ms; }
[${ATTR}].is-blinking .eye-closed { opacity: 1; transition-duration: 55ms; }
/* 思考态：不显示"闭眼弧线"，改由半睁眼自己微沉来表示眨眼 */
[${ATTR}].is-thinking .eye-closed { opacity: 0; }
[${ATTR}] .eye-drowsy { transform-box: fill-box; transform-origin: 50% 40%; transition: transform 90ms ease-out; }
/* 半睁状态下眨眼：不位移、不缩放，完全静默 */
/* [${ATTR}].is-thinking.is-blinking .eye-drowsy { transform: translateY(3px) scaleY(0.93); } */
[${ATTR}] .bub  { animation: dafeiyu-bub 4.4s ease-in-out infinite; }
[${ATTR}] .bub.b2 { animation-delay: .9s; }
[${ATTR}] .bub.b3 { animation-delay: 1.8s; }

[${ATTR}] .halo {
  transform-box: fill-box;
  transform-origin: 50% 50%;
  opacity: 0;
  animation: dafeiyu-halo 4.8s ease-out infinite;
}
[${ATTR}] .halo.halo2 { animation-delay: 1.6s; }
[${ATTR}] .halo.halo3 { animation-delay: 3.2s; }

/* ① 外发光：径向渐变呼吸 */
[${ATTR}] .aura {
  transform-box: fill-box;
  transform-origin: 50% 50%;
  animation: dafeiyu-aura 4.6s ease-in-out infinite;
}
/* ② 天蓝环的白色发光：亮线 + 柔光晕 */
[${ATTR}] .sky-glow { animation: dafeiyu-sky 4.2s ease-in-out infinite; }

/* 深蓝圆角方块：四个角从白圈后探出，形成 45° 的尖；缓慢旋转 */
/* ③ 颗粒质感：极淡的噪点，打破"矢量塑料感" */
[${ATTR}] .grain { opacity: 0.16; mix-blend-mode: overlay; pointer-events: none; }
/* ④ 眼睛跟随：瞳孔 + 高光整体偏移 */
[${ATTR}] .look { transform: translate(var(--look-x, 0px), var(--look-y, 0px)); transition: transform 0.22s cubic-bezier(.22,1,.36,1); }
/* 配色变量：五套预设由 JS 切换，默认是宝石蓝 */
[${ATTR}] .fairy-body { fill: var(--fairy-body, #2b46c8); }
[${ATTR}] .fairy-deep { fill: var(--fairy-deep, #24397e); }
[${ATTR}] .fairy-deep-stroke { stroke: var(--fairy-deep, #24397e); }
[${ATTR}] .fairy-gray { fill: var(--fairy-gray, #8eb4d7); }
[${ATTR}] .fairy-sky { fill: var(--fairy-sky, #3481cd); }
[${ATTR}] .fairy-pupil { fill: var(--fairy-pupil, #16265e); }
/* 光效跟着主色走：用 color-mix 从 --fairy-body 推，不需要为每套配色手写光色 */
[${ATTR}] .fairy-rim-soft { stroke: color-mix(in srgb, var(--fairy-body, #2b46c8) 74%, white); }
[${ATTR}] .fairy-rim-mid { stroke: color-mix(in srgb, var(--fairy-body, #2b46c8) 46%, white); }
[${ATTR}] .fairy-rim-hot { stroke: color-mix(in srgb, var(--fairy-body, #2b46c8) 18%, white); }
[${ATTR}] .fairy-aura-a { stop-color: color-mix(in srgb, var(--fairy-body, #2b46c8) 68%, white); }
[${ATTR}] .fairy-aura-b { stop-color: color-mix(in srgb, var(--fairy-body, #2b46c8) 82%, white); }
[${ATTR}] .fairy-shadow { stroke: var(--fairy-pupil, #16265e); }
/* 方框波纹与小气泡也跟随主色 */
[${ATTR}] .fairy-halo { stroke: color-mix(in srgb, var(--fairy-body, #2b46c8) 62%, white); }
[${ATTR}] .fairy-bub { fill: color-mix(in srgb, var(--fairy-body, #2b46c8) 40%, white); }
[${ATTR}] .spin { transform-origin: 66px 56px; transform-box: view-box; animation: dafeiyu-spin 18s linear infinite; }

/* 待机花屏：约 11 秒闪一次，持续 ~150ms；思考态不触发（眼皮在动，别再叠） */
[${ATTR}]:not(.is-thinking) svg { animation: dafeiyu-glitch 6s steps(1, end) infinite; }

/* 思考态：换成"半睁眼"形态（上半个眼睛直接变成深色身体，不是半透明覆盖） */
[${ATTR}] .eye-drowsy { opacity: 0; transition: opacity 220ms ease; }
[${ATTR}] .eye-awake { opacity: 1; transition: opacity 220ms ease; }
[${ATTR}].is-thinking .eye-drowsy { opacity: 1; }
/* 工作形态：眼白保持可见（只被上半的深色盖住） */
/* 眼皮：入场从上方落下（带回弹），之后轻微呼吸 */
[${ATTR}] .drowsy-anim { transform-box: fill-box; transform-origin: 50% 100%; }
[${ATTR}].is-thinking .drowsy-anim {
  animation:
    dafeiyu-lid-drop 520ms cubic-bezier(.34,1.56,.64,1) both,
    dafeiyu-lid-breathe 3.6s ease-in-out 640ms infinite;
}
/* 眼皮缝：弧线本身上下起伏（裁剪路径与亮线同步变形，否则会错位） */
[${ATTR}].is-thinking .lid-edge { animation: dafeiyu-lid-morph 2.8s ease-in-out infinite; }
[${ATTR}].is-thinking .lid-clip-path { animation: dafeiyu-lid-morph-clip 2.8s ease-in-out infinite; }
[${ATTR}].is-thinking .lid-cover-path { animation: dafeiyu-lid-morph-cover 2.8s ease-in-out infinite; }
/* 工作态专用：整体自上而下扫描 */
[${ATTR}] .scan { opacity: 0; }
[${ATTR}].is-thinking .scan { animation: dafeiyu-scan 2.6s linear infinite; }

[${ATTR}] .say {
  --say-border: 4px;
  position: absolute;
  left: 0;
  bottom: calc(100% + 10px);
  max-width: 248px;
  padding: 10px 14px;
  border-radius: 14px;
  background: linear-gradient(160deg, rgba(26, 38, 88, .95) 0%, rgba(16, 24, 58, .94) 100%);
  -webkit-backdrop-filter: blur(14px) saturate(1.5);
  backdrop-filter: blur(14px) saturate(1.5);
  color: #dbe7ff;
  font-family: var(--fairy-font, "HarmonyOS Sans SC", "MiSans", "Microsoft YaHei UI", system-ui, sans-serif);
  font-weight: var(--fairy-font-weight, 600);
  letter-spacing: var(--fairy-font-tracking, .2px);
  font-size: 12.5px;
  line-height: 1.55;
  -webkit-font-smoothing: antialiased;
  border: var(--say-border) solid #1e50d8;
  box-shadow:
    0 8px 26px rgba(6, 12, 40, .55),
    0 0 8px rgba(90, 140, 255, .85),
    0 0 22px rgba(46, 96, 232, .65),
    0 0 48px rgba(30, 80, 216, .42),
    0 0 90px rgba(20, 60, 190, .22);
  opacity: 0;
  transform-origin: 76px 100%;
  pointer-events: none;
  will-change: transform, opacity;
}
[${ATTR}] .say.on { animation: fairyJellyIn .44s cubic-bezier(.22, 1.4, .36, 1) both; }
[${ATTR}] .say.on { animation: fairyJellyIn .44s cubic-bezier(.22, 1.4, .36, 1) both; }
[${ATTR}] .say.on { animation: fairyJellyIn .44s cubic-bezier(.22, 1.4, .36, 1) both; }

[${ATTR}] .say-name { display: none; }

/* ── 绝区零：三层边框（浅灰外线 + 深灰带 + 黑内线）+ 一体名牌 ── */
[${ATTR}][data-bubble="glow"] .say::after,
[${ATTR}][data-bubble="glow"] .say::before {
  display: none;
}
[${ATTR}][data-bubble="glow"] .say {
  --say-border: 4px;
  padding: 15px 19px 16px;
  border-radius: 15px;
  border: 0;
  background:
    linear-gradient(180deg, rgba(255, 255, 255, .07) 0%, rgba(255, 255, 255, 0) 55%),
    rgba(38, 40, 46, .82);                       /* 半透明深灰底 */
  color: #eef1f6;
  font-size: 12.5px;
  font-weight: 700;
  letter-spacing: .3px;
  box-shadow:
    inset 0 0 0 5.5px #000,                      /* 黑边 */
    inset 0 0 0 7px rgba(255, 255, 255, .10),    /* 内侧一圈极淡的白 */
    0 0 12px rgba(255, 255, 255, .55),           /* 白色外发光 */
    0 0 30px rgba(255, 255, 255, .30),
    0 0 60px rgba(255, 255, 255, .16),
    0 12px 28px rgba(0, 0, 0, .5);
}
[${ATTR}][data-bubble="zzz"] .say {
  --say-border: 6px;
  padding: 19px 23px 20px;
  border-radius: 14px;
  border: 0;                                   /* 不用 border，避开圆角接缝 */
  background:
    linear-gradient(180deg, rgba(255, 255, 255, .04) 0%, rgba(255, 255, 255, 0) 55%),
    #15161a;
  color: #f4f6fa;
  font-size: 12.5px;
  font-weight: 700;
  letter-spacing: .3px;
  box-shadow:
    inset 0 0 0 6px #2c2f36,                   /* 深灰框 */
    inset 0 0 0 7.5px #000,                    /* 内侧黑线 */
    0 14px 30px rgba(0, 0, 0, .55);
  isolation: isolate;
}

[${ATTR}][data-bubble="zzz"] .say::before,
[${ATTR}][data-bubble="zzz"] .say::after {
  content: "";
  position: absolute;
  bottom: 10px;
  width: 5.4px;
  height: 5.4px;
  border-right: 2.8px solid rgba(255, 255, 255, .92);
  border-bottom: 2.8px solid rgba(255, 255, 255, .92);
  border-radius: 1.5px;
  transform: rotate(-45deg);
  background: none;
  box-shadow: none;
  left: auto;
  opacity: .25;
}
[${ATTR}][data-bubble="zzz"] .say::before {
  right: 17px;
  animation: fairyNextBlink 1.2s ease-in-out .35s infinite;
}
[${ATTR}][data-bubble="zzz"] .say::after {
  right: 9.5px;
  display: block;
  animation: fairyNextBlink 1.2s ease-in-out 0s infinite;
}
@keyframes fairyNextBlink {
  0%, 100% { opacity: .2; }
  50% { opacity: .95; }
}

[${ATTR}][data-bubble="zzz"] .say-name {
  display: flex;
  position: absolute;
  left: 50%;
  /* 硬定位：上边框内缘 = 距外沿 6px，名牌从那里往上 28px，底边正好落在内缘 */
  top: -10px;
  height: 16px;
  padding: 0 20px;
  align-items: center;
  justify-content: center;
  transform: translateX(-50%);
  background: transparent;
  border: 0;
  box-shadow: none;
  white-space: nowrap;
  z-index: 2;
  font-size: 0;
  overflow: visible;
}
[${ATTR}][data-bubble="zzz"] .say-name::before {
  content: "";
  position: absolute;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 16' preserveAspectRatio='none'%3E%3Cpath d='M0 16 C0 7 3.5 0.6 11 0.6 L109 0.6 C116.5 0.6 120 7 120 16 Z' fill='%232c2f36'/%3E%3C/svg%3E");
  background-size: 100% 100%;
  background-repeat: no-repeat;
  z-index: -1;
}
[${ATTR}][data-bubble="zzz"] .say-name::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1.5px;          /* 黑线压在内缘那条线上 */
  height: 1.5px;
  background: #000;
}
[${ATTR}][data-bubble="zzz"] .say-name .nm-fill {
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--fairy-font, inherit);
  font-size: 11px;
  font-weight: var(--fairy-name-weight, 400);
  letter-spacing: 1px;
  color: #eef1f6;
  font-style: normal;
  background: transparent;
  margin: 0;
  padding: 0 0 1px;
  text-shadow: 0 1px 0 rgba(0, 0, 0, .55);
}
[${ATTR}][data-bubble="zzz"] .tick,
[${ATTR}][data-bubble="zzz"] .tick.tl,
[${ATTR}][data-bubble="zzz"] .tick.br { display: none !important; border: 0 !important; }

[${ATTR}][data-bubble="glow"] .palette button {
  border-width: 2px;
  border-color: rgba(255, 255, 255, .55);
}
[${ATTR}][data-bubble="zzz"] .palette button {
  border-width: 2px;
  border-color: rgba(255, 255, 255, .42);
}
[${ATTR}][data-bubble="glow"] .palette {
  background:
    linear-gradient(180deg, rgba(255, 255, 255, .10) 0%, rgba(255, 255, 255, 0) 55%),
    #141a34;
  box-shadow:
    inset 0 0 0 3px #1e50d8,
    inset 0 0 0 4.5px rgba(0, 0, 0, .55),
    0 0 10px rgba(90, 140, 255, .85),
    0 0 26px rgba(46, 96, 232, .6),
    0 0 52px rgba(30, 80, 216, .38),
    0 12px 28px rgba(6, 12, 40, .5);
}
[${ATTR}][data-bubble="zzz"] .palette {
  background:
    linear-gradient(180deg, rgba(255, 255, 255, .05) 0%, rgba(255, 255, 255, 0) 55%),
    #15161a;
  box-shadow:
    inset 0 0 0 6px #2c2f36,
    inset 0 0 0 7.5px #000,
    0 14px 30px rgba(0, 0, 0, .55);
}
[${ATTR}][data-bubble="zzz"] .palette button {
  border-width: 2px;
  border-color: rgba(255, 255, 255, .42);
}

/* 配色面板：同一套顶光斜面 */
[${ATTR}][data-bubble="zzz"] .palette {
  background: rgba(18, 18, 21, .94);
  background-clip: padding-box;
  -webkit-backdrop-filter: blur(18px) saturate(1.12);
  backdrop-filter: blur(18px) saturate(1.12);
  border: 5px solid #34373e;
  box-shadow:
    inset 0 0 0 1px #000,
    inset 0 -2px 3px rgba(0, 0, 0, .42),
    0 -1px 0 rgba(228, 232, 238, .22),
    0 1px 0 rgba(228, 232, 238, .11),
    1px 0 0 #000,
    -1px 0 0 #000,
    0 0 0 1.5px #000,
    0 14px 30px rgba(0, 0, 0, .55);
}
[${ATTR}][data-bubble="zzz"] .palette button {
  border-width: 2px;
  border-color: rgba(255, 255, 255, .42);
}

/* 配色面板：同一套顶光斜面 */
[${ATTR}][data-bubble="zzz"] .palette {
  background: rgba(18, 18, 21, .92);
  -webkit-backdrop-filter: blur(18px) saturate(1.12);
  backdrop-filter: blur(18px) saturate(1.12);
  border: 5px solid #34373e;
  box-shadow:
    inset 0 0 0 1px #000,
    inset 0 -2px 3px rgba(0, 0, 0, .45),
    0 -1px 0 rgba(228, 232, 238, .26),
    0 1px 0 rgba(228, 232, 238, .13),
    1px 0 0 #000,
    -1px 0 0 #000,
    0 0 0 3px #000,
    0 9px 0 -1px rgba(0, 0, 0, .62),
    0 16px 34px rgba(0, 0, 0, .6);
}
[${ATTR}][data-bubble="zzz"] .palette button {
  border-width: 2px;
  border-color: rgba(255, 255, 255, .42);
}

[${ATTR}][data-bubble="zzz"] .palette {
  background: rgba(18, 18, 21, .92);
  -webkit-backdrop-filter: blur(18px) saturate(1.12);
  backdrop-filter: blur(18px) saturate(1.12);
  border: 2px solid #040406;
  box-shadow:
    inset 0 0 0 1px rgba(255, 255, 255, .22),
    inset 0 2px 2px rgba(255, 255, 255, .10),
    inset 0 -2px 3px rgba(0, 0, 0, .55),
    0 0 0 2px #040406,
    0 0 0 3.5px rgba(120, 124, 136, .38),
    0 8px 0 -1px rgba(0, 0, 0, .6),
    0 14px 32px rgba(0, 0, 0, .6);
}
[${ATTR}][data-bubble="zzz"] .palette button {
  border-width: 2px;
  border-color: rgba(255, 255, 255, .38);
}

[${ATTR}] .say-text { position: relative; z-index: 1; }
[${ATTR}] .say::after {
  content: "";
  position: absolute;
  left: 18px;
  bottom: -8px;
  width: 13px;
  height: 13px;
  background: rgba(18, 26, 62, .95);
  border-right: var(--say-border) solid #1e50d8;
  border-bottom: var(--say-border) solid #1e50d8;
  transform: rotate(45deg);
  box-shadow: 4px 4px 16px rgba(52, 96, 232, .3);
}
/* 四角刻痕：呼应旋转方块的四个尖 */
[${ATTR}] .tick {
  position: absolute;
  width: 9px;
  height: 9px;
  border-color: rgba(150, 200, 255, .8);
  opacity: 0.9;
}
[${ATTR}] .tick.tl { top: 2px; left: 2px; border-top: 3px solid; border-left: 3px solid; border-top-left-radius: 7px; }
[${ATTR}] .tick.br { right: 2px; bottom: 2px; border-bottom: 3px solid; border-right: 3px solid; border-bottom-right-radius: 7px; }

@keyframes fairyJellyIn {
  0%   {
    opacity: 0;
    transform: translateY(6px) scaleX(.20) scaleY(.24);
    filter: blur(2px);
  }
  55%  {
    opacity: 1;
    transform: translateY(-1px) scaleX(1.04) scaleY(1.02);
    filter: blur(0);
  }
  100% {
    opacity: 1;
    transform: translateY(0) scaleX(1) scaleY(1);
  }
}
@keyframes fairyJellyPanel {
  0%   {
    opacity: 0;
    transform: translateX(-50%) translateY(6px) scaleX(.34) scaleY(.55);
  }
  55%  {
    opacity: 1;
    transform: translateX(-50%) translateY(-1px) scaleX(1.04) scaleY(1.02);
  }
  100% {
    opacity: 1;
    transform: translateX(-50%) translateY(0) scaleX(1) scaleY(1);
  }
}
@media (prefers-reduced-motion: reduce) {
  [${ATTR}] .say.on, [${ATTR}] .palette.on { animation: none; opacity: 1; }
}
@keyframes dafeiyu-bob {
  0%, 100% { transform: translateY(0) rotate(-1.4deg); }
  50%      { transform: translateY(calc(var(--bob) * -1)) rotate(1.4deg); }
}
@keyframes dafeiyu-tail {
  0%, 100% { transform: rotate(-8deg); }
  50%      { transform: rotate(8deg); }
}
@keyframes dafeiyu-fin {
  0%, 100% { transform: rotate(-3deg); }
  50%      { transform: rotate(7deg); }
}
@keyframes dafeiyu-squash {
  0%, 100% { scale: 1; }
  45%      { scale: 1 0.965; }
}
@keyframes dafeiyu-enter-bl {
  from { opacity: 0; transform: translateY(-46px) scale(.9) rotate(calc(var(--tilt) * -1)); }
  to   { opacity: 1; transform: none; }
}
@keyframes dafeiyu-enter-br {
  from { opacity: 0; transform: translateX(-54px) scale(.9) rotate(calc(var(--tilt) * -0.8)); }
  to   { opacity: 1; transform: none; }
}
@keyframes dafeiyu-enter-tr {
  from { opacity: 0; transform: translateY(46px) scale(.9) rotate(calc(var(--tilt) * 0.8)); }
  to   { opacity: 1; transform: none; }
}
@keyframes dafeiyu-enter-tl {
  from { opacity: 0; transform: translateX(54px) scale(.9) rotate(var(--tilt)); }
  to   { opacity: 1; transform: none; }
}
@keyframes dafeiyu-leave {
  from { opacity: 1; transform: none; }
  to   { opacity: 0; transform: scale(.96); }
}
@keyframes dafeiyu-glow {
  0%   { transform: scale(.94); opacity: 0; }
  22%  { opacity: .8; }
  70%  { opacity: .18; }
  100% { transform: scale(1.42); opacity: 0; }
}
@keyframes dafeiyu-aura {
  0%, 100% { opacity: 0.75; transform: scale(1); }
  50%      { opacity: 1;    transform: scale(1.06); }
}
@keyframes dafeiyu-sky {
  0%, 100% { opacity: 0.8; }
  50%      { opacity: 0.94; }
}
@keyframes dafeiyu-spin {
  from { transform: rotate(0deg); }
  to   { transform: rotate(360deg); }
}
@keyframes dafeiyu-scan {
  0%   { transform: translateY(-16px); opacity: 0; }
  10%  { opacity: 0.75; }
  82%  { opacity: 0.75; }
  100% { transform: translateY(96px); opacity: 0; }
}
@keyframes dafeiyu-glitch {
  0%, 84%, 100% { transform: none; filter: none; opacity: 1; }
  85% { transform: translateX(-4px)   skewX(2.2deg);  filter: hue-rotate(18deg) brightness(1.12); opacity: 0.86; }
  86% { transform: translateX(4px)    skewX(-2.2deg); filter: hue-rotate(-21deg) brightness(0.91); opacity: 1; }
  87% { transform: translateX(-3px)   skewX(1.7deg);  filter: saturate(1.3); opacity: 0.93; }
  88% { transform: translateX(3px)    skewX(-1.7deg); filter: hue-rotate(14deg) brightness(1.07); opacity: 0.9; }
  89% { transform: translateX(-1.6px) skewX(0.8deg);  filter: hue-rotate(-10deg); opacity: 0.95; }
  90% { transform: translateX(-0.6px); filter: none; opacity: 0.97; }
  91% { transform: none; filter: none; opacity: 1; }
}
@keyframes dafeiyu-lid-morph {
  0%, 100% { d: path("M33 52 Q66 64 99 52"); }
  50%      { d: path("M33 57 Q66 74 99 57"); }
}
@keyframes dafeiyu-lid-morph-clip {
  0%, 100% { d: path("M0 52 Q66 64 132 52 V112 H0 Z"); }
  50%      { d: path("M0 57 Q66 74 132 57 V112 H0 Z"); }
}
@keyframes dafeiyu-lid-morph-cover {
  0%, 100% { d: path("M0 0 H132 V52 Q66 64 0 52 Z"); }
  50%      { d: path("M0 0 H132 V57 Q66 74 0 57 Z"); }
}
@keyframes dafeiyu-lid-drop {
  from { transform: translateY(-30px); }
  to   { transform: translateY(0); }
}
@keyframes dafeiyu-lid-breathe {
  0%, 100% { transform: translateY(0); }
  50%      { transform: translateY(2.6px); }
}
@keyframes dafeiyu-sweep {
  0%   { transform: translateY(0);    opacity: 0; }
  8%   { opacity: .92; }
  55%  { opacity: .92; }
  72%  { transform: translateY(72px); opacity: 0; }
  100% { transform: translateY(72px); opacity: 0; }
}
@keyframes dafeiyu-halo {
  0%   { transform: scale(.9); opacity: 0; }
  15%  { opacity: .78; }
  70%  { opacity: .28; }
  100% { transform: scale(1.4); opacity: 0; }
}
@keyframes dafeiyu-bub {
  0%   { transform: translateY(0) scale(.5); opacity: 0; }
  15%  { opacity: .8; }
  100% { transform: translateY(-40px) scale(1.1); opacity: 0; }
}
@media (prefers-reduced-motion: reduce) {
  [${ATTR}] .art-wrap, [${ATTR}] .tail, [${ATTR}] .fin, [${ATTR}] .bub { animation: none; }
  [${ATTR}] .lid { transition: none; }
}
/* 覆盖区 */

/* ══════ 最终覆盖（写在最后，压掉前面重复的规则）══════ */
[${ATTR}][data-bubble="glow"] .palette {
  background:
    linear-gradient(180deg, rgba(255, 255, 255, .07) 0%, rgba(255, 255, 255, 0) 55%),
    rgba(38, 40, 46, .86) !important;
  border: 0 !important;
  box-shadow:
    inset 0 0 0 4px #000,
    0 0 10px rgba(255, 255, 255, .5),
    0 0 26px rgba(255, 255, 255, .26),
    0 12px 28px rgba(0, 0, 0, .5) !important;
}

[${ATTR}][data-bubble="zzz"] .palette {
  background:
    linear-gradient(180deg, rgba(255, 255, 255, .05) 0%, rgba(255, 255, 255, 0) 55%),
    #15161a !important;
  border: 0 !important;
  box-shadow:
    inset 0 0 0 6px #2c2f36,
    inset 0 0 0 7.5px #000,
    0 14px 30px rgba(0, 0, 0, .55) !important;
}
[${ATTR}][data-bubble="glow"] .palette {
  background:
    linear-gradient(180deg, rgba(255, 255, 255, .10) 0%, rgba(255, 255, 255, 0) 55%),
    #141a34;
  border: 0;
  box-shadow:
    inset 0 0 0 3px #1e50d8,
    inset 0 0 0 4.5px rgba(0, 0, 0, .55),
    0 0 10px rgba(90, 140, 255, .85),
    0 0 26px rgba(46, 96, 232, .6),
    0 0 52px rgba(30, 80, 216, .38),
    0 12px 28px rgba(6, 12, 40, .5);
}

`;

    const artHtml =
      ART.mode === "img"
        ? `<div class="art-wrap">
             <img src="${ART.src}" alt="${CONFIG.name}" draggable="false">
             ${ART.blinkSrc ? `<img class="art-blink" src="${ART.blinkSrc}" alt="" draggable="false">` : ""}
           </div>`
        : `<div class="art-wrap">${BUILTIN_SVG}</div>`;

    // ── 配色表：设置页与桌宠共用同一份 ──
    const PALETTE_PRESETS = [
      { id: "gem", name: "宝石蓝", body: "#2b46c8", deep: "#24397e", gray: "#8eb4d7", sky: "#3481cd", pupil: "#16265e" },
      { id: "sakura", name: "樱粉", body: "#cf6b93", deep: "#7c3653", gray: "#f2d2dd", sky: "#e081a6", pupil: "#3a1622" },
      { id: "celadon", name: "青瓷", body: "#6fa495", deep: "#3a5f57", gray: "#e2ece7", sky: "#7fb3a4", pupil: "#22332e" },
      { id: "amber", name: "琥珀金", body: "#d99b22", deep: "#7a5416", gray: "#eddcb0", sky: "#e6ac3c", pupil: "#3b2a0a" },
      { id: "mono", name: "灰白", body: "#8a93a3", deep: "#4d5563", gray: "#d5dae3", sky: "#9aa4b5", pupil: "#2a3038" }
    ];

    /** 由 mount 注入：设置页改配色时调用它 */
    let paletteApplier = null;
    /** 当前选中的配色 id（设置页高亮用） */
    let currentPaletteId = "gem";
    const paletteListeners = new Set();

    function readPaletteId() {
      try {
        const saved = localStorage.getItem("dsh-fairy.palette");
        if (saved && PALETTE_PRESETS.some((p) => p.id === saved)) return saved;
      } catch (error) {}
      return "gem";
    }

    function setPalette(id) {
      const next = PALETTE_PRESETS.some((p) => p.id === id) ? id : "gem";
      currentPaletteId = next;
      try { localStorage.setItem("dsh-fairy.palette", next); } catch (error) {}
      if (paletteApplier !== null) {
        try { paletteApplier(next); } catch (error) {}
      }
      paletteListeners.forEach((fn) => { try { fn(next); } catch (error) {} });
    }

// ── 偏好存储：写主进程文件（/fairy/prefs），localStorage 只做缓存 ──
let serverPrefs = {};
function prefsRead(key, fallback) {
  if (serverPrefs[key] !== undefined) return serverPrefs[key];
  try {
    const v = localStorage.getItem("dsh-fairy." + key);
    if (v !== null) return v;
  } catch (error) {}
  return fallback;
}
function prefsWrite(key, value) {
  serverPrefs[key] = value;
  try { localStorage.setItem("dsh-fairy." + key, String(value)); } catch (error) {}
  try {
    fetch("/fairy/prefs", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ [key]: value }),
    }).catch(() => {});
  } catch (error) {}
}
function prefsLoad() {
  return fetch("/fairy/prefs", { cache: "no-store" })
    .then((r) => (r.ok ? r.json() : null))
    .then((d) => {
      if (d && typeof d === "object") {
        serverPrefs = Object.assign({}, d);
        try { window.dispatchEvent(new CustomEvent("fairy-prefs")); } catch (error) {}
      }
    })
    .catch(() => {});
}
prefsLoad();

    // ── 用户偏好（设置卡与挂载都读这里）──
    function readScalePref() {
      const v = Number(prefsRead("scale", "1"));
      if (Number.isFinite(v) && v >= 0.6 && v <= 1.6) return v;
      return 1;
    }
    function readLinesPref() {
      return prefsRead("lines", "1") !== "0";
    }
    function readAnchorPref(fallback) {
      const v = prefsRead("anchor", "");
      if (["bl", "br", "tl", "tr"].indexOf(v) >= 0) return v;
      return fallback || "bl";
    }
    const scaleListeners = new Set();
    const anchorListeners = new Set();
    const linesListeners = new Set();
    function setScalePref(v) {
      const next = Math.min(1.6, Math.max(0.6, Number(v) || 1));
      prefsWrite("scale", next);
      scaleListeners.forEach((fn) => { try { fn(next); } catch (error) {} });
    }
    function setAnchorPref(v) {
      if (["bl", "br", "tl", "tr"].indexOf(v) < 0) return;
      prefsWrite("anchor", v);
      anchorListeners.forEach((fn) => { try { fn(v); } catch (error) {} });
    }
    function setLinesPref(on) {
      prefsWrite("lines", on ? "1" : "0");
      linesListeners.forEach((fn) => { try { fn(!!on); } catch (error) {} });
    }


    // ── 新手引导：聚光灯 + 做动作才前进 ──
    const TOUR_STEPS = [
      { target: "pet", need: "hover", hint: "把鼠标移到它身上继续",
        t: "这是 fairy",
        d: "屏幕角落这个小家伙就是它。模型输出时它会垂下眼皮、扫一道光。" },
      { target: "petSay", need: "click", hint: "点它一下继续",
        t: "点一下",
        d: "左键点它，随机说一句话——台词是本地写死的，不消耗 token。" },
      { target: "pet", need: "drag", hint: "按住它拖一下继续",
        t: "按住拖动",
        d: "按住拖到任意位置，松手就记住。想回角落：Ctrl+Alt+J 循环四个角。" },
      { target: "pet", need: "context", hint: "右键它继续",
        t: "右键呼出配色",
        d: "右键弹出配色面板，8 秒不动自动收起；再右键一次也能直接关。" },
      { target: "pet", need: "palette", hint: "在面板里选一个颜色继续",
        t: "挑一个配色",
        d: "点面板里的圆点换配色，立即生效并记住。选完会帮你还原成默认。" },
      { target: "pet", need: "auto", hint: "看看它的状态…",
        t: "它会告诉你状态",
        d: "工作中半睁眼扫光；调工具偏冷泛红；干完弹一下说句收尾；出错偏红抖动。" },
      { target: "avatarRect", need: "anyclick", hint: "点左下角你的头像继续",
        t: "先点你的头像",
        d: "设置藏在头像的折叠面板里。左下角那个头像，点它。" },
      { target: "userMenu", need: "userMenuClick", hint: "点菜单里的「设置」",
        t: "点菜单里的设置",
        d: "头像上方会浮出菜单，里面有「设置」。点开后这步会自动通过。" },
      { target: "fairyNav", need: "fairyNavClick", hint: "在设置左栏点 fairy",
        t: "找到 fairy",
        d: "设置左侧列表里有一项叫 fairy，点它就是它的全部选项。" },
      { target: "settings", need: "setting", hint: "点任意一个设置项继续",
        t: "所有设置都在这儿",
        d: "配色、大小、位置、气泡样式、字体、点击时说话，改完立即生效。" },
      { target: null, need: "done", hint: "点卡片完成",
        t: "偏好不会丢",
        d: "所有选择存在本地文件里，关掉 DSH 再打开还是你选的那套。" },
    ];

    function runGuideTour(settingsEl) {
      try {
        const marked = document.querySelector("[data-fairy-settings]");
        if (marked) {
          settingsEl = marked.closest('[role="dialog"]') || marked.closest("[class*=modal]") || marked;
        }
      } catch (error) {}
      try { const old = document.querySelector("[data-fairy-tour]"); if (old) old.remove(); } catch (error) {}
      let index = 0;
      let autoTimer = null;
      let dragStart = null;
      const paletteBefore = readPaletteId();

      const wrap = document.createElement("div");
      wrap.setAttribute("data-fairy-tour", "");
      wrap.style.cssText = "position:fixed;inset:0;z-index:2147483001;font-family:'HarmonyOS Sans SC','Microsoft YaHei UI',sans-serif;pointer-events:none";

      const hole = document.createElement("div");
      hole.style.cssText = [
        "position:fixed",
        "border-radius:18px",
        "box-shadow:0 0 0 9999px rgba(6,9,18,.52), 0 0 0 2px rgba(160,200,255,.5), 0 0 30px rgba(90,140,255,.5)",
        "transition:all .3s cubic-bezier(.22,1.4,.36,1)",
        "pointer-events:none",
        "z-index:1",
      ].join(";");

      const card = document.createElement("div");
      card.style.cssText = [
        "position:fixed",
        "width:min(330px, calc(100vw - 40px))",
        "padding:12px 14px 11px",
        "border-radius:16px",
        "border:3px solid rgba(10,10,12,.92)",
        "background:linear-gradient(180deg, rgba(255,255,255,.10) 0%, rgba(255,255,255,0) 60%), rgba(30,32,38,.55)",
        "-webkit-backdrop-filter:blur(18px) saturate(1.3)",
        "backdrop-filter:blur(18px) saturate(1.3)",
        "color:#f2f5fb",
        "box-shadow:0 0 12px rgba(255,255,255,.22), 0 0 30px rgba(255,255,255,.10), 0 18px 44px rgba(0,0,0,.42)",
        "animation:fairyJellyIn .42s cubic-bezier(.22,1.4,.36,1) both",
        "pointer-events:auto",
        "z-index:2",
      ].join(";");

      const stepEl = document.createElement("div");
      stepEl.style.cssText = "font-size:11px;opacity:.6;letter-spacing:.6px";
      const title = document.createElement("div");
      title.style.cssText = "font-size:14px;font-weight:800;margin:4px 0 6px;letter-spacing:.3px";
      const body = document.createElement("div");
      body.style.cssText = "font-size:11.8px;line-height:1.68;opacity:.92;font-weight:600";
      const hint = document.createElement("div");
      hint.style.cssText = "margin-top:10px;font-size:11.5px;opacity:.72;display:flex;align-items:center;gap:6px";
      const bar = document.createElement("div");
      bar.style.cssText = "display:flex;gap:8px;justify-content:flex-end;margin-top:12px";

      const mkBtn = (label, primary) => {
        const b = document.createElement("button");
        b.type = "button";
        b.textContent = label;
        b.style.cssText = "padding:6px 13px;border-radius:9px;cursor:pointer;font-size:12.5px;color:inherit;font-family:inherit;background:rgba(255,255,255,.06);border:1px solid rgba(170,190,240,.45)" +
          (primary ? ";background:#2f6bff;border-color:#2f6bff;color:#fff;font-weight:800" : "");
        return b;
      };
      const skipBtn = mkBtn("跳过", false);
      const prevBtn = mkBtn("上一步", false);
      bar.appendChild(skipBtn); bar.appendChild(prevBtn);
      card.appendChild(stepEl); card.appendChild(title); card.appendChild(body); card.appendChild(hint); card.appendChild(bar);

      const cleanup = () => {
        try { if (paletteApi) { paletteApi.keepAlive(false); paletteApi.close(); if (paletteBefore) paletteApi.apply(paletteBefore); } } catch (error) {}
        try { wrap.remove(); } catch (error) {}
        window.removeEventListener("resize", layout);
        try { if (window.__fairyTourRelayout === layout) window.__fairyTourRelayout = null; } catch (error) {}
        document.removeEventListener("pointermove", onMove, true);
        document.removeEventListener("pointerdown", onDown, true);
        document.removeEventListener("pointerup", onUp, true);
        document.removeEventListener("click", onClick, true);
        document.removeEventListener("contextmenu", onContext, true);
        if (autoTimer) { clearTimeout(autoTimer); autoTimer = null; }
        if (settingsPoll) { clearInterval(settingsPoll); settingsPoll = null; }
      };
      const close = () => cleanup();

      const petHas = (node) => !!(petRootEl && node && (node === petRootEl || petRootEl.contains(node)));
      const paletteHas = (node) => !!(petRootEl && node && node.closest && node.closest(".palette"));

      function complete() {
        // 第 5 步（挑颜色）完成后：把颜色还原成进入引导前的
        if (index === 4) {
          // 换好的颜色保留到教程结束，这里只收面板、不还原颜色
          if (paletteApi) {
            paletteApi.keepAlive(false);
            paletteApi.close();
          }
        }
        if (index >= TOUR_STEPS.length - 1) { cleanup(); return; }
        // 只在该动作匹配当前步骤时前进
        index++;
        render();
      }

      function advanceIf(need) {
        if (TOUR_STEPS[index].need === need) complete();
      }

      function onMove(e) { if (TOUR_STEPS[index].need === "hover" && petHas(e.target)) complete(); }
      function onDown(e) { if (petHas(e.target)) dragStart = { x: e.clientX, y: e.clientY }; }
      function onUp(e) {
        if (!dragStart) return;
        const moved = Math.abs(e.clientX - dragStart.x) + Math.abs(e.clientY - dragStart.y) > 6;
        dragStart = null;
        if (moved) advanceIf("drag");
      }
      function onClick(e) {
        if (TOUR_STEPS[index].need === "palette" && paletteHas(e.target)) {
          setTimeout(() => {
            if (TOUR_STEPS[index].need !== "palette") return;
            const nowId = paletteApi ? paletteApi.current() : null;
            if (nowId && nowId !== paletteBefore) complete();
          }, 60);
          return;
        }
        if (TOUR_STEPS[index].need === "click" && petHas(e.target)) { complete(); return; }
        if (TOUR_STEPS[index].need === "setting" && settingsEl && settingsEl.contains(e.target) && !card.contains(e.target)) { complete(); return; }
        if (TOUR_STEPS[index].need === "userMenuClick") {
          let el = e.target;
          while (el && el !== document.body) {
            if (!el.closest("[data-fairy-tour]")) {
              const t = textOf(el);
              if (t === "设置" || t === "Settings") {
                const rr = el.getBoundingClientRect();
                if (rr.left < 360 && rr.bottom > window.innerHeight - 460) {
                  setTimeout(() => complete(), 250);
                  return;
                }
              }
            }
            el = el.parentElement;
          }
          return;
        }
        if (TOUR_STEPS[index].need === "fairyNavClick") {
          const el = fairyNavEl();
          if (el && (el === e.target || el.contains(e.target))) { setTimeout(() => complete(), 350); return; }
        }
        if (TOUR_STEPS[index].need === "anyclick" && !card.contains(e.target)) {
          setTimeout(() => { if (TOUR_STEPS[index].need === "anyclick") { try { if (window.__fairyFlip) window.__fairyFlip(); } catch (error) {} layout(); } }, 300);
          complete();
          return;
        }
      }
      function onContext(e) { if (TOUR_STEPS[index].need === "context" && petHas(e.target)) complete(); }

      function unionRect(a, b) {
        if (!a) return b;
        if (!b) return a;
        const l = Math.min(a.left, b.left);
        const t = Math.min(a.top, b.top);
        const r = Math.max(a.right || a.left + a.width, b.right || b.left + b.width);
        const bo = Math.max(a.bottom || a.top + a.height, b.bottom || b.top + b.height);
        return { left: l, top: t, right: r, bottom: bo, width: r - l, height: bo - t };
      }
      const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
      const visible = (el) => !!(el && el.getClientRects && el.getClientRects().length > 0);
      const textOf = (el) => ((el && el.textContent) || "").trim();
      const ariaOf = (el) => ((el && (el.getAttribute("aria-label") || el.getAttribute("title"))) || "").trim();

      // 真正的设置窗口：里面一定有这些导航项
      const settingsDialogOpen = () => {
        const marks = ["账号与余额", "通用设置", "内置插件", "Agent 预设"];
        const hit = marks.find((m) => document.body.innerText.indexOf(m) >= 0);
        return !!hit;
      };
      const ourSectionVisible = () => {
        const el = document.querySelector("[data-fairy-settings]");
        return visible(el);
      };

      async function clickFairyNav() {
        const cands = Array.from(document.querySelectorAll('button,[role="button"],[role="tab"],a,li,div,span'))
          .filter((el) => visible(el) && textOf(el).toLowerCase() === "fairy");
        for (const el of cands.slice(0, 6)) {
          try { el.click(); } catch (error) {}
          await sleep(500);
          if (ourSectionVisible()) return true;
        }
        return false;
      }

      async function tryOpenSettings() {
        if (ourSectionVisible()) return true;
        if (settingsDialogOpen() && await clickFairyNav()) return true;

        // 只点"文字恰好是设置"的元素，避免点到插件/插件管理之类
        const direct = Array.from(document.querySelectorAll('button,[role="button"],[role="menuitem"],a,li'))
          .filter((el) => visible(el) && (textOf(el) === "设置" || ariaOf(el) === "设置" || textOf(el) === "Settings"));
        for (const el of direct.slice(0, 6)) {
          try { el.click(); } catch (error) {}
          await sleep(500);
          if (settingsDialogOpen()) {
            if (await clickFairyNav()) return true;
          }
        }
        return false;
      }

      let settingsPoll = null;
      function waitForSettings() {
        if (settingsPoll) clearInterval(settingsPoll);
        let tries = 0;
        settingsPoll = setInterval(() => {
          tries++;
          try {
            const marked = document.querySelector("[data-fairy-settings]");
            if (marked && marked.getClientRects().length) {
              settingsEl = marked.closest('[role="dialog"]') || marked.closest("[class*=modal]") || marked;
              layout();
              clearInterval(settingsPoll); settingsPoll = null;
              return;
            }
          } catch (error) {}
          if (tries > 40) { clearInterval(settingsPoll); settingsPoll = null; }
        }, 400);
      }

      function openSettingsPage() {
        // 已经在设置里就不动
        try {
          if (settingsEl && document.body.contains(settingsEl) && settingsEl.getClientRects().length) return;
        } catch (error) {}
        // 找页面上的"设置"入口点一下
        try {
          const all = Array.from(document.querySelectorAll("button, [role='button'], a, [title]"));
          const hit = all.find((el) => {
            const t = ((el.getAttribute("aria-label") || "") + " " + (el.getAttribute("title") || "") + " " + (el.textContent || "")).trim();
            return /设置|Settings/i.test(t) && el.getClientRects().length > 0;
          });
          if (hit) {
            hit.click();
            // 打开后重新取一次设置容器
            setTimeout(() => {
              try {
                const marked = document.querySelector("[data-fairy-settings]");
                if (marked) settingsEl = marked.closest('[role="dialog"]') || marked.closest("[class*=modal]") || marked;
                layout();
              } catch (error) {}
            }, 400);
          }
        } catch (error) {}
      }

      function settingsDialogEl() {
        const boxes = Array.from(document.querySelectorAll('[role="dialog"], [class*="dialog" i], [class*="modal" i], [class*="sheet" i], [class*="panel" i]'));
        for (const el of boxes) {
          if (visible(el) && el.innerText && el.innerText.indexOf("账号与余额") >= 0) return el;
        }
        const leaf = Array.from(document.querySelectorAll("*"))
          .find((el) => visible(el) && el.children.length === 0 && textOf(el) === "账号与余额");
        if (leaf) {
          let p = leaf.parentElement;
          for (let i = 0; i < 10 && p; i++) {
            if (p.innerText && p.innerText.indexOf("通用设置") >= 0) return p;
            p = p.parentElement;
          }
        }
        return null;
      }
      function navScope() {
        // 用"Vision Router"这类稳定导航项反推导航栏容器
        const anchors = ["Vision Router", "通用设置", "Agent 预设", "侧边卡片"];
        for (const a of anchors) {
          const leaf = Array.from(document.querySelectorAll("*"))
            .find((el) => visible(el) && el.children.length === 0 && textOf(el) === a);
          if (!leaf) continue;
          let p = leaf.parentElement;
          for (let i = 0; i < 8 && p; i++) {
            const t = p.innerText || "";
            if (t.toLowerCase().indexOf("fairy") >= 0 && t.length < 800) return p;
            p = p.parentElement;
          }
        }
        return settingsDialogEl() || document.body;
      }
      function fairyNavEl() {
        const scope = navScope();
        const all = Array.from(scope.querySelectorAll('button,[role="button"],[role="tab"],a,li,div,span'));
        const exact = all.filter((el) => visible(el) && textOf(el).toLowerCase() === "fairy");
        if (exact.length) return exact[0];
        const loose = all.filter((el) => visible(el) && /^fairy$/i.test(textOf(el)));
        return loose[0] || null;
      }

      function findByText(re) {
        const cands = Array.from(document.querySelectorAll('button,[role="button"],[role="tab"],a,li,div,span'));
        return cands.find((el) => {
          if (!el.getClientRects().length) return false;
          if (wrap.contains(el)) return false;
          const t = (el.getAttribute("aria-label") || "") + " " + (el.textContent || "");
          if (!re.test(t)) return false;
          return t.trim().length <= 40;
        }) || null;
      }

      function sayRect() {
        try {
          if (!window.__fairySayEl) return null;
          const el = window.__fairySayEl;
          if (!el.classList.contains("on")) return null;
          const r = el.getBoundingClientRect();
          return r.width > 4 ? r : null;
        } catch (error) { return null; }
      }

      function targetRect(step) {
        const pet = (step.target === "pet" || step.target === "petSay") && petRootEl
          ? petRootEl.getBoundingClientRect()
          : null;
        const set = step.target === "settings" && settingsEl ? settingsEl.getBoundingClientRect() : null;
        if (step.target === "petSay") return unionRect(pet, sayRect());
        if (step.target === "avatarRect") {
          return { left: 8, top: window.innerHeight - 64, width: 240, height: 56 };
        }
        if (step.target === "fairyNav") {
          const el = fairyNavEl();
          return el ? el.getBoundingClientRect() : null;
        }
        if (step.target === "avatar") {
          const el = findByText(/头像|account|profile|user/i);
          if (el) return el.getBoundingClientRect();
          // 头像默认在左下角
          return { left: 10, top: window.innerHeight - 66, width: 210, height: 58 };
        }
        if (step.target === "userMenu") {
          // 只认"头像弹层里"的设置：靠近左下角、且不是引导卡片自己
          const cands = Array.from(document.querySelectorAll('button,[role="button"],[role="menuitem"],a,li'))
            .filter((el) => {
              if (!visible(el)) return false;
              if (el.closest("[data-fairy-tour]")) return false;
              const t = textOf(el);
              if (t !== "设置" && t !== "Settings") return false;
              const r0 = el.getBoundingClientRect();
              return r0.left < 360 && r0.bottom > window.innerHeight - 460;
            });
          if (cands[0]) return cands[0].getBoundingClientRect();
          // 菜单从头像往上弹
          return { left: 10, top: Math.max(10, window.innerHeight - 360), width: 240, height: 290 };
        }
        if (step.target === "settingsEntry") {
          const el = findByText(/设置|Settings|Preferences/i);
          return el ? el.getBoundingClientRect() : null;
        }
        if (step.target === "fairyNav") {
          const el = findByText(/^\s*fairy\s*$/i) || findByText(/fairy/i);
          return el ? el.getBoundingClientRect() : null;
        }
        if (step.target === "pet" && paletteApi && (index === 3 || index === 4)) {
          const pr = paletteApi.rect();
          if (pr && pr.width > 4 && pr.height > 4) return unionRect(pet, pr);
        }
        return pet || set || null;
      }

      function layout() {
        try { if (window.__fairyFlip) window.__fairyFlip(); } catch (error) {}
        const step = TOUR_STEPS[index];
        const r = targetRect(step);
        if (!r || r.width < 4) {
          hole.style.opacity = "0";
          hole.style.width = "0px";
          hole.style.height = "0px";
          card.style.left = Math.round((window.innerWidth - card.offsetWidth) / 2) + "px";
          card.style.top = Math.round((window.innerHeight - card.offsetHeight) / 2) + "px";
          return;
        }
        const pad = 10;
        hole.style.opacity = "1";
        hole.style.left = Math.round(r.left - pad) + "px";
        hole.style.top = Math.round(r.top - pad) + "px";
        hole.style.width = Math.round(r.width + pad * 2) + "px";
        hole.style.height = Math.round(r.height + pad * 2) + "px";

        const cw = card.offsetWidth || 420;
        const ch = card.offsetHeight || 190;
        let left = Math.round(r.left + r.width / 2 - cw / 2);
        left = Math.max(16, Math.min(window.innerWidth - cw - 16, left));
        let top = Math.round(r.top - ch - 24);
        if (top < 16) top = Math.round(r.bottom + 24);
        if (top + ch > window.innerHeight - 16) top = Math.max(16, Math.round((window.innerHeight - ch) / 2));
        card.style.left = left + "px";
        card.style.top = top + "px";
      }

      function enterStep() {
        // 第 4、5 步：面板保持打开（不自动收）
        if (index === 3) {
          // 第 4 步：只保活，不代开 —— 让用户自己右键
          if (paletteApi) paletteApi.keepAlive(true);
        }
        if (index === 4) {
          // 第 5 步：保持面板打开（用户在第 4 步右键时已经打开，不要在这里再开/关，
          // 否则会和右键的开关逻辑打架）
          if (paletteApi) paletteApi.keepAlive(true);
        }
        // 第 6 步：自动演示 工作/工具/报错/完成

        if (index === 6) {
          tryOpenSettings().then((ok) => {
            if (!ok) waitForSettings();
            else {
              const marked = document.querySelector("[data-fairy-settings]");
              if (marked) settingsEl = marked.closest('[role="dialog"]') || marked.closest("[class*=modal]") || marked;
              layout();
            }
          }).catch(() => { waitForSettings(); });
        }
        if (index === 5) {
          const seq = ["working", "tool", "error", "done"];
          seq.forEach((st, i) => {
            setTimeout(() => {
              if (index !== 5) return;
              try { setForcedState(st); } catch (error) {}
            }, 500 + i * 1100);
          });
          setTimeout(() => {
            if (index !== 5) return;
            try { setForcedState(null); } catch (error) {}
            complete();
          }, 500 + seq.length * 1100 + 700);
        }
      }

      function render() {
        const st = TOUR_STEPS[index];
        stepEl.textContent = "第 " + (index + 1) + " / " + TOUR_STEPS.length + " 步";
        title.textContent = st.t;
        body.textContent = st.d;
        hint.textContent = "▸ " + st.hint;
        prevBtn.style.display = index === 0 ? "none" : "";
        if (autoTimer) { clearTimeout(autoTimer); autoTimer = null; }
        if (index !== 3 && index !== 4 && paletteApi) {
          paletteApi.keepAlive(false);
          paletteApi.close();
        }
        enterStep();
        requestAnimationFrame(layout);
        setTimeout(layout, 320);
        setTimeout(layout, 700);
      }

      skipBtn.addEventListener("click", (e) => { e.stopPropagation(); cleanup(); });
      prevBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (index > 0) { index--; render(); }
      });
      card.addEventListener("click", (e) => {
        e.stopPropagation();
        if (TOUR_STEPS[index].need === "done") cleanup();
      });

      document.addEventListener("pointermove", onMove, true);
      document.addEventListener("pointerdown", onDown, true);
      document.addEventListener("pointerup", onUp, true);
      document.addEventListener("click", onClick, true);
      document.addEventListener("contextmenu", onContext, true);
      window.addEventListener("resize", layout);
      window.__fairyTourRelayout = layout;

      wrap.appendChild(hole);
      wrap.appendChild(card);
      document.body.appendChild(wrap);
      render();
    }

    const FONT_STACK = '"HarmonyOS Sans SC", "HarmonyOS Sans", "MiSans", "PingFang SC", "Source Han Sans SC", "Noto Sans SC", "Microsoft YaHei UI", system-ui, sans-serif';
    const FONT_PRESETS = {
      light: {
        name: "全局细体",
        family: FONT_STACK,
        weight: 400,
        nameWeight: 400,
      },
      bold: {
        name: "全局粗体",
        family: FONT_STACK,
        weight: 800,
        nameWeight: 800,
      },
      mixed: {
        name: "混合方案",
        family: FONT_STACK,
        weight: 800,          // 正文粗
        nameWeight: 400,      // 铭牌细
      },
    };
    const FONT_MIGRATE = { system: "light", harmony: "bold", zzz: "bold" };
    function readFontPref() {
      const v = prefsRead("font", "light");
      if (v && FONT_PRESETS[v]) return v;
      if (v && FONT_MIGRATE[v]) return FONT_MIGRATE[v];
      return "light";
    }
    const fontListeners = new Set();
    // 临时调试：手动强制某个状态（设置卡里的"状态预览"）
    let petRootEl = null;
    let paletteApi = null;
    let paletteKeepAlive = false;
    let forcedState = null;
    const forceListeners = new Set();
    function setForcedState(id) {
      forcedState = id || null;               // "idle" 也算强制，只有 "auto" 才交还自动
      forceListeners.forEach((fn) => { try { fn(forcedState || "auto"); } catch (error) {} });
    }
    function setFontPref(id) {
      if (!FONT_PRESETS[id]) return;
      prefsWrite("font", id);
      fontListeners.forEach((fn) => { try { fn(id); } catch (error) {} });
    }

    const BUBBLE_PRESETS = {
      classic: { name: "经典" },
      zzz: { name: "绝区零" },
      glow: { name: "深色光感" },
    };
    function readBubblePref() {
      const v = prefsRead("bubble", "classic");
      if (v && BUBBLE_PRESETS[v]) return v;
      return "classic";
    }
    const bubbleListeners = new Set();
    function setBubblePref(id) {
      if (!BUBBLE_PRESETS[id]) return;
      prefsWrite("bubble", id);
      bubbleListeners.forEach((fn) => { try { fn(id); } catch (error) {} });
    }

    function makeSettingsSection(React) {
      const h = React.createElement;
      return function FairySettings() {
        const [current, setCurrent] = React.useState(readPaletteId());
        const [scale, setScale] = React.useState(readScalePref());
        const [anchor, setAnchor] = React.useState(readAnchorPref("bl"));
        const [linesOn, setLinesOn] = React.useState(readLinesPref());
        const [fontId, setFontId] = React.useState(readFontPref());
        const [serverState, setServerState] = React.useState("?");
        const [bubble, setBubble] = React.useState(readBubblePref());
        React.useEffect(() => {
          let alive = true;
          const pull = () => {
            fetch("/fairy/state?src=poll", { cache: "no-store" })
              .then((res) => (res.ok ? res.json() : null))
              .then((d) => {
                if (!alive || !d) return;
                setServerState(typeof d.state === "string" ? d.state : (d.busy ? "working" : "idle"));
              })
              .catch(() => {});
          };
          pull();
          const timer = setInterval(pull, 1500);
          return () => { alive = false; clearInterval(timer); };
        }, []);
        React.useEffect(() => {
          const sync = () => {
            setScale(readScalePref());
            setFontId(readFontPref());
            setBubble(readBubblePref());
            setAnchor(readAnchorPref("bl"));
            setLinesOn(readLinesPref());
            setCurrent(readPaletteId());
          };
          window.addEventListener("fairy-prefs", sync);
          return () => window.removeEventListener("fairy-prefs", sync);
        }, []);
        React.useEffect(() => {
          const fn = (id) => setCurrent(id);
          paletteListeners.add(fn);
          const fs = (v) => setScale(v);
          scaleListeners.add(fs);
          const fa = (v) => setAnchor(v);
          anchorListeners.add(fa);
          const fl = (v) => setLinesOn(v);
          linesListeners.add(fl);
          const ff = (v) => setFontId(v);
          fontListeners.add(ff);
          const fb = (v) => setBubble(v);
          bubbleListeners.add(fb);
          return () => {
            paletteListeners.delete(fn);
            scaleListeners.delete(fs);
            anchorListeners.delete(fa);
            linesListeners.delete(fl);
            fontListeners.delete(ff);
            bubbleListeners.delete(fb);
          };
        }, []);
        return h(
          "div",
          { "data-fairy-settings": "", style: { display: "flex", flexDirection: "column", gap: "14px", padding: "4px 2px" } },
          h("div", { style: { fontSize: "13px", opacity: 0.75 } }, "桌宠配色"),
          h(
            "div",
            { style: { display: "flex", gap: "10px", flexWrap: "wrap" } },
            PALETTE_PRESETS.map((p) =>
              h(
                "button",
                {
                  key: p.id,
                  type: "button",
                  title: p.name,
                  "aria-pressed": current === p.id,
                  onClick: () => { setPalette(p.id); setCurrent(p.id); },
                  style: {
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "7px 12px",
                    borderRadius: "9px",
                    cursor: "pointer",
                    color: "inherit",
                    background: current === p.id ? "rgba(120,160,255,.22)" : "transparent",
                    border: current === p.id ? "1px solid rgba(140,180,255,.85)" : "1px solid rgba(140,160,220,.35)",
                  },
                },
                h("span", {
                  style: {
                    width: "16px",
                    height: "16px",
                    borderRadius: "50%",
                    background: "linear-gradient(135deg," + p.body + "," + p.sky + ")",
                    boxShadow: "0 0 0 1px rgba(255,255,255,.25) inset",
                  },
                }),
                p.name
              )
            )
          ),
          h("div", { style: { fontSize: "13px", opacity: 0.75, marginTop: "4px" } }, "大小"),
          h(
            "div",
            { style: { display: "flex", alignItems: "center", gap: "10px" } },
            h("input", {
              type: "range",
              min: "60",
              max: "160",
              step: "5",
              value: String(Math.round(scale * 100)),
              onChange: (event) => {
                const v = Number(event.target.value) / 100;
                setScale(v);
                setScalePref(v);
              },
              style: { flex: "1" },
            }),
            h("span", { style: { fontSize: "12px", opacity: 0.7, width: "44px" } }, Math.round(scale * 100) + "%")
          ),
          h("div", { style: { fontSize: "13px", opacity: 0.75, marginTop: "4px" } }, "位置"),
          h(
            "div",
            { style: { display: "flex", gap: "8px", flexWrap: "wrap" } },
            [["bl", "左下"], ["br", "右下"], ["tl", "左上"], ["tr", "右上"]].map(([id, name]) =>
              h(
                "button",
                {
                  key: id,
                  type: "button",
                  onClick: () => {
                    setAnchor(id);
                    setAnchorPref(id);
                  },
                  style: {
                    padding: "6px 12px",
                    borderRadius: "8px",
                    cursor: "pointer",
                    color: "inherit",
                    background: anchor === id ? "rgba(120,160,255,.22)" : "transparent",
                    border: anchor === id ? "1px solid rgba(140,180,255,.85)" : "1px solid rgba(140,160,220,.35)",
                  },
                },
                name
              )
            )
          ),
          h("div", { style: { fontSize: "12px", opacity: 0.55, marginTop: "2px" } },
            "当前选择：" + (FONT_PRESETS[fontId] ? FONT_PRESETS[fontId].name : fontId) + " / " + (BUBBLE_PRESETS[bubble] ? BUBBLE_PRESETS[bubble].name : bubble)
          ),
          h("div", { style: { fontSize: "13px", opacity: 0.75, marginTop: "4px" } }, "气泡样式"),
          h(
            "div",
            { style: { display: "flex", gap: "8px", flexWrap: "wrap" } },
            Object.keys(BUBBLE_PRESETS).map((id) =>
              h(
                "button",
                {
                  key: id,
                  type: "button",
                  onClick: () => { setBubble(id); setBubblePref(id); },
                  style: {
                    padding: "6px 12px",
                    borderRadius: "8px",
                    cursor: "pointer",
                    color: "inherit",
                    background: bubble === id ? "rgba(120,160,255,.22)" : "transparent",
                    border: bubble === id ? "1px solid rgba(140,180,255,.85)" : "1px solid rgba(140,160,220,.35)",
                  },
                },
                BUBBLE_PRESETS[id].name
              )
            )
          ),
                    h("div", { style: { fontSize: "11.5px", opacity: 0.5, marginTop: "2px" } },
            "深色光感：深色模式下观感更佳"
          ),
          h("div", { style: { fontSize: "13px", opacity: 0.75, marginTop: "4px" } }, "字体"),
          h(
            "div",
            { style: { display: "flex", gap: "8px", flexWrap: "wrap" } },
            Object.keys(FONT_PRESETS).map((id) =>
              h(
                "button",
                {
                  key: id,
                  type: "button",
                  onClick: () => { setFontId(id); setFontPref(id); },
                  style: {
                    padding: "6px 12px",
                    borderRadius: "8px",
                    cursor: "pointer",
                    color: "inherit",
                    fontFamily: FONT_PRESETS[id].family,
                    fontWeight: FONT_PRESETS[id].weight,
                    background: fontId === id ? "rgba(120,160,255,.22)" : "transparent",
                    border: fontId === id ? "1px solid rgba(140,180,255,.85)" : "1px solid rgba(140,160,220,.35)",
                  },
                },
                FONT_PRESETS[id].name
              )
            )
          ),
          h(
            "label",
            { style: { display: "flex", alignItems: "center", gap: "8px", fontSize: "13px", marginTop: "4px" } },
            h("input", {
              type: "checkbox",
              checked: linesOn,
              onChange: (event) => {
                const on = !!event.target.checked;
                setLinesOn(on);
                setLinesPref(on);
              },
            }),
            "点击时说话"
          ),
          h("div", { style: { marginTop: "10px" } },
            h("button", {
              type: "button",
              onClick: (event) => {
                try {
                  const dlg = event.currentTarget.closest("[role=\"dialog\"]") || null;
                  runGuideTour(dlg);
                } catch (error) {}
              },
              style: {
                padding: "6px 12px",
                borderRadius: "8px",
                cursor: "pointer",
                color: "inherit",
                background: "rgba(120,160,255,.16)",
                border: "1px solid rgba(140,180,255,.6)",
              },
            }, "新手引导")
          )
        );
      };
    }

    function mount() {
      // 清掉可能残留的旧实例（热重载时旧实例可能还在淡出，300ms 后才移除）
      document.querySelectorAll("[" + ATTR + "]").forEach((node) => node.remove());

      const root = document.createElement("div");
      petRootEl = root;   // 引导用
      root.setAttribute(ATTR, "");
      root.innerHTML = `<div class="say"><b class="say-name"><i class="nm-fill">fairy</i></b><span class="say-text"></span></div>${artHtml}`;

      const style = document.createElement("style");
      style.setAttribute("data-dafeiyu-style", "");
      style.textContent = CSS;

      document.head.appendChild(style);
      document.body.appendChild(root);

      const say = root.querySelector(".say");
      const sayText = root.querySelector(".say-text");
      const lines = Array.isArray(CONFIG.lines) && CONFIG.lines.length > 0 ? CONFIG.lines : ["……"];
      let sayTimer = null;
      let blinkTimer = null;
      let blinkOffTimer = null;
      let disposed = false;

      const showSay = (text) => {
        if (say === null) return;
        updateFlip();
        if (sayText !== null) sayText.textContent = text;
        else say.textContent = text;
        say.classList.add("on");
        try {
          window.__fairySayEl = say;
          if (window.__fairyTourRelayout) {
            window.__fairyTourRelayout();
            setTimeout(() => { try { window.__fairyTourRelayout(); } catch (error) {} }, 80);
          }
        } catch (error) {}
        if (sayTimer !== null) clearTimeout(sayTimer);
        sayTimer = setTimeout(() => {
          say.classList.remove("on");
          sayTimer = null;
          try { if (window.__fairyTourRelayout) window.__fairyTourRelayout(); } catch (error) {}
        }, 5000);
      };

      // ── 位置：快捷键循环切换，记住在 localStorage ──
      const ANCHORS = ["bl", "br", "tr", "tl"];
      const ANCHOR_LABEL = { bl: "左下", tl: "左上", br: "右下", tr: "右上" };
      const SCALE_STORE = "dsh-fairy.scale";
      const LINES_STORE = "dsh-fairy.lines";
      const FONT_STORE = "dsh-fairy.font";
      const BUBBLE_STORE = "dsh-fairy.bubble";


      const ANCHOR_STORE = "dsh-fairy.anchor";
      const readAnchor = () => {
        try {
          const saved = localStorage.getItem(ANCHOR_STORE);
          if (ANCHORS.indexOf(saved) >= 0) return saved;
        } catch (error) {}
        return ANCHORS.indexOf(CONFIG.anchor) >= 0 ? CONFIG.anchor : "bl";
      };
      // 重播"入场"动画：先摘类、强制重排、再按锚点选方向加回
      const playEnter = (anchor) => {
        root.classList.remove("is-enter");
        void root.offsetWidth;
        root.setAttribute("data-enter", anchor);
        root.classList.add("is-enter");
      };
      const initialAnchor = readAnchor();
      root.setAttribute("data-anchor", initialAnchor);

      // 用户设置：大小 / 位置 / 台词（设置卡改了立即生效）
      try { console.log("[fairy] 1 挂载开始"); } catch (e) {}
      const applyScale = (v) => { root.style.setProperty("--fairy-scale", String(v)); };
      applyScale(readScalePref());

      const applyFont = (id) => {
        const f = FONT_PRESETS[id] || FONT_PRESETS.light;
        root.style.setProperty("--fairy-font", f.family);
        root.style.setProperty("--fairy-font-weight", String(f.weight));
        root.style.setProperty("--fairy-name-weight", String(f.nameWeight));
      };
      applyFont(readFontPref());
      fontListeners.add(applyFont);

      const applyBubble = (id) => {
        const key = BUBBLE_PRESETS[id] ? id : "classic";
        const zzz = key === "zzz";
        root.setAttribute("data-bubble", key);
        ["tl", "br"].forEach((k) => {
          const el = root.querySelector(".tick." + k);
          if (el) el.style.display = zzz ? "none" : "";
        });
      };
      applyBubble(readBubblePref());
      bubbleListeners.add(applyBubble);


      const onPrefsLoaded = () => {
        applyScale(readScalePref());
        applyFont(readFontPref());
        applyBubble(readBubblePref());
      };
      window.addEventListener("fairy-prefs", onPrefsLoaded);
      scaleListeners.add(applyScale);
      const applyAnchorPref = (a) => {
        clearFreePos();
        root.setAttribute("data-anchor", a);
        playEnter(a);
      };
      anchorListeners.add(applyAnchorPref);
      const applyLines = () => {};
      linesListeners.add(applyLines);

      // ── 自由位置：拖动后记住坐标 ──
      const POS_STORE = "dsh-fairy.pos";
      const updateFlip = () => {
        try {
          const box = root.getBoundingClientRect();
          const needAbove = Math.max(say ? say.offsetHeight : 0, 96) + 26;
          root.setAttribute("data-flip", box.top < needAbove ? "1" : "");
        } catch (error) {}
      };

      try { window.__fairyFlip = updateFlip; } catch (error) {}

      const applyFreePos = (x, y) => {
        const w = root.offsetWidth || CONFIG.width;
        const h = root.offsetHeight || CONFIG.height;
        const maxX = Math.max(4, window.innerWidth - w - 4);
        const maxY = Math.max(4, window.innerHeight - h - 4);
        root.setAttribute("data-free", "1");
        root.style.setProperty("--free-x", Math.min(Math.max(4, x), maxX) + "px");
        root.style.setProperty("--free-y", Math.min(Math.max(4, y), maxY) + "px");
        updateFlip();
        try { if (window.__fairyTourRelayout) window.__fairyTourRelayout(); } catch (error) {}
      };
      const saveFreePos = () => {
        const rect = root.getBoundingClientRect();
        try {
          localStorage.setItem(POS_STORE, JSON.stringify({ x: Math.round(rect.left), y: Math.round(rect.top) }));
        } catch (error) {}
      };
      const clearFreePos = () => {
        root.removeAttribute("data-free");
        root.style.removeProperty("--free-x");
        root.style.removeProperty("--free-y");
        try { localStorage.removeItem(POS_STORE); } catch (error) {}
      };
      try {
        const rawPos = localStorage.getItem(POS_STORE);
        if (rawPos) {
          const pos = JSON.parse(rawPos);
          if (pos && typeof pos.x === "number" && typeof pos.y === "number") applyFreePos(pos.x, pos.y);
        }
      } catch (error) {}

      try { console.log("[fairy] 2 名牌/缩放/字体 OK"); } catch (e) {}
      // ── 配色：五套预设（表在模块级，设置页共用）──
      const PALETTES = PALETTE_PRESETS;
      const PALETTE_STORE = "dsh-fairy.palette";
      const palette = document.createElement("div");
      palette.className = "palette";
      const applyPalette = (id) => {
        const next = PALETTES.filter((item) => item.id === id)[0] || PALETTES[0];
        root.style.setProperty("--fairy-body", next.body);
        root.style.setProperty("--fairy-deep", next.deep);
        root.style.setProperty("--fairy-gray", next.gray);
        root.style.setProperty("--fairy-sky", next.sky);
        root.style.setProperty("--fairy-pupil", next.pupil);
        palette.querySelectorAll("button").forEach((btn) => {
          btn.setAttribute("aria-pressed", btn.getAttribute("data-palette") === next.id ? "true" : "false");
        });
        try { localStorage.setItem(PALETTE_STORE, next.id); } catch (error) {}
      };
      paletteApplier = applyPalette;
      currentPaletteId = applyPalette && readPaletteId();
      PALETTES.forEach((item) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.setAttribute("data-palette", item.id);
        btn.setAttribute("title", item.name);
        btn.style.background = "linear-gradient(135deg, " + item.body + " 0%, " + item.sky + " 100%)";
        btn.addEventListener("click", (event) => {
          event.stopPropagation();
          try { if (window.__fairyTourRelayout) window.__fairyTourRelayout(); } catch (error) {}
          applyPalette(item.id);
          showSay(item.name);
        });
        palette.appendChild(btn);
      });
      root.appendChild(palette);
      let savedPalette = "gem";
      try { savedPalette = localStorage.getItem(PALETTE_STORE) || "gem"; } catch (error) {}
      applyPalette(savedPalette);

      // ── 拖动换位置（按住拖，松手记住；不触发台词） ──
      let dragState = null;
      let suppressClick = false;
      const onDragDown = (event) => {
        if (event.button !== 0) return;
        const rect = root.getBoundingClientRect();
        dragState = { x: event.clientX, y: event.clientY, left: rect.left, top: rect.top, moved: false };
        root.classList.add("is-dragging");
      };
      const onDragMove = (event) => {
        if (dragState === null) return;
        const dx = event.clientX - dragState.x;
        const dy = event.clientY - dragState.y;
        if (!dragState.moved && Math.abs(dx) + Math.abs(dy) > 4) dragState.moved = true;
        if (!dragState.moved) return;
        event.preventDefault();
        applyFreePos(dragState.left + dx, dragState.top + dy);
        try { if (window.__fairyTourRelayout) window.__fairyTourRelayout(); } catch (error) {}
      };
      const onDragUp = () => {
        if (dragState === null) return;
        const moved = dragState.moved;
        dragState = null;
        root.classList.remove("is-dragging");
        if (moved) {
          suppressClick = true;
          saveFreePos();
          setTimeout(() => { suppressClick = false; }, 60);
        }
      };
      window.addEventListener("pointermove", onDragMove);
      window.addEventListener("pointerup", onDragUp);
      const artNode = root.querySelector(".art-wrap");
      if (artNode !== null) artNode.addEventListener("pointerdown", onDragDown);
      try { console.log("[fairy] 3 配色面板 OK"); } catch (e) {}
      // 右键呼出配色面板（8 秒不动自动收起）
      const PALETTE_IDLE_MS = 8000;
      let paletteLastAt = 0;
      let paletteWatch = null;
      const closePalette = () => {
        if (!palette.classList.contains("on")) return;
        palette.classList.remove("on");
        paletteLastAt = 0;
        try { console.log("[dsh-pet-fairy] palette auto-closed"); } catch (error) {}
      };
      const touchPalette = () => { paletteLastAt = Date.now(); };
      const startPaletteWatch = () => {
        touchPalette();
        if (paletteWatch !== null) return;
        paletteWatch = setInterval(() => {
          if (!palette.classList.contains("on")) {
            clearInterval(paletteWatch);
            paletteWatch = null;
            return;
          }
          if (!paletteKeepAlive && paletteLastAt > 0 && Date.now() - paletteLastAt >= PALETTE_IDLE_MS) closePalette();
        }, 500);
      };
      const stopPaletteWatch = () => {
        if (paletteWatch !== null) { clearInterval(paletteWatch); paletteWatch = null; }
      };
      const onContextMenu = (event) => {
        event.preventDefault();
        if (palette.classList.contains("on")) {
          stopPaletteWatch();
          palette.classList.remove("on");
          paletteLastAt = 0;
          return;
        }
        updateFlip();
        palette.classList.add("on");
        startPaletteWatch();
        setTimeout(() => { try { if (window.__fairyTourRelayout) window.__fairyTourRelayout(); } catch (error) {} }, 60);
      };
      root.addEventListener("contextmenu", onContextMenu);

      paletteApi = {
        open: () => {
          if (!palette.classList.contains("on")) {
            palette.classList.add("on");
            startPaletteWatch();
          }
        },
        close: () => { stopPaletteWatch(); palette.classList.remove("on"); paletteLastAt = 0; },
        isOpen: () => palette.classList.contains("on"),
        rect: () => palette.getBoundingClientRect(),
        current: () => { try { return readPaletteId(); } catch (error) { return null; } },
        apply: (id) => { try { applyPalette(id); } catch (error) {} },
        keepAlive: (on) => { paletteKeepAlive = !!on; touchPalette(); },
      };

      // 只有"和面板本身的交互"才续命：打字、滚页面都不算
      const paletteActivity = () => { if (paletteLastAt > 0) touchPalette(); };
      palette.addEventListener("pointerenter", paletteActivity);
      palette.addEventListener("pointermove", paletteActivity, { passive: true });
      palette.addEventListener("pointerdown", paletteActivity, { passive: true });
      palette.addEventListener("wheel", paletteActivity, { passive: true });

      const hotkeyParts = String(CONFIG.hotkey || "ctrl+alt+f").toLowerCase().split("+").map((part) => part.trim());
      const hotkeyKey = hotkeyParts[hotkeyParts.length - 1];
      const hotkeyMods = hotkeyParts.slice(0, -1);
      const onKeyDown = (event) => {
        if (event.key.toLowerCase() !== hotkeyKey) return;
        if (event.ctrlKey !== hotkeyMods.includes("ctrl")) return;
        if (event.altKey !== hotkeyMods.includes("alt")) return;
        if (event.shiftKey !== hotkeyMods.includes("shift")) return;
        event.preventDefault();
        const current = root.getAttribute("data-anchor") || "bl";
        const index = ANCHORS.indexOf(current);
        const next = ANCHORS[(index + 1) % ANCHORS.length];
        clearFreePos();
        root.setAttribute("data-anchor", next);
        playEnter(next);
        try { localStorage.setItem(ANCHOR_STORE, next); } catch (error) {}
        showSay(ANCHOR_LABEL[next] || next);
      };
      window.addEventListener("keydown", onKeyDown);

      // 预览开关：Ctrl+Alt+K 切换"思考态"（半睁眼 + 扫光）
      let manualUntil = 0;
      const onThinkKey = (event) => {
        if (!event.ctrlKey || !event.altKey || event.key.toLowerCase() !== "k") return;
        event.preventDefault();
        manualUntil = Date.now() + 20000;
        root.classList.toggle("is-thinking");
      };
      window.addEventListener("keydown", onThinkKey);

      // 眼睛跟随指针：瞳孔与高光整体微移（最多 3.2px）
      let lookRaf = 0;
      let lastPointer = null;
      const applyLook = () => {
        lookRaf = 0;
        const event = lastPointer;
        if (event === null) return;
        const box = root.getBoundingClientRect();
        if (box.width === 0 || box.height === 0) return;
        const cx = box.left + box.width / 2;
        const cy = box.top + box.height * 0.46;
        const dx = event.clientX - cx;
        const dy = event.clientY - cy;
        const dist = Math.hypot(dx, dy) || 1;
        const strength = Math.min(1, dist / 300);
        const max = 3.2;
        root.style.setProperty("--look-x", ((dx / dist) * max * strength).toFixed(2) + "px");
        root.style.setProperty("--look-y", ((dy / dist) * max * strength).toFixed(2) + "px");
      };
      const onPointerMove = (event) => {
        lastPointer = event;
        if (lookRaf === 0) lookRaf = requestAnimationFrame(applyLook);
      };
      window.addEventListener("pointermove", onPointerMove);

      try { console.log("[fairy] 4 自动关闭计时器 OK"); } catch (e) {}
      // 真实状态：轮询主进程暴露的 /fairy/state（由 agent/assistant-stream 驱动）
      let pollTimer = null;
      const applyStateVisual = (state) => {
        root.setAttribute("data-fairy-state", state);
        root.classList.toggle("is-thinking", state === "working" || state === "thinking" || state === "tool");
        root.classList.toggle("is-tool", state === "tool");
        root.classList.toggle("is-done", state === "done");
        root.classList.toggle("is-error", state === "error");
      };
      const onForce = (state) => applyStateVisual(state === "auto" ? "idle" : state);
      forceListeners.add(onForce);

      let lastFairyState = "idle";
      let wasBusy = false;
      let doneTimer = null;
      let lastEventAt = Date.now();
      const DONE_LINES = [
        "主人，结果已呈于对话栏",
        "已完成，请您过目",
        "运算收敛，无异常",
        "本轮处理完毕",
        "结论已生成，建议核对",
        "已办妥，判断权交给您",
      ];
      const handleState = (data) => {
        lastEventAt = Date.now();
        if (forcedState !== null) return;
        if (Date.now() < manualUntil) return;
        if (data === null || typeof data.busy !== "boolean") return;
        let state = typeof data.state === "string" ? data.state : (data.busy ? "working" : "idle");
        if (data.busy && state !== "tool" && state !== "error") state = "working";   // busy 为准

        // 忙碌 → 空闲：先挂起 3 秒，期间又变忙就取消（避免工具空档误判完成）
        if (wasBusy && !data.busy && state !== "error") {
          if (doneTimer !== null) clearTimeout(doneTimer);
          doneTimer = setTimeout(() => {
            doneTimer = null;
            root.classList.add("is-done");
            setTimeout(() => root.classList.remove("is-done"), 1000);
            if (readLinesPref()) {
              showSay(DONE_LINES[Math.floor(Math.random() * DONE_LINES.length)]);
            }
            try { console.log("[fairy] 判定完成，说一句"); } catch (error) {}
          }, 1200);
        }
        if (data.busy && doneTimer !== null) {
          clearTimeout(doneTimer);
          doneTimer = null;
        }
        wasBusy = !!data.busy;
        applyStateVisual(state);
        lastFairyState = state;
      };

      // ① 优先推送
      let sse = null;
      try {
        sse = new EventSource("/fairy/events");
        sse.onopen = () => { try { console.log("[fairy] SSE 已连接"); } catch (error) {} };
        sse.onmessage = (event) => {
          try { handleState(JSON.parse(event.data)); } catch (error) {}
        };
        sse.onerror = () => {
          try { console.log("[fairy] 推送断开，切回轮询"); } catch (error) {}
        };
      } catch (error) {
        sse = null;
      }

      // ② 兜底轮询（推送没建立或断开时，2 秒一次）
      const syncBusy = () => {
        if (sse !== null && sse.readyState === 1) return;   // 推送健康就不轮询
        if (forcedState !== null) return;
        if (Date.now() < manualUntil) return;
        fetch("/fairy/state", { cache: "no-store" })
          .then((res) => (res.ok ? res.json() : null))
          .then(handleState)
          .catch(() => {});
      };
      pollTimer = setInterval(syncBusy, 2000);
      setInterval(() => {
        if (Date.now() - lastEventAt > 12000) {
          fetch("/fairy/state?src=watchdog", { cache: "no-store" })
            .then((res) => (res.ok ? res.json() : null))
            .then(handleState)
            .catch(() => {});
        }
      }, 6000);
      syncBusy();

      try { console.log("[fairy] 5 状态同步 OK"); } catch (e) {}
      // ── 悬浮窗投递：从 /fairy/inbox 取文字，写进 DSH 的输入框并回车 ──
      const findComposer = () => {
        const nodes = Array.from(
          document.querySelectorAll("textarea, [contenteditable='true'], [role='textbox']")
        );
        const shown = nodes.filter((node) => {
          const rect = node.getBoundingClientRect();
          return rect.width > 80 && rect.height > 12 && rect.top > 0 && rect.bottom <= window.innerHeight + 4;
        });
        if (shown.length === 0) return null;
        // 输入框通常最靠下，取 top 最大的
        return shown.sort((a, b) => b.getBoundingClientRect().top - a.getBoundingClientRect().top)[0];
      };

      const findSendButton = () => {
        const bottom = window.innerHeight * 0.55;
        const cands = Array.from(document.querySelectorAll("button")).filter((b) => {
          const r = b.getBoundingClientRect();
          return r.width > 0 && r.height > 0 && r.top > bottom && !b.disabled;
        });
        const labelled = cands.find((b) => {
          const t = (b.getAttribute("aria-label") || "") + (b.getAttribute("title") || "") + (b.textContent || "");
          return /发送|发送消息|send|submit/i.test(t);
        });
        if (labelled) return labelled;
        // 退而求其次：右下角最靠右的那个按钮
        return cands.sort((a, b) => b.getBoundingClientRect().left - a.getBoundingClientRect().left)[0] || null;
      };

      const readComposer = (el) => (el.tagName === "TEXTAREA" || el.tagName === "INPUT" ? el.value : el.textContent) || "";

      const injectIntoComposer = (text) => {
        const el = findComposer();
        if (el === null) return "no-composer";
        try { el.focus(); } catch (error) {}

        if (el.tagName === "TEXTAREA" || el.tagName === "INPUT") {
          const proto = el.tagName === "TEXTAREA" ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
          const setter = Object.getOwnPropertyDescriptor(proto, "value")?.set;
          if (setter) setter.call(el, text); else el.value = text;
        } else {
          const range = document.createRange();
          range.selectNodeContents(el);
          const sel = window.getSelection();
          sel.removeAllRanges();
          sel.addRange(range);
          document.execCommand("insertText", false, text);
        }
        el.dispatchEvent(new Event("input", { bubbles: true }));
        el.dispatchEvent(new Event("change", { bubbles: true }));

        const key = { key: "Enter", code: "Enter", keyCode: 13, which: 13, bubbles: true, cancelable: true };
        el.dispatchEvent(new KeyboardEvent("keydown", key));

        // 300ms 后检查是否清空；没清空就点发送按钮
        setTimeout(() => {
          const still = readComposer(el).trim().length > 0;
          if (!still) { showSay("已发送"); return; }
          const btn = findSendButton();
          if (btn === null) { showSay("找不到发送按钮"); return; }
          try {
            btn.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true }));
            btn.dispatchEvent(new PointerEvent("pointerup", { bubbles: true }));
            btn.click();
          } catch (error) {}
          setTimeout(() => {
            showSay(readComposer(el).trim().length === 0 ? "已发送" : "发送按钮也无效");
          }, 400);
        }, 300);

        return "ok";
      };
      const pullInbox = () => {
        fetch("/fairy/inbox", { cache: "no-store" })
          .then((res) => (res.ok ? res.json() : null))
          .then((data) => {
            if (data === null || typeof data.text !== "string" || data.text.length === 0) return;
            const result = injectIntoComposer(data.text);
            if (result !== "ok") showSay(result === "no-composer" ? "找不到输入框" : String(result));
          })
          .catch(() => {});
      };
      const inboxTimer = setInterval(pullInbox, 900);
      pullInbox();

      // 首次入场
      playEnter(initialAnchor);

      const onClick = (event) => {
        if (suppressClick) return;
        if (event.target instanceof Element && event.target.closest(".palette") !== null) return;
        if (!readLinesPref()) return;
        showSay(lines[Math.floor(Math.random() * lines.length)]);
      };
      root.addEventListener("click", onClick);

      // ── 眨眼调度：随机间隔 + 概率连眨 ──
      const doBlink = (durationMs) => {
        if (disposed) return;
        root.classList.add("is-blinking");
        blinkOffTimer = setTimeout(() => {
          root.classList.remove("is-blinking");
          blinkOffTimer = null;
        }, durationMs);
      };

      const scheduleBlink = () => {
        const base = BLINK.sec * 1000;
        const jitter = (Math.random() * 2 - 1) * BLINK.jitterPct / 100;
        const delay = Math.max(900, base * (1 + jitter));
        blinkTimer = setTimeout(() => {
          const hold = BLINK.closeMs + BLINK.holdMs;
          doBlink(hold);
          if (Math.random() < BLINK.doubleChance) {
            setTimeout(() => doBlink(hold), hold + 140);
          }
          scheduleBlink();
        }, delay);
      };

      if (ART.mode === "svg" || (ART.mode === "img" && ART.blinkSrc)) {
        scheduleBlink();
      }

      return () => {
        disposed = true;
        if (sayTimer !== null) clearTimeout(sayTimer);
        if (blinkTimer !== null) clearTimeout(blinkTimer);
        if (blinkOffTimer !== null) clearTimeout(blinkOffTimer);
        if (pollTimer !== null) clearInterval(pollTimer);
        if (inboxTimer !== null) clearInterval(inboxTimer);
        root.removeEventListener("click", onClick);
        root.removeEventListener("contextmenu", onContextMenu);
        window.removeEventListener("pointermove", onDragMove);
        window.removeEventListener("pointerup", onDragUp);
        window.removeEventListener("keydown", onKeyDown);
        window.removeEventListener("keydown", onThinkKey);
        window.removeEventListener("pointermove", onPointerMove);
        if (lookRaf !== 0) cancelAnimationFrame(lookRaf);
        // 淡出后再真正移除
        root.classList.remove("is-enter");
        root.classList.add("is-leaving");
        setTimeout(() => {
          root.remove();
          style.remove();
        }, 300);
      };
    }

    function apply(ctx) {
      try {
        const effect =
          ctx && typeof ctx.effect === "function"
            ? (fn) => ctx.effect(fn, "dsh-pet-fairy: mount")
            : (fn) => { fn(); };
        effect(mount);
      } catch (error) {
        try { console.warn("[dsh-pet-fairy] mount failed:", error); } catch {}
      }

      // 设置 → 插件 → fairy：配色选择区
      try {
        let React = null;
        try { React = require("react"); } catch (error) { React = null; }
        const slots = ctx && typeof ctx.get === "function" ? ctx.get("slots") : ctx && ctx.slots;
        if (React !== null && slots && typeof slots.inject === "function" && typeof slots.register === "function") {
          const section = makeSettingsSection(React);
          const off = slots.inject("settings.section", () =>
            slots.register(
              {
                name: "settings.section",
                id: "dsh-pet-fairy",
                order: 120,
                label: () => "fairy",
              },
              section
            )
          );
          if (typeof ctx.effect === "function") {
            ctx.effect(() => () => { try { off?.(); } catch (error) {} }, "dsh-pet-fairy: settings section");
          }
        } else {
          console.warn("[dsh-pet-fairy] settings section skipped", { react: React !== null, slots: Boolean(slots) });
        }
      } catch (error) {
        try { console.warn("[dsh-pet-fairy] settings section failed:", error); } catch {}
      }
    }

    exports.isPlugin = true;
    exports.inject = [];
    exports.apply = apply;
    return module.exports;
  }
});
