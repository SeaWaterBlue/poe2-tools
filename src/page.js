export function renderPage() {
  return `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>POE2工具</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700&family=Noto+Sans+SC:wght@400;500;600;700&family=Rajdhani:wght@500;600;700&display=swap');
    :root {
      --bg: #0d1013;
      --card: rgba(29, 31, 31, 0.96);
      --card-soft: rgba(37, 39, 38, 0.9);
      --ink: #e7eef3;
      --muted: #91a3b0;
      --line: rgba(183, 157, 102, 0.32);
      --gold: #d4b36c;
      --gold-deep: #a98243;
      --cyan: #8fb8ae;
      --panel: rgba(10, 15, 20, 0.58);
      --shadow: 0 18px 46px rgba(0, 0, 0, 0.3);
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      min-height: 100vh;
      background:
        radial-gradient(circle at 12% 0%, rgba(123, 147, 132, 0.12), transparent 28%),
        radial-gradient(circle at 84% 14%, rgba(161, 126, 65, 0.14), transparent 24%),
        linear-gradient(135deg, #0c0f11 0%, #171817 52%, #0c0f11 100%);
      color: var(--ink);
      font-family: "Noto Sans SC", "PingFang SC", "Hiragino Sans GB", "Heiti SC", "PingFang TC", "Heiti TC", sans-serif;
      letter-spacing: .015em;
    }
    header {
      position: sticky;
      top: 0;
      z-index: 5;
      background: rgba(12, 17, 22, 0.78);
      backdrop-filter: blur(18px);
      border-bottom: 1px solid var(--line);
    }
    footer {
      margin-top: 28px;
      border-top: 1px solid var(--line);
    }
    .wrap {
      width: min(1180px, calc(100% - 48px));
      margin: 0 auto;
    }
    header .wrap, footer .wrap {
      min-height: 68px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    .brand {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .mark {
      width: 38px;
      height: 38px;
      display: grid;
      place-items: center;
      border: 1px solid var(--gold);
      color: var(--gold);
      font-size: 13px;
      font-weight: 700;
      letter-spacing: 0.04em;
      transition: transform 0.18s ease, background 0.18s ease, color 0.18s ease;
    }
    .brand:hover .mark {
      transform: translateY(-1px);
      background: var(--gold);
      color: #1a1f24;
    }
    .brand strong {
      display: block;
      font-size: 20px;
      font-family: "Cinzel", "PingFang SC", sans-serif;
      letter-spacing: 0.08em;
      font-weight: 700;
    }
    .brand small, header span, footer p, .lead, .help p, .cand small, .gem small, .empty, .hint {
      color: var(--muted);
    }
    .brand small { display: block; margin-top: 2px; font-size: 12px; }
    main.wrap { padding: 34px 0 10px; }
    .hero { max-width: 760px; margin-bottom: 24px; }
    .eyebrow { margin: 0 0 10px; color: var(--gold); font-size: 12px; font-weight: 700; letter-spacing: .16em; text-transform: uppercase; }
    h1 { margin: 0 0 10px; font-family: "Cinzel", "PingFang SC", sans-serif; font-size: clamp(30px, 5vw, 52px); line-height: 1.06; font-weight: 650; letter-spacing: -.035em; }
    .lead { max-width: 620px; margin: 0; font-size: 16px; line-height: 1.7; }
    .board { position: relative; }
    .board-grid { display: grid; grid-template-columns: minmax(0, 1.85fr) minmax(260px, .72fr); gap: 18px; align-items: start; }
    .card { 
      background: linear-gradient(145deg, var(--card), var(--card-soft));
      border: 1px solid var(--line);
      border-radius: 4px;
      padding: 26px;
      box-shadow: var(--shadow);
      position: relative;
      overflow: hidden;
      transition: transform 0.18s ease, box-shadow 0.18s ease, border-color 0.18s ease;
      animation: card-rise .62s cubic-bezier(.2,.8,.2,1) both;
    }
    .card:hover {
      transform: translateY(-3px);
      border-color: rgba(225, 189, 118, .72);
      box-shadow: 0 16px 32px rgba(0, 0, 0, 0.36);
    }
    .card::before { content: ""; position: absolute; inset: 8px; border: 1px solid rgba(212, 179, 108, .08); pointer-events: none; }
    .card::after { content: ""; position: absolute; top: 0; left: 28px; width: 120px; height: 2px; background: linear-gradient(90deg, transparent, var(--gold), transparent); }
    .feature > * { position: relative; z-index: 1; }
    @keyframes card-rise { from { opacity: 0; transform: translateY(18px) scale(.985); } to { opacity: 1; transform: translateY(0) scale(1); } }
    @keyframes panel-in { from { opacity: 0; transform: translateY(7px); } to { opacity: 1; transform: translateY(0); } }
    @keyframes spin { to { transform: rotate(360deg); } }
    @keyframes pulse-line { 0%, 100% { opacity: .45; } 50% { opacity: 1; } }
    .card h2 {
      margin: 0 0 12px;
      font-size: 16px;
    }
    .feature h2 { font-family: "Cinzel", "PingFang SC", sans-serif; font-size: 24px; letter-spacing: .04em; color: #f0dfb3; }
    .feature .card-kicker::before { content: "◆"; margin-right: 7px; color: var(--gold); font-size: 9px; }
    .language-row { display: flex; gap: 7px; margin: 0 0 18px; }
    .language-tag { border: 1px solid rgba(143, 184, 174, .35); border-radius: 2px; padding: 4px 8px; color: var(--cyan); background: rgba(19, 34, 32, .34); font-size: 11px; letter-spacing: .03em; }
    .input-shell { position: relative; }
    .input-shell::before { content: "⌕"; position: absolute; left: 13px; top: 9px; color: var(--gold); font-size: 22px; line-height: 1; z-index: 1; }
    .input-shell input { padding-left: 38px; }
    .card-kicker { color: var(--cyan); font-size: 12px; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; margin-bottom: 10px; }
    .card p { line-height: 1.65; }
    .stat-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-top: 18px; }
    .stat { padding: 14px 12px; border: 1px solid var(--line); border-radius: 12px; background: rgba(7, 11, 15, .26); }
    .stat strong { display: block; color: var(--gold); font-size: 24px; line-height: 1; }
    .stat span { display: block; margin-top: 7px; color: var(--muted); font-size: 12px; }
    .tip-list { display: grid; gap: 12px; margin: 0; padding: 0; list-style: none; }
    .tip-list li { display: flex; gap: 10px; color: var(--muted); font-size: 14px; line-height: 1.55; }
    .tip-list li::before { content: "✦"; flex: 0 0 auto; color: var(--gold); }
    .help {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 14px;
    }
    .help p { margin: 0; font-size: 14px; }
    .ask {
      width: 22px;
      height: 22px;
      border: 1px solid var(--line);
      border-radius: 12px;
      background: transparent;
      color: var(--gold);
      font: inherit;
      font-size: 13px;
      cursor: pointer;
      position: relative;
      overflow: hidden;
      transition: background 0.18s ease, color 0.18s ease, transform 0.18s ease;
    }
    .ask:hover {
      background: var(--gold);
      color: #1a1f24;
      transform: scale(1.06);
    }
    label { display: block; margin-bottom: 8px; font-size: 14px; }
    input[type="text"] {
      width: 100%;
      height: 46px;
      border: 1px solid var(--line);
      padding: 0 14px;
      font: inherit;
      color: var(--ink);
      background: var(--panel);
      transition: border-color 0.18s ease, box-shadow 0.18s ease;
    }
    input[type="text"]:hover { border-color: #5b7080; }
    input[type="text"]:focus {
      outline: none;
      border-color: var(--gold);
      box-shadow: 0 0 0 3px rgba(215, 192, 138, 0.16);
    }
    .cands {
      display: none;
      margin-top: 10px;
      border: 1px solid var(--line);
      overflow: hidden;
    }
    .cands.is-on { display: block; animation: panel-in .2s ease both; }
    .cands h2 {
      margin: 0;
      padding: 8px 12px;
      font-size: 13px;
      background: rgba(32, 43, 53, .8);
    }
    .cand {
      width: 100%;
      display: grid;
      grid-template-columns: 36px 1fr;
      gap: 10px;
      align-items: center;
      border: 0;
      border-top: 1px solid var(--line);
      background: var(--panel);
      padding: 8px 12px;
      text-align: left;
      font: inherit;
      color: var(--ink);
      cursor: pointer;
      transition: background 0.16s ease, padding-left 0.16s ease;
    }
    .cand.is-on, .cand:hover {
      background: #24303a;
      padding-left: 16px;
    }
    .cand img {
      width: 36px;
      height: 36px;
      object-fit: contain;
      transition: transform 0.16s ease;
    }
    .cand:hover img { transform: scale(1.06); }
    .cand strong { display: block; font-size: 15px; }
    .actions { margin-top: 14px; display: flex; gap: 10px; }
    .go, .clear {
      height: 44px;
      padding: 0 24px;
      border-radius: 2px;
      font-weight: 650;
      letter-spacing: .02em;
      font-family: "Rajdhani", "PingFang SC", sans-serif;
      font-size: 15px;
      position: relative;
      overflow: hidden;
      font: inherit;
      cursor: pointer;
      transition: transform 0.16s ease, background 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease;
    }
    .go { border: 1px solid #f0d38e; background: linear-gradient(180deg, #e2c17a 0%, #c0954e 52%, #a87838 100%); color: #211b12; text-shadow: 0 1px rgba(255,255,255,.22); box-shadow: inset 0 1px 0 rgba(255,255,255,.38), 0 5px 12px rgba(0,0,0,.2); }
    .go:hover {
      background: var(--gold-deep);
      transform: translateY(-1px);
      box-shadow: 0 8px 16px rgba(215, 192, 138, 0.18);
    }
    .go:active, .clear:active { transform: translateY(1px); }
    .go::after, .clear::after { content: ""; position: absolute; inset: 0; background: linear-gradient(115deg, transparent 35%, rgba(255,255,255,.15) 50%, transparent 65%); transform: translateX(-120%); transition: transform .35s ease; }
    .go:hover::after, .clear:hover::after { transform: translateX(120%); }
    .go.is-loading { pointer-events: none; color: transparent; }
    .go.is-loading::before { content: ""; position: absolute; left: 50%; top: 50%; width: 15px; height: 15px; margin: -8px 0 0 -8px; border: 2px solid rgba(33,27,18,.35); border-top-color: #211b12; border-radius: 50%; animation: spin .7s linear infinite; }
    .go:disabled, .clear:disabled { cursor: wait; opacity: .72; transform: none; }
    .ripple { position: absolute; width: 12px; height: 12px; border-radius: 50%; background: rgba(255,255,255,.55); transform: translate(-50%, -50%) scale(0); pointer-events: none; animation: ripple .5s ease-out forwards; }
    @keyframes ripple { to { transform: translate(-50%, -50%) scale(16); opacity: 0; } }
    .clear {
      border: 1px solid var(--line);
      border-radius: 2px;
      background: rgba(17, 19, 19, .75);
      color: #d3c29b;
      box-shadow: inset 0 1px 0 rgba(255,255,255,.05);
    }
    .clear:hover {
      border-color: var(--gold);
      background: rgba(91, 73, 42, .42);
    }
    .feature-body { display: grid; grid-template-columns: minmax(0, .92fr) minmax(0, 1.08fr); gap: 22px; align-items: start; }
    .side-card { min-height: 100%; }
    .side-card h2 { font-family: "Cinzel", "PingFang SC", sans-serif; color: #f0dfb3; font-size: 20px; letter-spacing: .04em; }
    .side-card .side-intro { color: var(--muted); font-size: 14px; line-height: 1.7; margin: 0 0 18px; }
    .status-list { display: grid; gap: 10px; margin: 0; padding: 0; list-style: none; }
    .status-list li { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 11px 12px; border: 1px solid rgba(183,157,102,.24); background: rgba(8,12,16,.36); color: var(--muted); font-size: 13px; }
    .status-list strong { color: #d9c58f; font-weight: 650; }
    .status-dot { width: 7px; height: 7px; border-radius: 50%; background: #8fb8ae; box-shadow: 0 0 12px rgba(143,184,174,.8); animation: pulse-line 1.8s ease-in-out infinite; }
    .side-divider { height: 1px; margin: 20px 0; background: linear-gradient(90deg, transparent, var(--line), transparent); }
    .future-note { margin: 0; color: #b9a979; font-size: 13px; line-height: 1.7; }
    .result-pane {
      padding: 14px;
      min-height: 214px;
      border: 1px solid var(--line);
      border-radius: 12px;
      background: linear-gradient(145deg, rgba(9, 12, 13, .78), rgba(35, 34, 29, .34));
    }
    .result-pane h3 {
      margin: 0 0 10px;
      font-size: 14px;
      color: #e8d7ad;
      letter-spacing: .04em;
      font-family: "Cinzel", "PingFang SC", sans-serif;
    }
    .result { display: none; gap: 10px; }
    .result.is-on { display: grid; animation: panel-in .28s ease both; }
    .gem {
      display: grid;
      grid-template-columns: 56px 1fr 1fr;
      gap: 12px;
      align-items: center;
      border: 1px solid var(--line);
      border-radius: 12px;
      padding: 10px;
      transition: border-color 0.16s ease, background 0.16s ease;
    }
    .gem:hover {
      border-color: var(--gold);
      background: #202830;
    }
    .gem img {
      width: 56px;
      height: 56px;
      object-fit: contain;
      background: #10151a;
      transition: transform 0.16s ease;
    }
    .gem:hover img { transform: scale(1.05); }
    .gem b { display: block; font-size: 12px; color: var(--muted); font-weight: 600; }
    .gem strong { font-size: 18px; }
    .error, .empty, .hint { display: none; margin: 0; font-size: 14px; }
    .error { color: #e0a0a0; }
    .error.is-on, .empty.is-on, .hint.is-on { display: block; }
    .hint::before { content: "✦"; margin-right: 8px; color: var(--gold); }
    dialog {
      width: min(520px, calc(100% - 32px));
      border: 1px solid var(--line);
      background: var(--card);
      padding: 18px;
      color: var(--ink);
    }
    dialog::backdrop { background: rgba(8, 10, 12, 0.62); }
    dialog h2 { margin: 0 0 10px; font-size: 16px; }
    dialog p, dialog li { color: var(--muted); font-size: 14px; line-height: 1.65; }
    dialog ul { margin: 8px 0 14px; padding-left: 18px; }
    @media (max-width: 860px) {
      .wrap { width: calc(100% - 24px); }
      header .wrap, footer .wrap { min-height: 60px; }
      main.wrap { padding-top: 18px; }
      h1 { font-size: 24px; }
      .card { width: 100%; padding: 16px; }
      .card:hover { transform: none; }
      .board-grid, .feature-body { grid-template-columns: 1fr; }
      .gem { grid-template-columns: 56px 1fr; }
      .gem .tw { grid-column: 2; }
    }
    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after { transition: none !important; animation: none !important; }
    }
    /* visual pass: darker atlas panel with stronger hierarchy */
    body {
      background:
        radial-gradient(ellipse at 50% -18%, rgba(173, 137, 70, .18), transparent 42%),
        radial-gradient(circle at 92% 72%, rgba(62, 126, 117, .1), transparent 28%),
        #090d11;
    }
    body::before { content: ""; position: fixed; inset: 0; pointer-events: none; opacity: .24; background-image: linear-gradient(rgba(255,255,255,.018) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.018) 1px, transparent 1px); background-size: 34px 34px; mask-image: linear-gradient(to bottom, black, transparent 78%); }
    header { background: rgba(7, 11, 15, .72); border-bottom-color: rgba(214, 178, 101, .22); }
    header .wrap { min-height: 76px; }
    .mark { width: 42px; height: 42px; border-radius: 11px; background: linear-gradient(145deg, rgba(212,179,108,.2), rgba(212,179,108,.03)); box-shadow: inset 0 0 0 1px rgba(255,255,255,.05), 0 0 24px rgba(212,179,108,.1); }
    .brand strong { font-size: 18px; }
    header span { padding: 7px 12px; border: 1px solid rgba(143,184,174,.22); border-radius: 99px; color: #a9c9c0; font-size: 12px; background: rgba(31,66,62,.2); }
    main.wrap { padding-top: 52px; }
    .board-grid { grid-template-columns: minmax(0, 1.52fr) minmax(300px, .64fr); gap: 20px; }
    .card { border-radius: 18px; padding: 30px; background: linear-gradient(150deg, rgba(28,34,39,.96), rgba(15,20,25,.98)); border-color: rgba(205,171,99,.27); box-shadow: 0 24px 70px rgba(0,0,0,.42), inset 0 1px 0 rgba(255,255,255,.035); }
    .card::before { inset: 12px; border-radius: 12px; border-color: rgba(212,179,108,.08); }
    .card::after { left: 30px; width: 180px; height: 3px; border-radius: 99px; }
    .feature h2 { font-size: clamp(25px, 3vw, 34px); margin-bottom: 14px; }
    .feature .card-kicker, .side-card .card-kicker { color: #91c4b9; letter-spacing: .18em; }
    .language-row { margin-bottom: 24px; gap: 8px; }
    .language-tag { border-radius: 99px; padding: 6px 11px; background: rgba(38,83,76,.23); }
    .feature-body { gap: 28px; }
    .result-pane { min-height: 250px; border-radius: 16px; padding: 18px; background: rgba(5,10,14,.46); }
    .result-pane h3 { font-size: 13px; color: #a8cfc5; text-transform: uppercase; letter-spacing: .14em; }
    input[type="text"] { height: 52px; border-radius: 11px; background: rgba(5,10,14,.66); border-color: rgba(169,145,91,.4); }
    input[type="text"]:focus { box-shadow: 0 0 0 4px rgba(143,184,174,.12), 0 0 26px rgba(143,184,174,.08); }
    .actions { margin-top: 18px; }
    .go, .clear { height: 48px; border-radius: 11px; }
    .go { min-width: 132px; background: linear-gradient(135deg, #e8ca84, #af7e3c); box-shadow: 0 10px 24px rgba(177,130,58,.22), inset 0 1px rgba(255,255,255,.42); }
    .go:hover { transform: translateY(-2px); filter: saturate(1.12) brightness(1.08); }
    .clear { padding: 0 20px; background: rgba(255,255,255,.035); }
    .clear:hover { transform: translateY(-2px); }
    .gem { border-radius: 14px; padding: 12px; background: rgba(255,255,255,.025); }
    .gem img { border-radius: 10px; }
    .side-card { background: linear-gradient(160deg, rgba(24,43,45,.9), rgba(15,22,27,.98)); }
    .side-card h2 { font-size: 25px; margin-bottom: 12px; }
    .status-list li { border-radius: 10px; background: rgba(5,13,16,.36); border-color: rgba(143,184,174,.16); }
    .ask { border-radius: 50%; }
    footer { border-top-color: rgba(205,171,99,.18); }
    @media (max-width: 860px) { main.wrap { padding-top: 24px; } .card { padding: 20px; border-radius: 15px; } .board-grid { gap: 14px; } }
    /* POE2 inspired ornate pass */
    .wrap { width: min(1120px, calc(100% - 34px)); }
    header { background: linear-gradient(180deg, rgba(7,9,12,.94), rgba(10,14,19,.78)); }
    header .wrap { min-height: 64px; }
    header .wrap::after { content: ""; position: absolute; left: 50%; right: 0; top: 63px; height: 1px; background: linear-gradient(90deg, transparent, rgba(215,183,112,.34), transparent); pointer-events: none; }
    .board-grid { grid-template-columns: minmax(0, 1fr) 280px; gap: 14px; }
    .card { border-radius: 5px; padding: 22px; background: linear-gradient(145deg, rgba(36,35,31,.98), rgba(17,21,26,.98)); border: 1px solid rgba(196,158,84,.54); box-shadow: 0 18px 45px rgba(0,0,0,.5), inset 0 0 0 1px rgba(255,255,255,.025); }
    .card::before { inset: 6px; border-radius: 2px; border: 1px solid rgba(226,193,118,.13); }
    .card::after { left: 50%; top: -1px; width: 220px; height: 2px; transform: translateX(-50%); background: linear-gradient(90deg, transparent, #e0bc70 18%, #fff0bc 50%, #e0bc70 82%, transparent); }
    .feature { min-width: 0; }
    .feature h2 { font-family: "Noto Sans SC", "PingFang SC", sans-serif; font-size: 24px; font-weight: 700; letter-spacing: .02em; text-shadow: 0 2px 0 #17120b, 0 0 18px rgba(226,193,118,.12); }
    .feature .card-kicker, .side-card .card-kicker { font-family: Georgia, serif; font-size: 11px; color: #cda75b; letter-spacing: .2em; }
    .help { margin-bottom: 10px; }
    .language-row { margin-bottom: 15px; }
    .language-tag { border-radius: 2px; padding: 4px 9px; color: #c5d5d0; background: rgba(24,55,53,.36); border-color: rgba(126,176,164,.4); }
    .feature-body { gap: 16px; }
    label { margin-bottom: 6px; color: #d7c69e; font-size: 13px; }
    .input-shell::before { left: 12px; top: 8px; font-size: 20px; color: #dab56c; }
    .input-shell input, input[type="text"] { display: block; width: 100%; height: 44px; min-height: 44px; padding: 0 12px 0 36px; border-radius: 3px; border: 1px solid rgba(191,158,91,.62); background: linear-gradient(180deg, rgba(7,12,17,.9), rgba(16,20,24,.86)); font-family: "Noto Sans SC", "PingFang SC", sans-serif; font-size: 14px; line-height: 44px; }
    .input-shell input::placeholder { color: #72808a; opacity: 1; }
    .input-shell input:focus { border-color: #e0bc70; box-shadow: 0 0 0 2px rgba(224,188,112,.15), inset 0 0 18px rgba(224,188,112,.05); }
    .actions { margin-top: 12px; gap: 8px; }
    .search-row { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 8px; align-items: stretch; }
    .search-row .actions { margin-top: 0; display: flex; gap: 8px; }
    .go, .clear { height: 40px; border-radius: 3px; font-size: 14px; }
    .go { min-width: 112px; }
    .result-pane { min-height: 208px; padding: 13px; border-radius: 3px; border-color: rgba(196,158,84,.4); background: rgba(6,11,16,.58); }
    .result-pane h3 { margin-bottom: 8px; color: #d6b66f; font-family: Georgia, serif; letter-spacing: .1em; }
    .gem { border-radius: 3px; padding: 9px; gap: 9px; background: rgba(25,29,31,.72); }
    .gem img { border-radius: 2px; }
    .side-card { min-height: 0; padding: 20px; background: linear-gradient(145deg, rgba(27,39,42,.96), rgba(15,21,25,.98)); }
    .side-card h2 { font-family: Georgia, serif; font-size: 21px; margin-bottom: 8px; }
    .side-card .side-intro { margin-bottom: 12px; font-size: 13px; line-height: 1.55; }
    .status-list { gap: 7px; }
    .status-list li { padding: 8px 10px; border-radius: 3px; font-size: 12px; }
    .side-divider { margin: 13px 0; }
    .future-note { font-size: 12px; line-height: 1.55; }
    @media (max-width: 860px) { .wrap { width: calc(100% - 20px); } .board-grid { grid-template-columns: 1fr; } .card { padding: 17px; } .feature-body { gap: 13px; } .search-row { grid-template-columns: 1fr; } .search-row .actions { display: grid; grid-template-columns: 1fr 1fr; } }
    @media (min-width: 861px) {
      main.wrap { min-height: 0; display: block; }
      .board { display: block; }
      .board-grid { width: 100%; margin: 0; grid-template-columns: repeat(3, minmax(0, 1fr)); align-items: start; }
      .feature, .side-card { grid-column: span 1; }
      .feature, .side-card { height: auto; }
      .feature-body { min-height: 0; grid-template-columns: 1fr; }
      .search-row { grid-template-columns: 1fr; }
      .search-row .actions { display: grid; grid-template-columns: 1fr 1fr; }
      .result-pane { height: auto; }
    }

    .status-trigger { height: 34px; padding: 0 12px; white-space: nowrap; }
    .status-trigger span { padding: 0; border: 0; background: none; color: var(--gold); margin-left: 5px; }
    .status-popover { position: fixed; inset: 74px 18px auto auto; margin: 0; width: min(320px, calc(100vw - 24px)); max-height: calc(100dvh - 90px); overflow: auto; height: auto; }
    .status-popover:popover-open { display: block; animation: panel-in .2s ease both; }
    .status-popover::backdrop { background: transparent; }
    @media (min-width: 861px) { .gem { grid-template-columns: 48px minmax(0, 1fr); } .gem img { width: 48px; height: 48px; } .gem .tw, .gem .db-links { grid-column: 2; } }

    .status-popover { padding: 18px; border-color: #8e7445; background: radial-gradient(ellipse at 0 0, rgba(132,103,49,.12), transparent 70%), #11171b; box-shadow: 0 18px 60px #000a, inset 0 0 0 3px #0b1014; }
    .status-popover:hover { transform: none; box-shadow: 0 18px 60px #000a, inset 0 0 0 3px #0b1014; }
    .status-heading { display: flex; justify-content: space-between; align-items: center; gap: 12px; }
    .status-eyebrow { font-family: Georgia, serif; font-size: 9px; letter-spacing: .17em; color: #a78a53; margin-bottom: 5px; }
    .status-heading h2 { margin: 0; font-size: 19px; color: #eddbaf; }
    .status-close { display: grid; place-items: center; width: 28px; height: 28px; padding: 0; border: 1px solid #74613d77; border-radius: 3px; background: #ffffff04; color: #b6aa8d; font: 22px/1 Georgia, serif; cursor: pointer; transition: background .18s, color .18s; }
    .status-close:hover { background: #b6914922; color: #ffe0a0; }
    .status-close:focus-visible { outline: 2px solid var(--gold); outline-offset: 3px; }
    .status-summary { display: flex; align-items: center; gap: 12px; padding: 16px 0; margin-top: 8px; border-bottom: 1px solid #a88b4e33; }
    .status-popover .status-seal { display: grid; place-items: center; flex: 0 0 36px; height: 36px; margin: 0; padding: 0; border: 1px solid #7f9d9166; border-radius: 3px; color: #a7c6b7; background: radial-gradient(circle, #34534988, #101d1b); font-size: 18px; }
    .status-summary strong { color: #e2dac5; font-size: 14px; font-weight: 600; }
    .status-summary p { margin: 3px 0 0; color: #8d9a9f; font-size: 11px; line-height: 1.5; }
    .status-details { margin: 8px 0; }
    .status-details > div { display: flex; justify-content: space-between; align-items: baseline; padding: 9px 0; gap: 14px; }
    .status-details dt { color: #8e9ca3; font-size: 12px; }
    .status-details dd { margin: 0; color: #d6c399; font-size: 13px; font-variant-numeric: tabular-nums; }
    .status-details small { color: #8e9ca3; font-size: 11px; margin-left: 3px; }
    .status-footnote { border-top: 1px solid #a88b4e22; padding-top: 11px; color: #75838a; font-size: 11px; }
    .db-links { display: flex; gap: 6px; flex-wrap: wrap; margin-top: 7px; }
    .db-link { display: inline-flex; align-items: center; gap: 5px; padding: 5px 8px; border: 1px solid rgba(196,158,84,.35); border-radius: 3px; color: #d8bd7d; background: rgba(196,158,84,.07); font-size: 11px; text-decoration: none; transition: background .18s ease, border-color .18s ease, transform .18s ease; }
    .db-link:hover { border-color: #e0bc70; background: rgba(196,158,84,.18); transform: translateY(-1px); }
    .go, .clear, .status-trigger, .db-link { font-family: "Noto Sans SC", "PingFang SC", sans-serif; }
    .search-row { display: block; }
    .input-shell.is-loading::after { content: ""; position: absolute; right: 12px; top: 14px; width: 14px; height: 14px; border: 2px solid #d4b36c44; border-top-color: var(--gold); border-radius: 50%; animation: spin .7s linear infinite; }
    .input-shell.is-loading input { padding-right: 36px; }
  </style>
</head>
<body>
  <header>
    <div class="wrap">
      <div class="brand">
        <div class="mark">P2</div>
        <div>
          <strong>POE2资料工具</strong>
          <small>游戏资料查询与辅助工具</small>
        </div>
      </div>
      <button class="clear status-trigger" type="button" popovertarget="toolStatus">工具状态 <span aria-hidden="true">◇</span></button>
      <aside id="toolStatus" class="card side-card status-popover" popover="auto" aria-label="工具状态">
        <div class="status-heading">
          <div><div class="status-eyebrow">TOOLKIT / INDEX</div><h2>工具状态</h2></div>
          <button class="status-close" type="button" popovertarget="toolStatus" popovertargetaction="hide" aria-label="关闭工具状态">×</button>
        </div>
        <div class="status-summary"><span class="status-seal" aria-hidden="true">◆</span><div><strong>宝石简繁对照</strong><p>名称索引 · 简体 / 繁体 / English</p></div></div>
        <dl class="status-details">
          <div><dt>可用工具</dt><dd>01 <small>个</small></dd></div>
          <div><dt>宝石资料</dt><dd>本地索引</dd></div>
          <div><dt>查询方式</dt><dd>多语言匹配</dd></div>
        </dl>
        <div class="status-footnote">名称与图标来源于 poe2db</div>
      </aside>
    </div>
  </header>
  <main class="wrap">
    <div class="board" id="board">
      <div class="board-grid">
      <section class="card feature" data-width="760">
        <div class="card-kicker">核心工具</div>
        <h2>宝石简繁对照</h2>
        <div class="help">
          <p>支持多语言名称查询。</p>
          <button id="ask" class="ask" type="button" aria-label="查看来源和范围">?</button>
        </div>
        <div class="language-row" aria-label="支持的名称类型">
          <span class="language-tag">简体中文</span>
          <span class="language-tag">繁體中文</span>
          <span class="language-tag">English</span>
        </div>
        <div class="feature-body">
          <div>
            <label for="q">输入名称</label>
            <div class="search-row">
              <div class="input-shell">
                <input id="q" type="text" autocomplete="off" spellcheck="false" placeholder="例如：开掘、屍術矢、Unearth">
              </div>

            </div>
            <div id="cands" class="cands">
              <h2>候选词</h2>
              <div id="candList"></div>
            </div>
            <p id="error" class="error"></p>
            <p id="empty" class="empty">当前数据库没有这条名称。</p>
          </div>
          <div id="result" class="result" aria-live="polite"></div>
        </div>
      </section>

      </div>
    </div>
  </main>

  <dialog id="info">
    <h2>来源和范围</h2>
    <p>这里按同一颗宝石匹配数据库中的多语言名称与图标，不会进行字形直译。</p>
    <ul>
      <li>当前收录技能宝石 538 颗、辅助宝石 612 颗、血脉辅助 90 颗。</li>
      <li>名称和图片来自 poe2db，查询时间 2026-12-28 11:24。</li>
      <li>国服简体读 /cn/ 页，国际服繁体读 /tw/ 页，用英文路径配对。</li>
      <li>黑暗斗篷的繁中页仍显示 Cloak of Darkness。</li>
      <li>同名宝石会全部列出，例如「钙质碎片」。</li>
      <li>输入简体名、繁体名或英文名，均可得到对应结果。</li>
    </ul>
    <button id="closeInfo" class="clear" type="button">关闭</button>
  </dialog>
  <script>
    const input = document.getElementById("q");
    const cands = document.getElementById("cands");
    const candList = document.getElementById("candList");
    const error = document.getElementById("error");
    const empty = document.getElementById("empty");
    const result = document.getElementById("result");
    const info = document.getElementById("info");
    const board = document.getElementById("board");
    let items = [];
    let active = -1;
    let timer = 0;
    let queryController;


    function escapeHtml(text) {
      return String(text)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }

    function layoutMasonry() {
      board.style.position = "relative";
      board.style.height = "";
      board.querySelectorAll(".card").forEach((card) => {
        card.style.position = "relative";
        card.style.width = "100%";
        card.style.left = "";
        card.style.top = "";
      });
    }

    function hideCands() {
      cands.classList.remove("is-on");
      candList.innerHTML = "";
      items = [];
      active = -1;
      layoutMasonry();
    }

    function renderCands(list) {
      items = list;
      active = list.length ? 0 : -1;
      if (!list.length) {
        hideCands();
        return;
      }
      cands.classList.add("is-on");
      candList.innerHTML = list.map((item, index) => {
        return '<button class="cand' + (index === 0 ? " is-on" : "") + '" type="button" data-index="' + index + '"><img src="' + escapeHtml(item.icon) + '" alt=""><span><strong>' + escapeHtml(item.cn) + " / " + escapeHtml(item.tw) + "</strong><small>" + escapeHtml(item.kindLabel) + " · " + escapeHtml(item.us) + "</small></span></button>";
      }).join("");
      layoutMasonry();
    }

    async function loadCands() {
      const q = input.value.trim();
      if (!q) {
        hideCands();
        return;
      }
      const res = await fetch("/api/suggest?q=" + encodeURIComponent(q));
      const data = await res.json();
      if (input.value.trim() === q && document.activeElement === input) renderCands(data.items || []);
    }

    function choose(index) {
      const item = items[index];
      if (!item) return;
      input.value = item.cn;
      hideCands();
      queryGem();
    }

    input.addEventListener("input", () => {
      clearTimeout(timer);
      timer = setTimeout(loadCands, 80);
    });

    input.addEventListener("keydown", (event) => {
      if (event.isComposing) return;
      if (cands.classList.contains("is-on")) {
        if (event.key === "ArrowDown") {
          event.preventDefault();
          active = (active + 1) % items.length;
        } else if (event.key === "ArrowUp") {
          event.preventDefault();
          active = (active - 1 + items.length) % items.length;
        } else if (event.key === "Enter") {
          event.preventDefault();
          if (active >= 0) choose(active);
          return;
        } else if (event.key === "Escape") {
          hideCands();
          return;
        } else {
          return;
        }
        [...candList.querySelectorAll(".cand")].forEach((btn, index) => {
          btn.classList.toggle("is-on", index === active);
        });
        return;
      }
      if (event.key === "Enter") {
        event.preventDefault();
        queryGem();
      }
    });

    candList.addEventListener("mousedown", (event) => {
      const btn = event.target.closest(".cand");
      if (!btn) return;
      event.preventDefault();
      choose(Number(btn.dataset.index));
    });

    document.getElementById("ask").addEventListener("click", () => info.showModal());
    document.getElementById("closeInfo").addEventListener("click", () => info.close());

    document.addEventListener("click", (event) => {
      const button = event.target.closest(".go, .clear, .ask");
      if (!button || button.disabled) return;
      const rect = button.getBoundingClientRect();
      const ripple = document.createElement("span");
      ripple.className = "ripple";
      ripple.style.left = (event.clientX - rect.left) + "px";
      ripple.style.top = (event.clientY - rect.top) + "px";
      button.appendChild(ripple);
      ripple.addEventListener("animationend", () => ripple.remove(), { once: true });
    });

    async function queryGem() {
      clearTimeout(timer);
      queryController?.abort();
      const controller = new AbortController();
      queryController = controller;
      hideCands();
      error.classList.remove("is-on");
      empty.classList.remove("is-on");
      const text = input.value.trim();
      if (!text) {
        error.textContent = "请先输入名称。";
        error.classList.add("is-on");
        result.classList.remove("is-on");
        result.innerHTML = "";
        layoutMasonry();
        return;
      }
      input.parentElement.classList.add("is-loading");
      result.setAttribute("aria-busy", "true");
      try {
        const res = await fetch("/api/convert", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ text }),
          signal: controller.signal,
        });
        if (!res.ok) throw new Error("request failed");
        const data = await res.json();
        if (!data.found) {
          result.classList.remove("is-on");
          result.innerHTML = "";
          empty.classList.add("is-on");
          layoutMasonry();
          return;
        }
        result.classList.add("is-on");
        result.innerHTML = data.matches.map((gem) => {
          const slug = encodeURIComponent(gem.slug);
          return '<article class="gem"><img src="' + escapeHtml(gem.icon) + '" alt="' + escapeHtml(gem.cn) + '"><div><small>' + escapeHtml(gem.kindLabel) + " · " + escapeHtml(gem.us) + '</small><b>简体</b><strong>' + escapeHtml(gem.cn) + '</strong></div><div class="tw"><b>繁体</b><strong>' + escapeHtml(gem.tw) + '</strong><div class="db-links"><a class="db-link" href="https://poe2db.tw/cn/' + slug + '" target="_blank" rel="noopener">国服 DB ↗</a><a class="db-link" href="https://poe2db.tw/tw/' + slug + '" target="_blank" rel="noopener">国际服繁中 DB ↗</a></div></div></article>';
        }).join("");
        layoutMasonry();
      } catch (requestError) {
        if (requestError.name === "AbortError") return;
        error.textContent = "查询失败，请稍后重试。";
        error.classList.add("is-on");
        result.classList.remove("is-on");
        result.innerHTML = "";
        layoutMasonry();
      } finally {
        if (queryController === controller) {
          input.parentElement.classList.remove("is-loading");
          result.setAttribute("aria-busy", "false");
        }
      }
    }

    window.addEventListener("resize", layoutMasonry);
    layoutMasonry();
  </script>
</body>
</html>`;
}
