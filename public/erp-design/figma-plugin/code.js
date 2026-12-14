/* ONE ERP Design Builder — Figma plugin
 * 실행하면 3개 페이지를 만든다.
 *   01 Design System : 색상 변수 / 글자 스타일 / 간격·모서리 변수 견본
 *   02 Components    : Button, Badge, Input Field, Nav Item, Tab, KPI Card (variants)
 *   03 Screens       : 대시보드 / 구매요청 조회 / 구매요청 등록 (오토 레이아웃 + 인스턴스)
 */

/* ───────────────────────── Tokens ───────────────────────── */
const HEX = {
  'Brand/Navy': '#0f2540', 'Brand/Navy 2': '#173558', 'Brand/Blue': '#2563eb',
  'Brand/Blue 50': '#eff4ff', 'Brand/Blue 100': '#dbe7ff',
  'Surface/BG': '#f3f5f9', 'Surface/Card': '#ffffff', 'Surface/Subtle': '#f6f8fb',
  'Surface/Tabbar': '#e6ebf3', 'Surface/Tab': '#d8e0ec',
  'Line/Default': '#e3e8f0', 'Line/Strong': '#cfd7e3',
  'Text/Primary': '#1b2433', 'Text/Muted': '#667085', 'Text/Faint': '#98a2b3',
  'Text/On Dark': '#ffffff', 'Text/Sidebar': '#cdd9ec',
  'Status/OK': '#0e9f6e', 'Status/OK BG': '#e6f6ef',
  'Status/Warn': '#d97706', 'Status/Warn BG': '#fff4e0',
  'Status/Bad': '#dc2626', 'Status/Bad BG': '#fdeaea',
  'Status/Info': '#2563eb', 'Status/Info BG': '#e8f0ff', 'Status/Gray BG': '#eef1f5',
  'Chart/Cyan': '#22d3ee', 'Chart/Amber': '#f59e0b', 'Chart/Violet': '#a78bfa',
};
const SPACING = { 'space/4': 4, 'space/8': 8, 'space/12': 12, 'space/16': 16, 'space/24': 24, 'radius/sm': 6, 'radius/md': 8, 'radius/pill': 999 };

const TS = {
  'Heading/H1':       { size: 20, w: 'Bold' },
  'Heading/H2':       { size: 14, w: 'Bold' },
  'Body/Regular':     { size: 13, w: 'Regular' },
  'Body/Medium':      { size: 13, w: 'Medium' },
  'Body/Bold':        { size: 13, w: 'Bold' },
  'Caption/Regular':  { size: 12, w: 'Regular' },
  'Caption/Medium':   { size: 12, w: 'Medium' },
  'Caption/Small':    { size: 11, w: 'Regular' },
  'Number/KPI':       { size: 26, w: 'Bold', num: true },
  'Number/Strong':    { size: 13, w: 'Bold', num: true },
  'Number/Large':     { size: 17, w: 'Bold', num: true },
  'Number/Body':      { size: 13, w: 'Medium', num: true },
};

let FAM = 'Noto Sans KR';
let FAM_NUM = 'Inter';
const VAR = {};
const STY = {};
const PAGES = {};
const COMP = {};

/* ───────────────────────── Helpers ───────────────────────── */
function rgb(hex) {
  const n = parseInt(hex.slice(1), 16);
  return { r: ((n >> 16) & 255) / 255, g: ((n >> 8) & 255) / 255, b: (n & 255) / 255 };
}
function paint(key) {
  const p = { type: 'SOLID', color: rgb(HEX[key]) };
  return VAR[key] ? figma.variables.setBoundVariableForPaint(p, 'color', VAR[key]) : p;
}
function fillOf(node, key) { node.fills = key ? [paint(key)] : []; }
function strokeOf(node, key, weight) {
  node.strokes = [paint(key)];
  node.strokeWeight = weight || 1;
  try { node.strokeAlign = node.type === 'VECTOR' ? 'CENTER' : 'INSIDE'; } catch (e) { /* 일부 노드는 미지원 */ }
}

async function loadFonts() {
  try {
    for (const s of ['Regular', 'Medium', 'Bold']) await figma.loadFontAsync({ family: 'Noto Sans KR', style: s });
    FAM = 'Noto Sans KR';
  } catch (e) {
    FAM = 'Inter';
    for (const s of ['Regular', 'Medium', 'Bold']) await figma.loadFontAsync({ family: 'Inter', style: s });
  }
  for (const s of ['Regular', 'Medium', 'Bold']) await figma.loadFontAsync({ family: 'Inter', style: s });
}

async function applyStyle(node, id) {
  try { await node.setTextStyleIdAsync(id); } catch (e) { node.textStyleId = id; }
}

async function txt(str, style, colorKey, o) {
  o = o || {};
  const d = TS[style];
  const t = figma.createText();
  t.fontName = { family: d.num ? FAM_NUM : FAM, style: d.w };
  t.fontSize = d.size;
  t.characters = String(str);
  if (STY[style]) await applyStyle(t, STY[style].id);
  fillOf(t, colorKey || 'Text/Primary');
  if (o.name) t.name = o.name;
  return t;
}

/* 오토 레이아웃 프레임 */
function box(name, o) {
  o = o || {};
  const f = figma.createFrame();
  f.name = name;
  f.layoutMode = o.dir || 'VERTICAL';
  f.itemSpacing = o.gap || 0;
  const px = o.px !== undefined ? o.px : (o.p || 0);
  const py = o.py !== undefined ? o.py : (o.p || 0);
  f.paddingLeft = o.pl !== undefined ? o.pl : px;
  f.paddingRight = px;
  f.paddingTop = py;
  f.paddingBottom = py;
  f.counterAxisAlignItems = o.align || 'MIN';
  f.primaryAxisAlignItems = o.justify || 'MIN';
  f.clipsContent = !!o.clip;
  fillOf(f, o.fill || null);
  if (o.stroke) strokeOf(f, o.stroke, 1);
  if (o.r !== undefined) f.cornerRadius = o.r;
  f.layoutSizingHorizontal = 'HUG';
  f.layoutSizingVertical = 'HUG';
  if (o.w) { f.layoutSizingHorizontal = 'FIXED'; f.resize(o.w, f.height); }
  if (o.h) { f.layoutSizingVertical = 'FIXED'; f.resize(f.width, o.h); }
  return f;
}
/* 자유 배치 프레임(차트 등) */
function free(name, w, h, fill) {
  const f = figma.createFrame();
  f.name = name;
  f.layoutMode = 'NONE';
  f.resize(w, h);
  fillOf(f, fill || null);
  f.clipsContent = false;
  return f;
}
function add(parent, child, o) {
  o = o || {};
  parent.appendChild(child);
  if (o.fx) child.layoutSizingHorizontal = 'FILL';
  if (o.fy) child.layoutSizingVertical = 'FILL';
  return child;
}
function rect(name, w, h, fillKey, r) {
  const n = figma.createRectangle();
  n.name = name; n.resize(w, h); fillOf(n, fillKey);
  if (r) n.cornerRadius = r;
  return n;
}
function setText(inst, layer, value) {
  const t = inst.findOne(n => n.type === 'TEXT' && n.name === layer);
  if (t) t.characters = String(value);
  return t;
}
function variant(set, name) {
  const c = set.children.find(x => x.name === name);
  if (!c) throw new Error('variant not found: ' + name);
  return c.createInstance();
}
function spacer() {
  const s = box('spacer', { dir: 'HORIZONTAL' });
  return s;
}


/* ───────────────────────── 실행 보조 ───────────────────────── */
const LOG = [];
let FAILED = 0;
async function step(name, fn) {
  try { await fn(); LOG.push('OK   ' + name); }
  catch (e) { FAILED++; LOG.push('FAIL ' + name + ' :: ' + (e && e.message ? e.message : e)); console.error(name, e); }
}
function safe(fn) { try { fn(); } catch (e) { LOG.push('WARN ' + (e && e.message ? e.message : e)); } }
async function showLog() {
  const page = PAGES.ds;
  await figma.setCurrentPageAsync(page);
  const t = figma.createText();
  t.name = 'Plugin Log';
  t.fontName = { family: 'Inter', style: 'Regular' };
  t.fontSize = 12;
  t.characters = LOG.join(String.fromCharCode(10));
  t.x = 0; t.y = -600;
  page.appendChild(t);
}

/* ───────────────────────── Setup ───────────────────────── */
async function setupPages() {
  const names = ['01 Design System', '02 Components', '03 Screens'];
  const keys = ['ds', 'comp', 'scr'];
  const current = figma.currentPage;

  // 이미 있는 "빈 페이지"(또는 이 플러그인의 상태 표시/로그만 있는 페이지)는 재사용한다.
  const free = [];
  const all = figma.root.children.slice();
  all.sort((a, b) => (a === current ? -1 : 0) - (b === current ? -1 : 0));
  for (const pg of all) {
    await pg.loadAsync();
    const onlyOurs = pg.children.every(n => n.name.indexOf('ONE ERP Builder') === 0 || n.name === 'Plugin Log');
    if (onlyOurs) free.push(pg);
  }

  for (let i = 0; i < 3; i++) {
    let pg = free.shift();
    if (!pg) {
      try { pg = figma.createPage(); }
      catch (e) {
        // Figma 무료(Starter) 플랜은 파일당 3페이지까지다.
        throw new Error('이 파일에는 이미 다른 내용이 있는 페이지가 있어서 3페이지 제한에 걸렸습니다. 새 빈 파일에서 실행해 주세요. (' + (e && e.message ? e.message : e) + ')');
      }
    }
    pg.name = names[i];
    PAGES[keys[i]] = pg;
  }
  // 모바일은 03 Screens 페이지 아래쪽 영역에 둔다.
  PAGES.mob = PAGES.scr;
}

function createVariables() {
  const col = figma.variables.createVariableCollection('ONE ERP / Color');
  const mid = col.modes[0].modeId;
  col.renameMode(mid, 'Light');
  for (const key of Object.keys(HEX)) {
    const v = figma.variables.createVariable(key, col, 'COLOR');
    v.setValueForMode(mid, rgb(HEX[key]));
    VAR[key] = v;
  }
  const sp = figma.variables.createVariableCollection('ONE ERP / Spacing & Radius');
  const smid = sp.modes[0].modeId;
  for (const key of Object.keys(SPACING)) {
    const v = figma.variables.createVariable(key, sp, 'FLOAT');
    v.setValueForMode(smid, SPACING[key]);
  }
}

function createTextStyles() {
  for (const key of Object.keys(TS)) {
    const d = TS[key];
    const s = figma.createTextStyle();
    s.name = key;
    s.fontName = { family: d.num ? FAM_NUM : FAM, style: d.w };
    s.fontSize = d.size;
    s.lineHeight = { unit: 'PERCENT', value: 150 };
    STY[key] = s;
  }
}

/* ───────────────────────── 01 Design System ───────────────────────── */
async function buildDesignSystem() {
  const page = PAGES.ds;
  const root = box('Design System', { gap: 40, p: 48, fill: 'Surface/BG' });
  page.appendChild(root);
  root.x = 0; root.y = 0;

  add(root, await txt('ONE ERP Design System', 'Heading/H1', 'Text/Primary'));
  add(root, await txt('색상은 Variables(ONE ERP / Color), 글자는 Text styles로 등록되어 있습니다. 화면과 컴포넌트는 모두 이 값을 참조합니다.', 'Body/Regular', 'Text/Muted'));

  // Colors
  const groups = {};
  for (const key of Object.keys(HEX)) { const g = key.split('/')[0]; (groups[g] = groups[g] || []).push(key); }
  const colSec = box('Colors', { gap: 16 });
  add(root, colSec);
  add(colSec, await txt('Colors', 'Heading/H2'));
  for (const g of Object.keys(groups)) {
    const row = box('Group / ' + g, { dir: 'HORIZONTAL', gap: 12 });
    add(colSec, row);
    for (const key of groups[g]) {
      const sw = box('Swatch / ' + key, { gap: 6, p: 8, fill: 'Surface/Card', stroke: 'Line/Default', r: 8 });
      add(sw, rect('color', 112, 56, key, 6));
      add(sw, await txt(key.split('/')[1], 'Caption/Medium'));
      add(sw, await txt(HEX[key].toUpperCase(), 'Caption/Small', 'Text/Muted'));
      add(row, sw);
    }
  }

  // Typography
  const tySec = box('Typography', { gap: 12 });
  add(root, tySec);
  add(tySec, await txt('Typography', 'Heading/H2'));
  const sample = { 'Number/KPI': '4.82', 'Number/Strong': '53,405,000', 'Number/Body': '2026-11-26' };
  for (const key of Object.keys(TS)) {
    const d = TS[key];
    const row = box('Type / ' + key, { dir: 'HORIZONTAL', gap: 24, align: 'CENTER', p: 12, fill: 'Surface/Card', stroke: 'Line/Default', r: 8, w: 760 });
    add(row, await txt(key, 'Caption/Regular', 'Text/Muted', { name: 'style name' }));
    row.children[0].resize(160, row.children[0].height);
    add(row, await txt(sample[key] || '구매요청 조회 Purchase', key));
    add(row, await txt(d.size + 'px / ' + d.w + ' / ' + (d.num ? FAM_NUM : FAM), 'Caption/Small', 'Text/Faint'));
    add(tySec, row);
  }

  // Spacing
  const spSec = box('Spacing & Radius', { gap: 12 });
  add(root, spSec);
  add(spSec, await txt('Spacing & Radius', 'Heading/H2'));
  const spRow = box('values', { dir: 'HORIZONTAL', gap: 16, align: 'MAX' });
  add(spSec, spRow);
  for (const key of Object.keys(SPACING)) {
    if (key.indexOf('space/') !== 0) continue;
    const c = box('Space / ' + key, { gap: 6, align: 'CENTER' });
    add(c, rect('box', SPACING[key] * 2, SPACING[key] * 2, 'Brand/Blue', 2));
    add(c, await txt(key + ' (' + SPACING[key] + ')', 'Caption/Small', 'Text/Muted'));
    add(spRow, c);
  }
  const rdRow = box('radius', { dir: 'HORIZONTAL', gap: 16, align: 'MAX' });
  add(spSec, rdRow);
  for (const key of ['radius/sm', 'radius/md']) {
    const c = box('Radius / ' + key, { gap: 6, align: 'CENTER' });
    add(c, rect('box', 64, 40, 'Brand/Blue 100', SPACING[key]));
    add(c, await txt(key + ' (' + SPACING[key] + ')', 'Caption/Small', 'Text/Muted'));
    add(rdRow, c);
  }
}

/* ───────────────────────── 02 Components ───────────────────────── */
function newComp(name) {
  const c = figma.createComponent();
  c.name = name;
  c.layoutMode = 'HORIZONTAL';
  c.layoutSizingHorizontal = 'HUG';
  c.layoutSizingVertical = 'HUG';
  c.counterAxisAlignItems = 'CENTER';
  c.fills = [];
  return c;
}
function fixedW(c, w) { c.layoutSizingHorizontal = 'FIXED'; c.resize(w, c.height); }

async function compButton() {
  const list = [];
  for (const type of ['Primary', 'Secondary']) {
    for (const size of ['Md', 'Sm']) {
      const c = newComp('Type=' + type + ', Size=' + size);
      c.primaryAxisAlignItems = 'CENTER';
      c.itemSpacing = 6;
      c.paddingLeft = c.paddingRight = size === 'Md' ? 14 : 10;
      c.paddingTop = c.paddingBottom = size === 'Md' ? 7 : 4;
      c.cornerRadius = 7;
      if (type === 'Primary') fillOf(c, 'Brand/Blue');
      else { fillOf(c, 'Surface/Card'); strokeOf(c, 'Line/Strong', 1); }
      add(c, await txt('버튼', size === 'Md' ? 'Body/Medium' : 'Caption/Medium', type === 'Primary' ? 'Text/On Dark' : 'Text/Primary', { name: 'label' }));
      list.push(c);
    }
  }
  const set = figma.combineAsVariants(list, PAGES.comp);
  set.name = 'Button';
  return set;
}

async function compBadge() {
  const defs = { OK: ['Status/OK BG', 'Status/OK'], Warn: ['Status/Warn BG', 'Status/Warn'], Bad: ['Status/Bad BG', 'Status/Bad'], Info: ['Status/Info BG', 'Status/Info'], Gray: ['Status/Gray BG', 'Text/Muted'] };
  const list = [];
  for (const k of Object.keys(defs)) {
    const c = newComp('Status=' + k);
    c.primaryAxisAlignItems = 'CENTER';
    c.paddingLeft = c.paddingRight = 9; c.paddingTop = c.paddingBottom = 2;
    c.cornerRadius = 999;
    fillOf(c, defs[k][0]);
    add(c, await txt('상태', 'Caption/Small', defs[k][1], { name: 'label' }));
    const t = c.findOne(n => n.type === 'TEXT'); if (t) t.fontName = { family: FAM, style: 'Bold' };
    list.push(c);
  }
  const set = figma.combineAsVariants(list, PAGES.comp);
  set.name = 'Badge';
  return set;
}

async function compInput() {
  const list = [];
  for (const state of ['Default', 'Readonly']) {
    const c = newComp('State=' + state);
    c.layoutMode = 'VERTICAL';
    c.itemSpacing = 4;
    c.counterAxisAlignItems = 'MIN';
    fixedW(c, 240);
    add(c, await txt('라벨', 'Caption/Medium', 'Text/Muted', { name: 'label' }));
    const f = box('field', { dir: 'HORIZONTAL', px: 10, py: 7, align: 'CENTER', r: 7, fill: state === 'Readonly' ? 'Surface/BG' : 'Surface/Card', stroke: 'Line/Strong' });
    add(c, f, { fx: true });
    add(f, await txt('입력값', 'Body/Regular', state === 'Readonly' ? 'Text/Muted' : 'Text/Primary', { name: 'value' }), { fx: true });
    list.push(c);
  }
  const set = figma.combineAsVariants(list, PAGES.comp);
  set.name = 'Input Field';
  return set;
}

async function compNav() {
  const list = [];
  const defs = [
    ['Default', 'Text/Sidebar', null, 12], ['Active', 'Text/On Dark', 'Brand/Blue', 12],
    ['Sub', 'Text/Sidebar', null, 40], ['SubActive', 'Text/On Dark', 'Brand/Navy', 40],
  ];
  for (const d of defs) {
    const c = newComp('State=' + d[0]);
    c.itemSpacing = 10;
    c.paddingLeft = d[3]; c.paddingRight = 10; c.paddingTop = c.paddingBottom = d[3] > 12 ? 6 : 9;
    c.cornerRadius = 8;
    fixedW(c, 208);
    fillOf(c, d[2]);
    if (d[3] === 12) add(c, await txt('▦', 'Body/Regular', d[1], { name: 'icon' }));
    add(c, await txt('메뉴', d[3] === 12 ? 'Body/Medium' : 'Caption/Regular', d[1], { name: 'label' }), { fx: true });
    list.push(c);
  }
  const set = figma.combineAsVariants(list, PAGES.comp);
  set.name = 'Nav Item';
  return set;
}

async function compTab() {
  const list = [];
  for (const state of ['On', 'Off']) {
    const c = newComp('State=' + state);
    c.primaryAxisAlignItems = 'CENTER';
    c.itemSpacing = 8;
    c.paddingLeft = 14; c.paddingRight = 10; c.paddingTop = c.paddingBottom = 7;
    c.topLeftRadius = 8; c.topRightRadius = 8; c.bottomLeftRadius = 0; c.bottomRightRadius = 0;
    fillOf(c, state === 'On' ? 'Surface/BG' : 'Surface/Tab');
    add(c, await txt('탭 이름', state === 'On' ? 'Body/Bold' : 'Caption/Medium', state === 'On' ? 'Text/Primary' : 'Text/Muted', { name: 'label' }));
    add(c, await txt('×', 'Caption/Regular', 'Text/Faint', { name: 'close' }));
    list.push(c);
  }
  const set = figma.combineAsVariants(list, PAGES.comp);
  set.name = 'Tab';
  return set;
}

async function compKpi() {
  const c = newComp('KPI Card');
  c.layoutMode = 'VERTICAL';
  c.counterAxisAlignItems = 'MIN';
  c.itemSpacing = 6; c.paddingLeft = c.paddingRight = 16; c.paddingTop = c.paddingBottom = 16;
  c.cornerRadius = 8;
  fillOf(c, 'Surface/Card'); strokeOf(c, 'Line/Default', 1);
  fixedW(c, 316);
  add(c, await txt('지표 이름', 'Caption/Regular', 'Text/Muted', { name: 'label' }));
  add(c, await txt('0', 'Number/KPI', 'Text/Primary', { name: 'value' }));
  add(c, await txt('보조 설명', 'Caption/Regular', 'Text/Muted', { name: 'delta' }));
  return c;
}

async function buildComponents() {
  const page = PAGES.comp;
  const root = box('Components', { gap: 40, p: 48, fill: 'Surface/BG' });
  page.appendChild(root);
  add(root, await txt('Components', 'Heading/H1'));

  const defs = [['Button', compButton], ['Badge', compBadge], ['Input Field', compInput], ['Nav Item', compNav], ['Tab', compTab], ['KPI Card', compKpi]];
  for (const d of defs) {
    const name = d[0];
    await step('Component / ' + name, async () => {
      const node = await d[1]();
      const sec = box('Section / ' + name, { gap: 12 });
      add(root, sec);
      add(sec, await txt(name, 'Heading/H2'));
      if (node.type === 'COMPONENT_SET') {
        safe(() => {
          node.layoutMode = name === 'Nav Item' ? 'VERTICAL' : 'HORIZONTAL';
          node.itemSpacing = name === 'Nav Item' ? 8 : 16;
          node.paddingLeft = node.paddingRight = node.paddingTop = node.paddingBottom = 20;
          node.layoutSizingHorizontal = 'HUG'; node.layoutSizingVertical = 'HUG';
          fillOf(node, name === 'Nav Item' ? 'Brand/Navy 2' : 'Surface/Card');
        });
      }
      sec.appendChild(node);
      COMP[name] = node;
    });
  }
}

/* ───────────────────────── 03 Screens ───────────────────────── */
const COLS = [40, 56, 150, 384, 120, 100, 120, 150, 110, 90];

function button(type, size, label) {
  const i = variant(COMP['Button'], 'Type=' + type + ', Size=' + size);
  setText(i, 'label', label);
  return i;
}
function badge(kind, label) {
  const i = variant(COMP['Badge'], 'Status=' + kind);
  setText(i, 'label', label);
  return i;
}
function field(label, value, readonly) {
  const i = variant(COMP['Input Field'], 'State=' + (readonly ? 'Readonly' : 'Default'));
  setText(i, 'label', label); setText(i, 'value', value);
  return i;
}

async function card(name, o) {
  o = o || {};
  const c = box(name, { gap: o.gap || 0, fill: 'Surface/Card', stroke: 'Line/Default', r: 8, w: o.w });
  if (o.title) {
    const h = box('header', { dir: 'HORIZONTAL', justify: 'SPACE_BETWEEN', align: 'CENTER', px: 16, pt: 0, py: 14 });
    add(c, h, { fx: true });
    add(h, await txt(o.title, 'Heading/H2'));
    if (o.link) add(h, await txt(o.link, 'Caption/Regular', 'Brand/Blue'));
  }
  return c;
}

async function pageHead(crumb, title, right) {
  const row = box('Page Header', { dir: 'HORIZONTAL', justify: 'SPACE_BETWEEN', align: 'MAX' });
  const left = box('titles', { gap: 4 });
  add(row, left);
  add(left, await txt(crumb, 'Caption/Regular', 'Text/Faint'));
  add(left, await txt(title, 'Heading/H1'));
  const r = box('actions', { dir: 'HORIZONTAL', gap: 8, align: 'CENTER' });
  add(row, r);
  for (const n of right || []) add(r, n);
  return row;
}

/* 공통 셸: 헤더 + 사이드바 + 탭 + 콘텐츠 영역 */
async function shell(name, activeTab, activeMenu, x) {
  const root = box(name, { dir: 'VERTICAL', fill: 'Surface/BG', w: 1600, clip: true });
  root.layoutSizingVertical = 'HUG';
  try { root.minHeight = 1000; } catch (e) { /* 선택 기능 */ }
  PAGES.scr.appendChild(root);
  root.x = x; root.y = 0;

  // Top bar
  const top = box('Header', { dir: 'HORIZONTAL', align: 'CENTER', gap: 24, px: 20, h: 56, fill: 'Brand/Navy' });
  add(root, top, { fx: true });
  const brand = box('Brand', { dir: 'HORIZONTAL', gap: 10, align: 'CENTER', w: 212 });
  add(top, brand);
  const logo = rect('logo', 28, 28, 'Brand/Blue', 7);
  add(brand, logo);
  add(brand, await txt('ONE ERP', 'Heading/H2', 'Text/On Dark'));
  const search = box('Global Search', { dir: 'HORIZONTAL', align: 'CENTER', px: 12, py: 7, w: 520, r: 8, stroke: 'Brand/Navy 2' });
  add(top, search);
  add(search, await txt('메뉴, 문서번호, 거래처, 사원 검색', 'Caption/Regular', 'Text/Sidebar'));
  const grow = box('grow', { dir: 'HORIZONTAL' });
  add(top, grow, { fx: true });
  add(top, await txt('결재 12', 'Caption/Medium', 'Text/On Dark'));
  add(top, await txt('알림 3', 'Caption/Medium', 'Text/On Dark'));
  add(top, await txt('김서연 과장 · 구매팀', 'Caption/Medium', 'Text/On Dark'));

  // Body
  const body = box('Body', { dir: 'HORIZONTAL' });
  add(root, body, { fx: true, fy: true });

  const side = box('Sidebar', { gap: 4, p: 12, w: 232, fill: 'Brand/Navy 2' });
  add(body, side, { fy: true });
  const nav = async (state, label, icon) => {
    const i = variant(COMP['Nav Item'], 'State=' + state);
    setText(i, 'label', label); if (icon) setText(i, 'icon', icon);
    add(side, i, { fx: true });
  };
  add(side, await txt('WORKSPACE', 'Caption/Small', 'Text/Sidebar'));
  await nav(activeMenu === 'dash' ? 'Active' : 'Default', '대시보드', '▦');
  await nav('Default', '전자결재', '✎');
  add(side, await txt('업무', 'Caption/Small', 'Text/Sidebar'));
  await nav('Default', '구매 / 조달', '▣');
  await nav(activeMenu === 'list' ? 'SubActive' : 'Sub', '구매요청 조회');
  await nav(activeMenu === 'form' ? 'SubActive' : 'Sub', '구매요청 등록');
  await nav('Sub', '발주 관리');
  await nav('Sub', '입고 검수');
  await nav('Default', '재무 / 회계', '₩');
  await nav('Default', '영업 / 수주', '◈');
  await nav('Default', '생산 / 품질', '⚙');
  await nav('Default', '재고 / 물류', '▤');
  await nav('Default', '인사 / 급여', '☺');
  add(side, await txt('관리', 'Caption/Small', 'Text/Sidebar'));
  await nav('Default', '시스템 관리', '⛭');

  const main = box('Main', { gap: 0 });
  add(body, main, { fx: true, fy: true });

  // Tabs
  const tabs = box('Tabs', { dir: 'HORIZONTAL', gap: 2, pl: 16, pt: 8, align: 'MAX', fill: 'Surface/Tabbar' });
  tabs.paddingTop = 8; tabs.paddingBottom = 0; tabs.paddingLeft = 16;
  add(main, tabs, { fx: true });
  for (const t of [['dash', '대시보드'], ['list', '구매요청 조회'], ['form', '구매요청 등록']]) {
    const i = variant(COMP['Tab'], 'State=' + (t[0] === activeTab ? 'On' : 'Off'));
    setText(i, 'label', t[1]);
    add(tabs, i);
  }

  const content = box('Content', { gap: 14, p: 24 });
  add(main, content, { fx: true, fy: true });
  return content;
}

/* ───── 3-1 대시보드 ───── */
async function screenDashboard() {
  const c = await shell('Dashboard', 'dash', 'dash', 0);
  add(c, await pageHead('Workspace › 대시보드', '안녕하세요, 김서연 과장님', [button('Secondary', 'Md', '2026.11 ▾'), button('Secondary', 'Md', '⟳ 새로고침')]), { fx: true });

  const kpis = box('KPI Row', { dir: 'HORIZONTAL', gap: 14 });
  add(c, kpis, { fx: true });
  const kd = [['내 결재 대기', '12 건', '오늘 마감 3건 · 지연 1건'], ['이번 달 구매 금액', '4.82 억원', '전월 대비 ▲ 8.4%'], ['진행 중 발주', '37 건', '납기 임박 5건 · 입고 완료율 82%'], ['예산 집행률', '68.4 %', '연 예산 62.0억 중 42.4억']];
  for (const k of kd) {
    const i = COMP['KPI Card'].createInstance();
    setText(i, 'label', k[0]); setText(i, 'value', k[1]); setText(i, 'delta', k[2]);
    add(kpis, i, { fx: true });
  }

  // Row 2: chart + approvals
  const r2 = box('Row 2', { dir: 'HORIZONTAL', gap: 14 });
  add(c, r2, { fx: true });
  const chartCard = await card('Card / 월별 매출·비용 추이', { title: '월별 매출 · 비용 추이', link: '상세 보기 ›', w: 810 });
  add(r2, chartCard);
  const ch = free('Chart', 760, 250);
  add(chartCard, ch);
  chartCard.paddingBottom = 16; chartCard.paddingLeft = 16;
  const ys = [20, 70, 120, 170, 220], yl = ['60', '45', '30', '15', '0'];
  for (let i = 0; i < ys.length; i++) {
    const ln = rect('grid', 700, 1, i === 4 ? 'Line/Strong' : 'Line/Default'); ln.x = 44; ln.y = ys[i]; ch.appendChild(ln);
    const lb = await txt(yl[i], 'Caption/Small', 'Text/Faint'); lb.x = 14; lb.y = ys[i] - 8; ch.appendChild(lb);
  }
  const xs = [70, 140, 210, 280, 350, 420, 490, 560, 630];
  const sales = [150, 132, 138, 110, 96, 88, 70, 76, 50];
  const cost = [176, 170, 168, 154, 150, 142, 138, 130, 120];
  const line = (arr, key) => {
    const v = figma.createVector();
    v.name = 'line';
    v.vectorPaths = [{ windingRule: 'NONE', data: arr.map((y, i) => (i ? 'L ' : 'M ') + xs[i] + ' ' + y).join(' ') }];
    v.fills = []; strokeOf(v, key, 2.5);
    return v;
  };
  const l1 = line(sales, 'Brand/Blue'); l1.name = '매출'; ch.appendChild(l1);
  const l2 = line(cost, 'Chart/Amber'); l2.name = '비용'; ch.appendChild(l2);
  for (let i = 0; i < xs.length; i++) {
    const dot = figma.createEllipse(); dot.name = 'point'; dot.resize(8, 8); dot.x = xs[i] - 4; dot.y = sales[i] - 4;
    fillOf(dot, i === 8 ? 'Brand/Blue' : 'Surface/Card'); strokeOf(dot, 'Brand/Blue', 2); ch.appendChild(dot);
    const m = await txt((i + 3) + '월', 'Caption/Small', i === 8 ? 'Brand/Blue' : 'Text/Muted'); m.x = xs[i] - 10; m.y = 230; ch.appendChild(m);
  }
  const tip = box('Tooltip', { gap: 2, px: 12, py: 8, r: 8, fill: 'Brand/Navy' });
  tip.x = 476; tip.y = 2; ch.appendChild(tip);
  add(tip, await txt('2026.11 매출', 'Caption/Small', 'Text/Sidebar'));
  add(tip, await txt('52.4억원', 'Number/Strong', 'Text/On Dark'));

  const apv = await card('Card / 결재 대기 문서', { title: '결재 대기 문서', link: '전체 보기 ›' });
  add(r2, apv, { fx: true });
  const items = [['Bad', '긴급', '서버 증설 구매요청의 건', '정민수 팀장 · 오늘 마감', '48,500,000'], ['Warn', '일반', '2026년 4분기 소모품 구매', '박지후 사원 · 11/27', '3,260,000'], ['Warn', '일반', '협력사 단가계약 갱신', '이도윤 대리 · 11/28', '—'], ['Info', '참조', '해외 출장비 정산 보고', '최유나 과장 · 11/29', '2,140,000'], ['Info', '참조', 'IT 장비 자산 등록 요청', '한서진 사원 · 11/29', '12,900,000']];
  for (const it of items) {
    const row = box('Approval Item', { dir: 'HORIZONTAL', gap: 12, align: 'CENTER', px: 16, py: 10 });
    add(apv, row, { fx: true });
    add(row, badge(it[0], it[1]));
    const t = box('text', { gap: 0 }); add(row, t, { fx: true });
    add(t, await txt(it[2], 'Body/Medium')); add(t, await txt(it[3], 'Caption/Small', 'Text/Faint'));
    add(row, await txt(it[4], 'Number/Body'));
  }

  // Row 3
  const r3 = box('Row 3', { dir: 'HORIZONTAL', gap: 14 });
  add(c, r3, { fx: true });
  const dn = await card('Card / 부서별 예산 집행', { title: '부서별 예산 집행' });
  add(r3, dn, { fx: true });
  const dnBody = box('body', { dir: 'HORIZONTAL', gap: 18, align: 'CENTER', px: 16, py: 12 });
  add(dn, dnBody, { fx: true });
  const donut = free('Donut', 130, 130);
  add(dnBody, donut);
  const parts = [[38, 'Brand/Blue', '개발본부'], [26, 'Chart/Cyan', '생산본부'], [20, 'Chart/Amber', '영업본부'], [16, 'Chart/Violet', '경영지원']];
  let a = -Math.PI / 2;
  for (const p of parts) {
    const e = figma.createEllipse(); e.name = 'arc / ' + p[2]; e.resize(130, 130);
    const sweep = (p[0] / 100) * Math.PI * 2;
    e.arcData = { startingAngle: a, endingAngle: a + sweep - 0.02, innerRadius: 0.62 };
    a += sweep; fillOf(e, p[1]); donut.appendChild(e);
  }
  const center = await txt('42.4억', 'Number/Strong'); center.x = 45; center.y = 52; donut.appendChild(center);
  const legend = box('legend', { gap: 8 }); add(dnBody, legend, { fx: true });
  for (const p of parts) {
    const r = box('legend item', { dir: 'HORIZONTAL', gap: 8, align: 'CENTER' }); add(legend, r, { fx: true });
    add(r, rect('dot', 10, 10, p[1], 3)); add(r, await txt(p[2], 'Caption/Regular'), { fx: true }); add(r, await txt(p[0] + '%', 'Number/Strong'));
  }

  const due = await card('Card / 납기 임박 발주', { title: '납기 임박 발주', link: '더 보기 ›' });
  add(r3, due, { fx: true });
  for (const d of [['Bad', 'D-2', 'PO-2611-0482 · 서버 랙', '㈜한결테크 · 납기 11/28'], ['Warn', 'D-3', 'PO-2611-0475 · 네트워크 장비', '대성정보통신 · 납기 11/29'], ['Info', 'D-6', 'PO-2611-0461 · 포장 자재', '세진산업 · 납기 12/02']]) {
    const row = box('Due Item', { dir: 'HORIZONTAL', gap: 12, align: 'CENTER', px: 16, py: 10 });
    add(due, row, { fx: true });
    const t = box('text', { gap: 0 }); add(row, t, { fx: true });
    add(t, await txt(d[2], 'Body/Medium')); add(t, await txt(d[3], 'Caption/Small', 'Text/Faint'));
    add(row, badge(d[0], d[1]));
  }

  const cal = await card('Card / 일정·공지', { title: '일정 · 공지' });
  add(r3, cal, { fx: true });
  for (const e of [['27', '협력사 정기 평가 회의', '14:00 · 회의실 3B'], ['29', '[공지] 월마감 일정 안내', '경영지원팀'], ['03', '11월 월마감 (18:00)', '전 부서 전표 확정']]) {
    const row = box('Event', { dir: 'HORIZONTAL', gap: 12, align: 'CENTER', px: 16, py: 10 });
    add(cal, row, { fx: true });
    add(row, await txt(e[0], 'Number/Strong'));
    const t = box('text', { gap: 0 }); add(row, t, { fx: true });
    add(t, await txt(e[1], 'Body/Regular')); add(t, await txt(e[2], 'Caption/Small', 'Text/Faint'));
  }
  return c;
}

/* ───── 3-2 구매요청 조회 ───── */
async function tableCell(w, content, o) {
  o = o || {};
  const cell = box('cell', { dir: 'HORIZONTAL', w: w, h: o.h || 42, px: 12, align: 'CENTER', justify: o.right ? 'MAX' : (o.center ? 'CENTER' : 'MIN') });
  if (typeof content === 'string') cell.appendChild(await txt(content, o.style || 'Body/Regular', o.color || 'Text/Primary'));
  else cell.appendChild(content);
  return cell;
}
function checkbox(on) {
  const b = box('checkbox', { dir: 'HORIZONTAL', w: 15, h: 15, r: 3, fill: on ? 'Brand/Blue' : 'Surface/Card', stroke: on ? 'Brand/Blue' : 'Line/Strong' });
  return b;
}

async function screenList() {
  const c = await shell('Purchase Request / List', 'list', 'list', 1700);
  add(c, await pageHead('업무 › 구매 / 조달 › 구매요청 조회', '구매요청 조회', [button('Secondary', 'Md', '⎙ 인쇄'), button('Primary', 'Md', '＋ 구매요청 등록')]), { fx: true });

  const sc = await card('Search Panel', {});
  sc.layoutMode = 'HORIZONTAL'; sc.itemSpacing = 16; sc.counterAxisAlignItems = 'MAX';
  sc.paddingLeft = sc.paddingRight = 16; sc.paddingTop = sc.paddingBottom = 16;
  add(c, sc, { fx: true });
  for (const f of [['요청일자', '2026-11-01 ~ 2026-11-26'], ['요청부서', '전체'], ['진행상태', '전체'], ['요청자 / 문서번호', '이름 또는 문서번호']]) add(sc, field(f[0], f[1], false), { fx: true });
  const sb = box('buttons', { dir: 'HORIZONTAL', gap: 8 }); add(sc, sb);
  add(sb, button('Primary', 'Md', '조회')); add(sb, button('Secondary', 'Md', '초기화'));

  const g = await card('Grid Card', {});
  add(c, g, { fx: true });
  const tool = box('Toolbar', { dir: 'HORIZONTAL', justify: 'SPACE_BETWEEN', align: 'CENTER', px: 16, py: 12 });
  add(g, tool, { fx: true });
  add(tool, await txt('총 128건 · 선택 1건', 'Body/Regular', 'Text/Muted'));
  const tr = box('tools', { dir: 'HORIZONTAL', gap: 8 }); add(tool, tr);
  add(tr, button('Secondary', 'Sm', '20건씩 보기')); add(tr, button('Secondary', 'Sm', '⇩ 엑셀')); add(tr, button('Secondary', 'Sm', '⚙ 컬럼 설정'));

  const head = box('Table Header', { dir: 'HORIZONTAL', h: 38, fill: 'Surface/Subtle', align: 'CENTER' });
  add(g, head, { fx: true });
  const hn = ['', 'No', '문서번호', '요청명', '요청부서', '요청자', '요청일', '금액(원)', '진행상태', '결재선'];
  for (let i = 0; i < hn.length; i++) {
    head.appendChild(await tableCell(COLS[i], i === 0 ? checkbox(false) : hn[i], { h: 38, style: 'Caption/Medium', color: 'Text/Muted', right: i === 7, center: i === 0 || i === 1 || i === 6 || i >= 8 }));
  }
  const data = [
    ['PR-2611-0128', '서버 증설 구매요청', '개발본부', '정민수', '2026-11-26', '48,500,000', '결재중', 'Info', '3단계'],
    ['PR-2611-0127', '4분기 소모품 구매', '구매팀', '박지후', '2026-11-25', '3,260,000', '결재중', 'Info', '2단계'],
    ['PR-2611-0124', '협력사 단가계약 갱신', '구매팀', '이도윤', '2026-11-24', '—', '승인', 'OK', '3단계'],
    ['PR-2611-0121', 'IT 장비 자산 등록', '경영지원', '한서진', '2026-11-22', '12,900,000', '발주완료', 'Gray', '2단계'],
    ['PR-2611-0118', '생산설비 부품 교체', '생산본부', '강태오', '2026-11-21', '27,400,000', '반려', 'Bad', '3단계'],
    ['PR-2611-0115', '포장 자재 대량 구매', '생산본부', '윤하늘', '2026-11-19', '8,150,000', '승인', 'OK', '2단계'],
    ['PR-2611-0112', '해외 출장 항공권', '영업본부', '최유나', '2026-11-18', '2,140,000', '발주완료', 'Gray', '2단계'],
    ['PR-2611-0109', '사무용 가구 교체', '경영지원', '송지안', '2026-11-15', '5,820,000', '승인', 'OK', '3단계'],
  ];
  for (let i = 0; i < data.length; i++) {
    const d = data[i];
    const row = box('Table Row ' + (i + 1), { dir: 'HORIZONTAL', h: 42, align: 'CENTER', fill: i === 0 ? 'Brand/Blue 50' : 'Surface/Card', stroke: 'Line/Default' });
    row.strokeTopWeight = 0; row.strokeLeftWeight = 0; row.strokeRightWeight = 0; row.strokeBottomWeight = 1;
    add(g, row, { fx: true });
    row.appendChild(await tableCell(COLS[0], checkbox(i === 0), { center: true }));
    row.appendChild(await tableCell(COLS[1], String(i + 1), { center: true, style: 'Number/Body', color: 'Text/Faint' }));
    row.appendChild(await tableCell(COLS[2], d[0], { style: 'Number/Body', color: 'Brand/Blue' }));
    row.appendChild(await tableCell(COLS[3], d[1]));
    row.appendChild(await tableCell(COLS[4], d[2]));
    row.appendChild(await tableCell(COLS[5], d[3]));
    row.appendChild(await tableCell(COLS[6], d[4], { center: true, style: 'Number/Body' }));
    row.appendChild(await tableCell(COLS[7], d[5], { right: true, style: 'Number/Body' }));
    row.appendChild(await tableCell(COLS[8], badge(d[7], d[6]), { center: true }));
    row.appendChild(await tableCell(COLS[9], d[8], { center: true, color: 'Text/Muted' }));
  }
  const pg = box('Pagination', { dir: 'HORIZONTAL', justify: 'SPACE_BETWEEN', align: 'CENTER', px: 16, py: 12 });
  add(g, pg, { fx: true });
  add(pg, await txt('1–8 / 128', 'Caption/Regular', 'Text/Muted'));
  const pn = box('pages', { dir: 'HORIZONTAL', gap: 4, align: 'CENTER' }); add(pg, pn);
  for (const n of ['‹', '1', '2', '3', '4', '5', '…', '16', '›']) {
    const on = n === '1';
    const b = box('page ' + n, { dir: 'HORIZONTAL', w: 30, h: 30, r: 6, align: 'CENTER', justify: 'CENTER', fill: on ? 'Brand/Blue' : null });
    b.appendChild(await txt(n, 'Number/Body', on ? 'Text/On Dark' : 'Text/Primary'));
    add(pn, b);
  }
  add(pg, await txt('Page 1 / 16', 'Caption/Regular', 'Text/Muted'));
  return c;
}

/* ───── 3-3 구매요청 등록 ───── */
async function screenForm() {
  const c = await shell('Purchase Request / Form', 'form', 'form', 3400);
  add(c, await pageHead('업무 › 구매 / 조달 › 구매요청 등록', '구매요청 등록', [await txt('문서번호 PR-2611-0129 (자동채번)', 'Caption/Regular', 'Text/Faint')]), { fx: true });

  const steps = box('Stepper', { dir: 'HORIZONTAL' });
  add(c, steps, { fx: true });
  const sd = [['✓', '기본 정보', 'done'], ['2', '품목 입력', 'cur'], ['3', '첨부 · 결재선', ''], ['4', '검토 및 상신', '']];
  for (const s of sd) {
    const st = box('Step', { dir: 'HORIZONTAL', gap: 10, align: 'CENTER', px: 16, py: 12, fill: s[2] === 'cur' ? 'Brand/Blue 50' : 'Surface/Card', stroke: 'Line/Default' });
    add(steps, st, { fx: true });
    const dot = box('dot', { dir: 'HORIZONTAL', w: 24, h: 24, r: 12, align: 'CENTER', justify: 'CENTER', fill: s[2] === 'done' ? 'Status/OK' : (s[2] === 'cur' ? 'Brand/Blue' : 'Status/Gray BG') });
    dot.appendChild(await txt(s[0], 'Number/Strong', s[2] ? 'Text/On Dark' : 'Text/Muted'));
    add(st, dot);
    add(st, await txt(s[1], s[2] === 'cur' ? 'Body/Bold' : 'Body/Regular', s[2] === 'cur' ? 'Text/Primary' : 'Text/Muted'));
  }

  const basic = await card('Card / 기본 정보', { title: '기본 정보' });
  add(c, basic, { fx: true });
  const bb = box('fields', { gap: 14, p: 16 }); add(basic, bb, { fx: true });
  const rowA = box('row', { dir: 'HORIZONTAL', gap: 20 }); add(bb, rowA, { fx: true });
  add(rowA, field('요청명 *', '2026년 4분기 서버 증설', false), { fx: true });
  add(rowA, field('요청부서', '구매팀', true), { fx: true });
  add(rowA, field('요청자', '김서연 과장', true), { fx: true });
  const rowB = box('row', { dir: 'HORIZONTAL', gap: 20 }); add(bb, rowB, { fx: true });
  add(rowB, field('구매 유형 *', '일반 구매', false), { fx: true });
  add(rowB, field('희망 납기일 *', '2026-12-20', false), { fx: true });
  add(rowB, field('예산 항목 *', 'IT 인프라 / 서버', false), { fx: true });
  add(bb, field('요청 사유', '신규 서비스 오픈에 따른 처리량 증가 대응. 현 서버 CPU 평균 사용률 83%로 임계치 초과.', false), { fx: true });

  const items = await card('Card / 구매 품목', { title: '구매 품목 (3)' });
  add(c, items, { fx: true });
  const W = [40, 48, 140, 480, 160, 90, 130, 232];
  const ih = box('Table Header', { dir: 'HORIZONTAL', h: 38, fill: 'Surface/Subtle', align: 'CENTER' });
  add(items, ih, { fx: true });
  const hh = ['', 'No', '품목코드', '품목명 / 규격', '거래처', '수량', '단가(원)', '금액(원)'];
  for (let i = 0; i < hh.length; i++) ih.appendChild(await tableCell(W[i], i === 0 ? checkbox(false) : hh[i], { h: 38, style: 'Caption/Medium', color: 'Text/Muted', right: i >= 5, center: i < 2 }));
  const rows = [['SVR-2U-0412', '랙마운트 서버 2U · Xeon 32C / 256GB / 4TB NVMe', '㈜한결테크', '4', '9,800,000', '39,200,000'], ['NET-SW-2410', 'L3 스위치 48포트 10GbE', '대성정보통신', '2', '3,400,000', '6,800,000'], ['ACC-CBL-0033', '광케이블 LC-LC 10m (OM4)', '대성정보통신', '25', '102,000', '2,550,000']];
  for (let i = 0; i < rows.length; i++) {
    const d = rows[i];
    const r = box('Item Row ' + (i + 1), { dir: 'HORIZONTAL', h: 42, align: 'CENTER', fill: 'Surface/Card', stroke: 'Line/Default' });
    r.strokeTopWeight = 0; r.strokeLeftWeight = 0; r.strokeRightWeight = 0; r.strokeBottomWeight = 1;
    add(items, r, { fx: true });
    r.appendChild(await tableCell(W[0], checkbox(false), { center: true }));
    r.appendChild(await tableCell(W[1], String(i + 1), { center: true, style: 'Number/Body' }));
    r.appendChild(await tableCell(W[2], d[0], { style: 'Number/Body' }));
    r.appendChild(await tableCell(W[3], d[1]));
    r.appendChild(await tableCell(W[4], d[2]));
    r.appendChild(await tableCell(W[5], d[3], { right: true, style: 'Number/Body' }));
    r.appendChild(await tableCell(W[6], d[4], { right: true, style: 'Number/Body' }));
    r.appendChild(await tableCell(W[7], d[5], { right: true, style: 'Number/Strong' }));
  }
  const sum = box('Summary', { dir: 'HORIZONTAL', gap: 32, px: 16, py: 14, justify: 'MAX', fill: 'Surface/Subtle' });
  add(items, sum, { fx: true });
  for (const s of [['공급가액', '48,550,000'], ['부가세 (10%)', '4,855,000'], ['합계금액', '53,405,000 원']]) {
    const col = box('sum item', { gap: 2, align: 'MAX' }); add(sum, col);
    add(col, await txt(s[0], 'Caption/Regular', 'Text/Muted'));
    add(col, await txt(s[1], s[0] === '합계금액' ? 'Number/KPI' : 'Number/Strong', s[0] === '합계금액' ? 'Brand/Blue' : 'Text/Primary'));
  }

  const ap = await card('Card / 결재선', { title: '결재선' });
  add(c, ap, { fx: true });
  const apr = box('approvers', { dir: 'HORIZONTAL', gap: 12, p: 16 }); add(ap, apr, { fx: true });
  for (const a of [['기안', '김서연', '구매팀 과장', true], ['검토', '정민수', '구매팀 팀장', false], ['승인', '오지원', '경영지원 본부장', false]]) {
    const b = box('Approver', { gap: 4, p: 12, w: 130, align: 'CENTER', r: 6, fill: a[3] ? 'Brand/Blue 50' : 'Surface/Card', stroke: 'Line/Strong' });
    add(apr, b);
    add(b, await txt(a[0], 'Caption/Small', 'Text/Muted')); add(b, await txt(a[1], 'Body/Bold')); add(b, await txt(a[2], 'Caption/Small', 'Text/Faint'));
  }
  add(apr, button('Secondary', 'Md', '＋ 결재자 추가'));

  const bar = box('Action Bar', { dir: 'HORIZONTAL', justify: 'SPACE_BETWEEN', align: 'CENTER', px: 24, py: 12, fill: 'Surface/Card', stroke: 'Line/Strong' });
  bar.strokeTopWeight = 1; bar.strokeLeftWeight = 0; bar.strokeRightWeight = 0; bar.strokeBottomWeight = 0;
  add(c, bar, { fx: true });
  add(bar, await txt('마지막 저장 14:32 · 필수 항목 모두 입력됨', 'Caption/Regular', 'Text/Muted'));
  const br = box('buttons', { dir: 'HORIZONTAL', gap: 8 }); add(bar, br);
  add(br, button('Secondary', 'Md', '취소')); add(br, button('Secondary', 'Md', '임시 저장')); add(br, button('Secondary', 'Md', '미리보기')); add(br, button('Primary', 'Md', '결재 상신'));
  return c;
}

/* ───────────────────────── 04 Mobile (390 x 844) ───────────────────────── */
const MW = 390, MH = 844;

async function phone(name, x, dark) {
  const root = box(name, { dir: 'VERTICAL', fill: 'Surface/BG', w: MW, h: MH, clip: true, r: 28 });
  PAGES.mob.appendChild(root);
  root.x = x; root.y = 1900;
  const sb = box('Status Bar', { dir: 'HORIZONTAL', justify: 'SPACE_BETWEEN', align: 'CENTER', px: 24, h: 44, fill: dark ? 'Brand/Navy' : 'Surface/Card' });
  add(root, sb, { fx: true });
  add(sb, await txt('9:41', 'Number/Strong', dark ? 'Text/On Dark' : 'Text/Primary'));
  add(sb, await txt('5G ▮', 'Number/Strong', dark ? 'Text/On Dark' : 'Text/Primary'));
  return root;
}

async function appBar(root, title, o) {
  o = o || {};
  const bar = box('App Bar', { dir: 'HORIZONTAL', gap: 8, align: 'CENTER', px: 16, h: 52, fill: o.dark ? 'Brand/Navy' : 'Surface/Card', stroke: o.dark ? null : 'Line/Default' });
  if (!o.dark) { bar.strokeTopWeight = 0; bar.strokeLeftWeight = 0; bar.strokeRightWeight = 0; bar.strokeBottomWeight = 1; }
  add(root, bar, { fx: true });
  const ink = o.dark ? 'Text/On Dark' : 'Text/Primary';
  if (o.left) add(bar, await txt(o.left, 'Heading/H1', ink));
  if (o.brand) {
    add(bar, rect('logo', 26, 26, 'Brand/Blue', 7));
    add(bar, await txt('ONE ERP', 'Heading/H1', ink));
  } else {
    add(bar, await txt(title, 'Heading/H1', ink));
  }
  const grow = box('grow', { dir: 'HORIZONTAL' });
  add(bar, grow, { fx: true });
  for (const r of o.right || []) add(bar, await txt(r[0], 'Body/Bold', r[1] || ink));
  return bar;
}

async function tabBar(root, active) {
  const bar = box('Tab Bar', { dir: 'HORIZONTAL', h: 68, fill: 'Surface/Card', stroke: 'Line/Default', align: 'CENTER' });
  bar.strokeTopWeight = 1; bar.strokeLeftWeight = 0; bar.strokeRightWeight = 0; bar.strokeBottomWeight = 0;
  add(root, bar, { fx: true });
  const tabs = [['⌂', '홈'], ['✎', '결재'], ['▣', '구매'], ['◔', '알림'], ['☰', '전체']];
  for (let i = 0; i < tabs.length; i++) {
    const on = i === active;
    const t = box('Tab / ' + tabs[i][1], { gap: 2, align: 'CENTER', justify: 'CENTER' });
    add(bar, t, { fx: true, fy: true });
    add(t, await txt(tabs[i][0], 'Heading/H1', on ? 'Brand/Blue' : 'Text/Faint'));
    add(t, await txt(tabs[i][1], 'Caption/Small', on ? 'Brand/Blue' : 'Text/Faint'));
  }
  return bar;
}

function mContent(root) {
  const c = box('Content', { gap: 14, p: 16 });
  add(root, c, { fx: true, fy: true });
  return c;
}

async function chipRow(parent, labels, onIndex) {
  const row = box('Chips', { dir: 'HORIZONTAL', gap: 8 });
  add(parent, row, { fx: true });
  for (let i = 0; i < labels.length; i++) {
    const on = i === onIndex;
    const ch = box('Chip', { dir: 'HORIZONTAL', px: 14, py: 7, r: 17, align: 'CENTER', fill: on ? 'Brand/Navy' : 'Surface/Card', stroke: on ? 'Brand/Navy' : 'Line/Strong' });
    add(ch, await txt(labels[i], on ? 'Body/Bold' : 'Body/Medium', on ? 'Text/On Dark' : 'Text/Primary'));
    add(row, ch);
  }
  return row;
}

async function kv(parent, k, v, strong) {
  const r = box('kv', { dir: 'HORIZONTAL', justify: 'SPACE_BETWEEN', align: 'CENTER' });
  add(parent, r, { fx: true });
  add(r, await txt(k, 'Caption/Regular', 'Text/Faint'));
  add(r, await txt(v, strong ? 'Number/Strong' : 'Caption/Regular', 'Text/Primary'));
}

/* ① 홈 */
async function mobileHome() {
  const root = await phone('Mobile / Home', 0, true);
  await appBar(root, '', { dark: true, brand: true, right: [['⌕'], ['◔ 3']] });
  const c = mContent(root);

  const hello = box('Greeting', { gap: 2 }); add(c, hello, { fx: true });
  add(hello, await txt('안녕하세요, 김서연 과장님', 'Heading/H1'));
  add(hello, await txt('2026년 11월 26일 목요일 · 구매팀', 'Caption/Regular', 'Text/Muted'));

  const apv = box('Approval Summary', { gap: 12, p: 18, r: 16, fill: 'Brand/Blue' });
  add(c, apv, { fx: true });
  add(apv, await txt('내 결재 대기', 'Caption/Regular', 'Text/On Dark'));
  add(apv, await txt('12 건', 'Number/KPI', 'Text/On Dark'));
  const tags = box('tags', { dir: 'HORIZONTAL', gap: 8 }); add(apv, tags);
  for (const t of ['긴급 2', '오늘 마감 3', '지연 1']) {
    const g = box('tag', { dir: 'HORIZONTAL', px: 10, py: 3, r: 8, fill: 'Brand/Navy 2' });
    add(g, await txt(t, 'Caption/Medium', 'Text/On Dark')); add(tags, g);
  }
  const go = box('Open Button', { dir: 'HORIZONTAL', justify: 'CENTER', align: 'CENTER', py: 11, r: 11, fill: 'Surface/Card' });
  add(apv, go, { fx: true });
  add(go, await txt('결재함 열기', 'Body/Bold', 'Brand/Blue'));

  const grid = box('KPI Grid', { gap: 10 }); add(c, grid, { fx: true });
  const rows = [[['이번 달 구매', '4.82 억원', '전월 대비 ▲ 8.4%'], ['진행 중 발주', '37 건', '납기 임박 5건']], [['예산 집행률', '68.4 %', '42.4억 / 62.0억'], ['납기 임박', 'D-2', 'PO-2611-0482']]];
  for (const r of rows) {
    const row = box('row', { dir: 'HORIZONTAL', gap: 10 }); add(grid, row, { fx: true });
    for (const k of r) {
      const card = box('KPI', { gap: 2, p: 14, r: 14, fill: 'Surface/Card', stroke: 'Line/Default' });
      add(row, card, { fx: true });
      add(card, await txt(k[0], 'Caption/Regular', 'Text/Muted'));
      add(card, await txt(k[1], 'Number/Large', k[1] === 'D-2' ? 'Status/Bad' : 'Text/Primary'));
      add(card, await txt(k[2], 'Caption/Small', 'Text/Muted'));
    }
  }

  add(c, await txt('빠른 메뉴', 'Heading/H2'));
  const q = box('Quick Menu', { dir: 'HORIZONTAL', justify: 'SPACE_BETWEEN' }); add(c, q, { fx: true });
  for (const m of [['＋', '구매요청'], ['▣', '발주관리'], ['✓', '입고검수'], ['₩', '전표조회']]) {
    const it = box('Quick / ' + m[1], { gap: 6, align: 'CENTER' }); add(q, it);
    const ic = box('icon', { dir: 'HORIZONTAL', w: 52, h: 52, r: 16, fill: 'Brand/Blue 50', align: 'CENTER', justify: 'CENTER' });
    add(ic, await txt(m[0], 'Heading/H1', 'Brand/Blue')); add(it, ic);
    add(it, await txt(m[1], 'Caption/Medium'));
  }

  add(c, await txt('결재 대기', 'Heading/H2'));
  const list = box('Approval List', { fill: 'Surface/Card', stroke: 'Line/Default', r: 14 }); add(c, list, { fx: true });
  for (const d of [['Bad', '긴급', '서버 증설 구매요청의 건', '정민수 팀장 · 오늘 마감', '48.5M'], ['Warn', '일반', '2026년 4분기 소모품 구매', '박지후 사원 · 11/27', '3.2M']]) {
    const r = box('Item', { dir: 'HORIZONTAL', gap: 12, align: 'CENTER', px: 14, py: 12 }); add(list, r, { fx: true });
    add(r, badge(d[0], d[1]));
    const t = box('text', { gap: 0 }); add(r, t, { fx: true });
    add(t, await txt(d[2], 'Body/Medium')); add(t, await txt(d[3], 'Caption/Small', 'Text/Faint'));
    add(r, await txt(d[4], 'Number/Strong'));
  }
  await tabBar(root, 0);
}

/* ② 결재함 */
async function mobileApproval() {
  const root = await phone('Mobile / Approval', 470, false);
  await appBar(root, '결재함', { right: [['⌕'], ['⚙']] });
  const c = mContent(root);

  const seg = box('Segmented', { dir: 'HORIZONTAL', p: 3, r: 12, fill: 'Line/Default' }); add(c, seg, { fx: true });
  const labs = ['대기 12', '진행 5', '완료', '반려'];
  for (let i = 0; i < labs.length; i++) {
    const s = box('Segment', { dir: 'HORIZONTAL', py: 8, r: 9, align: 'CENTER', justify: 'CENTER', fill: i === 0 ? 'Surface/Card' : null });
    add(seg, s, { fx: true });
    add(s, await txt(labs[i], i === 0 ? 'Body/Bold' : 'Body/Medium', i === 0 ? 'Text/Primary' : 'Text/Muted'));
  }
  await chipRow(c, ['전체', '긴급 2', '오늘 마감 3', '구매'], 0);

  const docs = [
    ['Bad', '긴급', '오늘 18:00 마감', '서버 증설 구매요청의 건', '정민수 팀장 · 개발본부', 'PR-2611-0128', '48,500,000'],
    ['Warn', '일반', '11/27 마감', '2026년 4분기 소모품 구매', '박지후 사원 · 구매팀', 'PR-2611-0127', '3,260,000'],
    ['Warn', '일반', '11/28 마감', '협력사 단가계약 갱신', '이도윤 대리 · 구매팀', 'PR-2611-0124', '—'],
  ];
  for (const d of docs) {
    const card = box('Approval Card', { gap: 10, p: 14, r: 14, fill: 'Surface/Card', stroke: 'Line/Default' });
    add(c, card, { fx: true });
    const top = box('top', { dir: 'HORIZONTAL', justify: 'SPACE_BETWEEN', align: 'CENTER' }); add(card, top, { fx: true });
    add(top, badge(d[0], d[1]));
    add(top, await txt(d[2], 'Caption/Medium', d[0] === 'Bad' ? 'Status/Bad' : 'Text/Faint'));
    add(card, await txt(d[3], 'Heading/H2'));
    const meta = box('meta', { dir: 'HORIZONTAL', justify: 'SPACE_BETWEEN', align: 'MAX' }); add(card, meta, { fx: true });
    const l = box('who', { gap: 0 }); add(meta, l);
    add(l, await txt(d[4], 'Caption/Regular', 'Text/Muted')); add(l, await txt(d[5], 'Caption/Regular', 'Text/Muted'));
    add(meta, await txt(d[6], 'Number/Large'));
    const act = box('Actions', { dir: 'HORIZONTAL', gap: 8 }); add(card, act, { fx: true });
    const b1 = button('Secondary', 'Md', '반려'); const b2 = button('Primary', 'Md', '승인');
    add(act, b1, { fx: true }); add(act, b2, { fx: true });
  }
  await tabBar(root, 1);
}

/* ③ 구매요청 조회 */
async function mobileList() {
  const root = await phone('Mobile / Purchase Request List', 940, false);
  await appBar(root, '구매요청 조회', { left: '‹', right: [['⎙']] });
  const c = mContent(root);
  const s = box('Search', { dir: 'HORIZONTAL', gap: 8, px: 14, py: 12, r: 12, fill: 'Surface/Card', stroke: 'Line/Strong', align: 'CENTER' });
  add(c, s, { fx: true });
  add(s, await txt('⌕ 요청명, 문서번호, 요청자', 'Body/Regular', 'Text/Faint'));
  await chipRow(c, ['2026.11 ▾', '부서 ▾', '상태 ▾', '내 요청'], 0);
  const sum = box('Summary', { dir: 'HORIZONTAL', justify: 'SPACE_BETWEEN' }); add(c, sum, { fx: true });
  add(sum, await txt('총 128건', 'Body/Bold', 'Brand/Blue')); add(sum, await txt('최신순 ▾', 'Caption/Regular', 'Text/Muted'));
  const data = [
    ['PR-2611-0128', 'Info', '결재중', '서버 증설 구매요청', '정민수 · 개발본부', '2026-11-26', '48,500,000원'],
    ['PR-2611-0127', 'Info', '결재중', '4분기 소모품 구매', '박지후 · 구매팀', '2026-11-25', '3,260,000원'],
    ['PR-2611-0124', 'OK', '승인', '협력사 단가계약 갱신', '이도윤 · 구매팀', '2026-11-24', '—'],
    ['PR-2611-0118', 'Bad', '반려', '생산설비 부품 교체', '강태오 · 생산본부', '2026-11-21', '27,400,000원'],
  ];
  for (const d of data) {
    const card = box('PR Card', { gap: 8, p: 14, r: 14, fill: 'Surface/Card', stroke: 'Line/Default' });
    add(c, card, { fx: true });
    const top = box('top', { dir: 'HORIZONTAL', justify: 'SPACE_BETWEEN', align: 'CENTER' }); add(card, top, { fx: true });
    add(top, await txt(d[0], 'Number/Strong', 'Brand/Blue')); add(top, badge(d[1], d[2]));
    add(card, await txt(d[3], 'Heading/H2'));
    await kv(card, '요청자', d[4], false); await kv(card, '요청일', d[5], false); await kv(card, '금액', d[6], true);
  }
  const fab = box('FAB', { dir: 'HORIZONTAL', px: 20, py: 13, r: 25, fill: 'Brand/Blue', align: 'CENTER' });
  root.appendChild(fab);
  safe(() => { fab.layoutPositioning = 'ABSOLUTE'; fab.x = 218; fab.y = 690; });
  add(fab, await txt('＋ 구매요청', 'Body/Bold', 'Text/On Dark'));
  await tabBar(root, 2);
}

/* ④ 구매요청 등록 */
async function mobileForm() {
  const root = await phone('Mobile / Purchase Request Form', 1410, false);
  await appBar(root, '구매요청 등록', { left: '×', right: [['임시저장', 'Brand/Blue']] });
  const prog = box('Progress', { gap: 8, px: 16, py: 12, fill: 'Surface/Card', stroke: 'Line/Default' });
  prog.strokeTopWeight = 0; prog.strokeLeftWeight = 0; prog.strokeRightWeight = 0; prog.strokeBottomWeight = 1;
  add(root, prog, { fx: true });
  const pt = box('title', { dir: 'HORIZONTAL', justify: 'SPACE_BETWEEN' }); add(prog, pt, { fx: true });
  add(pt, await txt('2 / 4 단계 · 품목 입력', 'Caption/Medium', 'Text/Muted')); add(pt, await txt('PR-2611-0129', 'Caption/Regular', 'Text/Faint'));
  const track = box('track', { dir: 'HORIZONTAL', h: 5, r: 3, fill: 'Status/Gray BG' }); add(prog, track, { fx: true });
  const fillBar = rect('fill', 180, 5, 'Brand/Blue', 3); track.appendChild(fillBar);
  safe(() => { fillBar.layoutPositioning = 'ABSOLUTE'; fillBar.x = 0; fillBar.y = 0; });

  const c = mContent(root);
  add(c, field('요청명 *', '2026년 4분기 서버 증설', false), { fx: true });
  add(c, field('구매 유형 *', '일반 구매  ▾', false), { fx: true });
  add(c, field('희망 납기일 *', '2026-12-20', false), { fx: true });
  add(c, field('요청부서 / 요청자', '구매팀 · 김서연 과장', true), { fx: true });
  add(c, await txt('구매 품목 (3)', 'Heading/H2'));
  for (const it of [['랙마운트 서버 2U', '39,200,000', 'SVR-2U-0412 · ㈜한결테크', '수량 4 × 9,800,000'], ['L3 스위치 48포트 10GbE', '6,800,000', 'NET-SW-2410 · 대성정보통신', '수량 2 × 3,400,000']]) {
    const card = box('Item Card', { gap: 4, p: 14, r: 14, fill: 'Surface/Card', stroke: 'Line/Default' });
    add(c, card, { fx: true });
    const t = box('title', { dir: 'HORIZONTAL', justify: 'SPACE_BETWEEN' }); add(card, t, { fx: true });
    add(t, await txt(it[0], 'Body/Bold')); add(t, await txt(it[1], 'Number/Strong'));
    add(card, await txt(it[2], 'Caption/Small', 'Text/Faint')); add(card, await txt(it[3], 'Caption/Regular', 'Text/Muted'));
  }
  const addBtn = box('Add Item', { dir: 'HORIZONTAL', py: 13, r: 12, align: 'CENTER', justify: 'CENTER', fill: 'Brand/Blue 50', stroke: 'Line/Strong' });
  safe(() => { addBtn.dashPattern = [6, 4]; });
  add(c, addBtn, { fx: true });
  add(addBtn, await txt('＋ 품목 추가', 'Body/Bold', 'Brand/Blue'));

  const bb = box('Bottom Bar', { gap: 10, px: 16, py: 12, fill: 'Surface/Card', stroke: 'Line/Default' });
  bb.strokeTopWeight = 1; bb.strokeLeftWeight = 0; bb.strokeRightWeight = 0; bb.strokeBottomWeight = 0;
  add(root, bb, { fx: true });
  const tot = box('Total', { dir: 'HORIZONTAL', justify: 'SPACE_BETWEEN', align: 'CENTER' }); add(bb, tot, { fx: true });
  add(tot, await txt('합계 (VAT 포함)', 'Caption/Regular', 'Text/Muted')); add(tot, await txt('53,405,000원', 'Number/Large', 'Brand/Blue'));
  const bs = box('Buttons', { dir: 'HORIZONTAL', gap: 8 }); add(bb, bs, { fx: true });
  const b1 = button('Secondary', 'Md', '이전'); const b2 = button('Primary', 'Md', '다음 · 첨부/결재선');
  add(bs, b1, { fx: true }); add(bs, b2, { fx: true });
}

/* ───────────────────────── Main ───────────────────────── */
let MARKER = null;
function setMarker(msg) {
  try {
    if (!MARKER) {
      MARKER = figma.createText();
      MARKER.name = 'ONE ERP Builder — 상태';
      MARKER.fontName = { family: 'Inter', style: 'Regular' };
      MARKER.fontSize = 24;
      MARKER.x = 0; MARKER.y = -120;
      PAGES.ds.appendChild(MARKER);
    }
    MARKER.characters = msg;
  } catch (e) { /* 표시 실패는 무시 */ }
}

(async () => {
  try {
    figma.notify('ONE ERP Builder 시작…', { timeout: 4000 });
    await figma.loadFontAsync({ family: 'Inter', style: 'Regular' });
    PAGES.ds = figma.currentPage;
    setMarker('▶ ONE ERP Builder 실행 중… (끝나면 이 글자는 사라집니다)');
    await loadFonts();
    await setupPages();
    // 변수/스타일 생성이 실패해도 색·글자는 직접 값으로 대체되어 화면은 계속 만들어진다.
    await step('Variables', async () => { createVariables(); });
    await step('Text styles', async () => { createTextStyles(); });

    // 노드는 "현재 페이지"에 만들어진다. combineAsVariants 등이 같은 페이지를 요구하므로
    // 각 단계마다 해당 페이지로 먼저 이동한다.
    await figma.setCurrentPageAsync(PAGES.ds);
    await step('01 Design System', buildDesignSystem);

    await figma.setCurrentPageAsync(PAGES.comp);
    await step('02 Components', buildComponents);

    await figma.setCurrentPageAsync(PAGES.scr);
    await step('03 Screen / Dashboard', screenDashboard);
    await step('03 Screen / List', screenList);
    await step('03 Screen / Form', screenForm);
    await figma.setCurrentPageAsync(PAGES.mob);
    await step('04 Mobile / Home', mobileHome);
    await step('04 Mobile / Approval', mobileApproval);
    await step('04 Mobile / List', mobileList);
    await step('04 Mobile / Form', mobileForm);
    await step('Labels', async () => {
      const lb = async (text, x, y) => {
        const t = await txt(text, 'Heading/H1', 'Text/Muted');
        t.x = x; t.y = y; PAGES.scr.appendChild(t);
      };
      await lb('PC — 대시보드', 0, -48);
      await lb('PC — 구매요청 조회', 1700, -48);
      await lb('PC — 구매요청 등록', 3400, -48);
      await lb('Mobile — 홈 / 결재함 / 구매요청 조회 / 구매요청 등록', 0, 1840);
    });
    safe(() => figma.viewport.scrollAndZoomIntoView(PAGES.scr.children));

    if (FAILED === 0) {
      try { if (MARKER) MARKER.remove(); } catch (e) { /* 무시 */ }
    } else {
      setMarker('⚠ 일부 단계 실패(' + FAILED + '건) — 아래 Plugin Log 확인');
    }
    if (FAILED > 0) {
      await showLog();
      figma.closePlugin('일부 단계 실패(' + FAILED + '건) — 01 Design System 페이지 왼쪽의 Plugin Log를 확인하세요.');
    } else {
      figma.closePlugin('ONE ERP 시안 생성 완료 — 3개 페이지(Design System / Components / Screens) — PC 3종 + 모바일 4종');
    }
  } catch (e) {
    console.error(e);
    LOG.push('FATAL ' + (e && e.message ? e.message : e));
    setMarker('✗ 오류로 중단: ' + (e && e.message ? e.message : e));
    try { await showLog(); } catch (e2) { /* 무시 */ }
    figma.closePlugin('오류: ' + (e && e.message ? e.message : e));
  }
})();
