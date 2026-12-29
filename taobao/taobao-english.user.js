// ==UserScript==
// @name         Taobao in English
// @version      1.1
// @description  English search bar and dollar prices on Taobao, Tmall, 1688 and Goofish
// @match        https://*.taobao.com/*
// @match        https://*.tmall.com/*
// @match        https://*.1688.com/*
// @match        https://*.goofish.com/*
// @exclude-match https://passport.taobao.com/*
// @exclude-match https://login.taobao.com/*
// @run-at       document-idle
// @noframes
// @grant        none
// ==/UserScript==
(() => {
const KEY = 'tb-en', read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
const chrome = { storage: { local: {
  get: async () => read(),
  set: async o => { try { localStorage.setItem(KEY, JSON.stringify({ ...read(), ...o })); } catch {} },
} } };
// English search words -> Chinese (word, order), and common site labels -> English.
var TB_WORDS = {"baggy": ["宽松", 0], "loose": ["宽松", 0], "wide leg": ["宽松", 0], "oversized": ["超大版型", 0], "slim": ["修身", 0], "cropped": ["短款", 0], "vintage": ["复古", 0], "retro": ["复古", 0], "y2k": ["Y2K", 0], "streetwear": ["街头", 0], "korean": ["韩版", 0], "japanese": ["日系", 0], "mens": ["男", 0], "men": ["男", 0], "men's": ["男", 0], "womens": ["女", 0], "women": ["女", 0], "women's": ["女", 0], "kids": ["儿童", 0], "summer": ["夏季", 0], "winter": ["冬季", 0], "waterproof": ["防水", 0], "wireless": ["无线", 0], "bluetooth": ["蓝牙", 0], "mechanical": ["机械", 0], "gaming": ["游戏", 0], "portable": ["便携", 0], "mini": ["迷你", 0], "foldable": ["折叠", 0], "cute": ["可爱", 0], "minimalist": ["简约", 0], "heavyweight": ["重磅", 0], "distressed": ["破洞", 0], "ripped": ["破洞", 0], "washed": ["水洗", 0], "embroidered": ["刺绣", 0], "graphic": ["印花", 0], "plain": ["纯色", 0], "blank": ["纯色", 0], "striped": ["条纹", 0], "plaid": ["格子", 0], "flannel": ["格子", 0], "zip up": ["拉链", 0], "zip": ["拉链", 0], "long sleeve": ["长袖", 0], "short sleeve": ["短袖", 0], "thick": ["加厚", 0], "noise cancelling": ["降噪", 0], "fast charging": ["快充", 0], "magnetic": ["磁吸", 0], "transparent": ["透明", 0], "clear": ["透明", 0], "handmade": ["手工", 0], "high waisted": ["高腰", 0], "chunky": ["厚底", 0], "used": ["二手", 0], "second hand": ["二手", 0], "rgb": ["RGB", 0], "smart": ["智能", 0], "black": ["黑色", 1], "white": ["白色", 1], "red": ["红色", 1], "blue": ["蓝色", 1], "navy": ["藏青色", 1], "green": ["绿色", 1], "olive": ["军绿色", 1], "yellow": ["黄色", 1], "pink": ["粉色", 1], "purple": ["紫色", 1], "gray": ["灰色", 1], "grey": ["灰色", 1], "brown": ["棕色", 1], "beige": ["米色", 1], "cream": ["奶油色", 1], "orange": ["橙色", 1], "silver": ["银色", 1], "gold": ["金色", 1], "cotton": ["纯棉", 2], "leather": ["真皮", 2], "faux leather": ["PU皮", 2], "denim": ["牛仔", 2], "wool": ["羊毛", 2], "linen": ["亚麻", 2], "silk": ["真丝", 2], "fleece": ["抓绒", 2], "corduroy": ["灯芯绒", 2], "suede": ["麂皮", 2], "nylon": ["尼龙", 2], "stainless steel": ["不锈钢", 2], "sterling silver": ["925银", 2], "titanium": ["钛", 2], "wood": ["实木", 2], "wooden": ["实木", 2], "aluminum": ["铝合金", 2], "ceramic": ["陶瓷", 2], "glass": ["玻璃", 2], "plush": ["毛绒", 2], "hoodie": ["连帽卫衣", 3], "hoodies": ["连帽卫衣", 3], "sweatshirt": ["圆领卫衣", 3], "crewneck": ["圆领卫衣", 3], "t shirt": ["T恤", 3], "t-shirt": ["T恤", 3], "tee": ["T恤", 3], "shirt": ["T恤", 3], "tees": ["T恤", 3], "button up": ["衬衫", 3], "dress shirt": ["衬衫", 3], "polo": ["Polo衫", 3], "tank top": ["背心", 3], "sweater": ["毛衣", 3], "cardigan": ["开衫", 3], "jeans": ["牛仔裤", 3], "pants": ["裤子", 3], "trousers": ["裤子", 3], "sweatpants": ["卫裤", 3], "joggers": ["卫裤", 3], "cargo pants": ["工装裤", 3], "cargos": ["工装裤", 3], "shorts": ["短裤", 3], "jorts": ["牛仔短裤", 3], "skirt": ["半身裙", 3], "dress": ["连衣裙", 3], "jacket": ["夹克", 3], "coat": ["大衣", 3], "puffer": ["羽绒服", 3], "puffer jacket": ["羽绒服", 3], "varsity jacket": ["棒球服", 3], "windbreaker": ["冲锋衣", 3], "leather jacket": ["皮衣", 3], "denim jacket": ["牛仔外套", 3], "vest": ["马甲", 3], "suit": ["西装", 3], "tracksuit": ["运动套装", 3], "socks": ["袜子", 3], "pajamas": ["睡衣", 3], "sneakers": ["运动鞋", 3], "shoes": ["运动鞋", 3], "boots": ["靴子", 3], "loafers": ["乐福鞋", 3], "slides": ["拖鞋", 3], "slippers": ["拖鞋", 3], "sandals": ["凉鞋", 3], "clogs": ["洞洞鞋", 3], "backpack": ["双肩包", 3], "tote": ["托特包", 3], "tote bag": ["托特包", 3], "crossbody bag": ["斜挎包", 3], "crossbody": ["斜挎包", 3], "bag": ["包", 3], "wallet": ["钱包", 3], "belt": ["皮带", 3], "hat": ["棒球帽", 3], "cap": ["棒球帽", 3], "beanie": ["毛线帽", 3], "scarf": ["围巾", 3], "gloves": ["手套", 3], "sunglasses": ["墨镜", 3], "watch": ["手表", 3], "necklace": ["项链", 3], "chain": ["项链", 3], "ring": ["戒指", 3], "bracelet": ["手链", 3], "earrings": ["耳环", 3], "headphones": ["头戴式耳机", 3], "earbuds": ["蓝牙耳机", 3], "speaker": ["音箱", 3], "keyboard": ["键盘", 3], "keycaps": ["键帽", 3], "mouse": ["鼠标", 3], "mouse pad": ["鼠标垫", 3], "desk mat": ["鼠标垫", 3], "controller": ["手柄", 3], "handheld console": ["掌机", 3], "retro handheld": ["掌机", 3], "phone case": ["手机壳", 3], "charger": ["充电器", 3], "power bank": ["充电宝", 3], "cable": ["数据线", 3], "usb hub": ["扩展坞", 3], "monitor": ["显示器", 3], "monitor arm": ["显示器支架", 3], "tablet": ["平板电脑", 3], "webcam": ["摄像头", 3], "microphone": ["麦克风", 3], "camera": ["相机", 3], "projector": ["投影仪", 3], "led strip": ["灯带", 3], "led lights": ["灯带", 3], "lamp": ["台灯", 3], "desk lamp": ["台灯", 3], "night light": ["小夜灯", 3], "desk": ["书桌", 3], "chair": ["椅子", 3], "gaming chair": ["电竞椅", 3], "shelf": ["置物架", 3], "storage box": ["收纳盒", 3], "organizer": ["收纳盒", 3], "rug": ["地毯", 3], "curtains": ["窗帘", 3], "blanket": ["毛毯", 3], "pillow": ["抱枕", 3], "bedding": ["四件套", 3], "poster": ["海报", 3], "mirror": ["镜子", 3], "mug": ["马克杯", 3], "water bottle": ["水杯", 3], "lunch box": ["饭盒", 3], "umbrella": ["雨伞", 3], "plushie": ["毛绒玩具", 3], "stuffed animal": ["毛绒玩具", 3], "figure": ["手办", 3], "figurine": ["手办", 3], "blind box": ["盲盒", 3], "puzzle": ["拼图", 3], "model kit": ["拼装模型", 3], "building blocks": ["积木", 3], "notebook": ["记事本", 3], "pens": ["中性笔", 3], "pen": ["中性笔", 3], "stickers": ["贴纸", 3], "pencil case": ["笔袋", 3], "fishing rod": ["鱼竿", 3], "tent": ["帐篷", 3], "yoga mat": ["瑜伽垫", 3], "dumbbells": ["哑铃", 3], "basketball": ["篮球", 3], "bike": ["自行车", 3], "skateboard": ["滑板", 3], "press on nails": ["穿戴甲", 3], "makeup brushes": ["化妆刷", 3], "wig": ["假发", 3], "cat toy": ["猫玩具", 3], "dog bed": ["狗窝", 3], "guitar": ["吉他", 3]};
var TB_LABELS = {"加入购物车": "Add to cart", "购物车": "Cart", "立即购买": "Buy now", "领券购买": "Buy with coupon", "包邮": "Free China shipping", "综合": "Best match", "销量": "Most sold", "价格": "Price", "收藏": "Save", "客服": "Message seller", "评价": "Reviews", "预售": "Presale", "定金": "Deposit", "现货": "In stock", "尺码": "Size", "颜色分类": "Color", "颜色": "Color", "数量": "Quantity", "登录": "Log in", "亲，请登录": "Log in", "免费注册": "Sign up", "店铺": "Shop", "进店": "Visit shop", "券后": "After coupon", "搜索": "Search", "天猫": "Tmall", "淘宝": "Taobao", "我的淘宝": "My Taobao", "已售": "Sold", "发货地": "Ships from", "商品详情": "Details", "用户评价": "Reviews", "参数信息": "Specs", "7天无理由退货": "7-day returns", "退货宝": "Return shipping covered", "筛选": "Filter", "区间": "Price range", "下一页": "Next", "上一页": "Previous"};
(() => {
  if (window.top !== window || document.getElementById('tb-en')) return;
  if (/^(passport|login|reg|member1?|havanalogin|ipassport)\./.test(location.hostname)) return; // stay off sign-in pages
  const RATE = 6.69; // yuan per US dollar, Dec 27 2026. Change this when it drifts.
  const HAN = /\p{Script=Han}/u;
  const SKIP = 'script,style,noscript,textarea,input,code,[contenteditable=true],#tb-en';
  const cache = new Map(), done = new WeakMap(), queue = new Set();
  let on = false, zhEn = null, running = false;

  // ---- bar ----
  const host = document.createElement('div');
  host.id = 'tb-en';
  host.translate = false;
  const root = host.attachShadow({ mode: 'open' });
  root.innerHTML = `<style>
    :host{all:initial;position:fixed;left:0;right:0;bottom:0;z-index:2147483647}
    form{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:10px 14px;background:#25140c;color:#fff;font:15px Arial,sans-serif}
    input,select,button{font:inherit;height:40px;border:0;border-radius:6px;padding:0 12px;box-sizing:border-box;background:#fff;color:#25140c}
    #q{flex:1 1 220px;min-width:0}#max{width:110px}
    button{background:#ff5a00;font-weight:700;cursor:pointer}#t{background:#fff}
    form.min>:not(#h){display:none}form.min{background:none;padding:6px;justify-content:flex-end}#h{background:#ff5a00}
    input,select{font-size:16px}form{padding-bottom:calc(10px + env(safe-area-inset-bottom))}[hidden]{display:none}
    :focus-visible{outline:3px solid #7db5ff;outline-offset:1px}#m{flex-basis:100%}#m:empty{display:none}
  </style><form translate="no">
    <input id="q" placeholder="Search in English" aria-label="Search in English">
    <input id="max" type="number" min="0" placeholder="Max $" aria-label="Max price in dollars">
    <select id="s" aria-label="Sort by"><option value="">Best match</option><option value="sale-desc">Most sold</option><option value="price-asc">Lowest price</option></select>
    <button>Search</button><button type="button" id="t">Show in English</button><button type="button" id="h">Hide</button>
    <span id="m" role="status"></span></form>`;
  document.documentElement.append(host);
  const $ = i => root.getElementById(i), say = t => { $('m').textContent = t; };
  for (const e of ['keydown', 'keyup', 'keypress']) host.addEventListener(e, x => x.stopPropagation());

  $('h').onclick = () => { const f = root.querySelector('form'); $('h').textContent = f.classList.toggle('min') ? 'Search' : 'Hide'; };
  // ---- translator ----
  const supported = 'Translator' in self;
  const make = (a, b) => Translator.create({
    sourceLanguage: a, targetLanguage: b,
    monitor: m => m.addEventListener('downloadprogress', e => say(`Getting the translator, one time only: ${Math.round(e.loaded * 100)}%`)),
  });

  async function english(text) {
    const t = text.trim();
    if (Object.hasOwn(TB_LABELS, t)) return TB_LABELS[t];
    const sold = t.match(/^([\d.]+)(万?)(\+?)\s*人(付款|收货|看过)$/);
    if (sold) return `${(sold[1] * (sold[2] ? 1e4 : 1)).toLocaleString('en-US')}${sold[3]} ${{ 付款: 'bought', 收货: 'received', 看过: 'viewed' }[sold[4]]}`;
    if (!cache.has(t)) cache.set(t, await zhEn.translate(t));
    return cache.get(t);
  }

  // ---- page ----
  function collect(node) {
    if (node.nodeType === 3) return add(node);
    if (node.nodeType !== 1 || node.closest(SKIP)) return;
    const w = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) add(w.currentNode);
  }
  function add(n) {
    if (done.get(n)?.en === n.nodeValue || !HAN.test(n.nodeValue) || !n.parentElement || n.parentElement.closest(SKIP)) return;
    queue.add(n);
  }
  const place = n => { // what's on screen goes first
    const r = n.parentElement?.getBoundingClientRect();
    return !r || !r.width ? 1e9 : r.bottom < 0 ? 1e6 - r.bottom : r.top;
  };
  async function run() {
    if (running) return;
    running = true;
    let fails = 0;
    while (on && queue.size && fails < 5) {
      const batch = [...queue].map(n => [place(n), n]).sort((a, b) => a[0] - b[0]).slice(0, 40);
      for (const [, n] of batch) {
        if (!on) break;
        queue.delete(n);
        const zh = n.nodeValue;
        if (!n.isConnected || !HAN.test(zh)) continue;
        try {
          const en = zh.match(/^\s*/)[0] + await english(zh) + zh.match(/\s*$/)[0];
          fails = 0;
          if (on && n.nodeValue === zh) { done.set(n, { zh, en }); n.nodeValue = en; }
        } catch { if (++fails >= 5) { say('Translation stopped. Reload the page to try again.'); break; } }
      }
    }
    running = false;
  }
  // Dollar prices go in as CSS so the site's own elements aren't changed.
  const css = document.createElement('style');
  css.textContent = '[data-tb-usd]::after{content:" (" attr(data-tb-usd) ")";font-size:13px;font-weight:400;color:#666;white-space:nowrap}';
  document.documentElement.append(css);
  function prices() {
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) {
      if (!/[¥￥]/.test(w.currentNode.nodeValue)) continue;
      let e = w.currentNode.parentElement, hit = null;
      if (!e || e.closest(SKIP)) continue;
      for (let i = 0; e && i < 4; i++, e = e.parentElement) {
        const m = e.textContent.replace(/\s/g, '').match(/^[¥￥](\d[\d,]*(?:\.\d+)?)$/);
        if (m) hit = [e, m[1]]; else if (hit) break;
      }
      if (!hit) continue;
      const usd = '$' + (hit[1].replace(/,/g, '') / RATE).toFixed(2);
      if (hit[0].dataset.tbUsd !== usd) hit[0].dataset.tbUsd = usd;
    }
  }
  let timer = 0;
  const watch = new MutationObserver(list => {
    for (const m of list) m.type === 'characterData' ? add(m.target) : m.addedNodes.forEach(collect);
    clearTimeout(timer); timer = setTimeout(prices, 300);
    run();
  });

  async function start() {
    if (!supported) return say("This needs Chrome 138 or newer on a computer. Update Chrome, then reload.");
    $('t').disabled = true;
    try { zhEn ??= await make('zh', 'en'); }
    catch { $('t').disabled = false; return say('Chrome needs a click to start translating here. Tap "Show in English".'); }
    say(''); on = true; $('t').disabled = false; $('t').textContent = 'Show Chinese';
    chrome.storage.local.set({ on: true });
    watch.observe(document.body, { childList: true, subtree: true, characterData: true });
    collect(document.body); prices(); run();
  }
  function stop() {
    on = false; queue.clear(); watch.disconnect(); clearTimeout(timer);
    $('t').textContent = 'Show in English'; chrome.storage.local.set({ on: false });
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) { const d = done.get(w.currentNode); if (d && d.en === w.currentNode.nodeValue) w.currentNode.nodeValue = d.zh; }
    document.querySelectorAll('[data-tb-usd]').forEach(e => delete e.dataset.tbUsd);
  }
  $('t').onclick = () => on ? stop() : start();

  // ---- search ----
  // Known shopping words first, since sellers use set terms. Chrome translates the rest.
  async function chinese(q) {
    const w = q.toLowerCase().split(/\s+/).filter(Boolean), out = [];
    let known = true;
    for (let i = 0; i < w.length;) {
      let hit = null, n = 3;
      for (; n; n--) {
        const k = w.slice(i, i + n).join(' ');
        if (i + n <= w.length && (hit = [k, k.replace(/s$/, '')].find(x => Object.hasOwn(TB_WORDS, x)))) break;
      }
      if (hit) { out.push(TB_WORDS[hit]); i += n; } else { if (!/\d/.test(w[i])) known = false; out.push([w[i++], -1]); }
    }
    if (known || HAN.test(q) || !supported) return HAN.test(q) ? q : out.sort((a, b) => a[1] - b[1]).map(x => x[0]).join(' ');
    const t = await make('en', 'zh');
    return t.translate(q);
  }
  root.querySelector('form').onsubmit = async e => {
    e.preventDefault();
    const q = $('q').value.trim(), max = +$('max').value;
    if (!q) return $('q').focus();
    say('Searching...');
    let zh;
    try { zh = await chinese(q); } catch { return say("Couldn't translate that search. Try simpler words."); }
    const p = new URLSearchParams({ q: zh });
    if ($('s').value) p.set('sort', $('s').value);
    if (max > 0) p.set('filter', `reserve_price[,${Math.round(max * RATE)}]`);
    await chrome.storage.local.set({ q, max: $('max').value, sort: $('s').value });
    location.href = 'https://s.taobao.com/search?' + p;
  };

  chrome.storage.local.get(['on', 'q', 'max', 'sort']).then(s => {
    $('q').value = s.q || ''; $('max').value = s.max || ''; $('s').value = s.sort || '';
    if (supported) { if (s.on) start(); return; }
    $('t').hidden = true; // the browser's own translate button does the page text
    prices();
    new MutationObserver(() => { clearTimeout(timer); timer = setTimeout(prices, 300); }).observe(document.body, { childList: true, subtree: true, characterData: true });
  });
})();
})();
