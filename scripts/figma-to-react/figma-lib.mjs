// convert.mjs(부품 하나)와 convert-page.mjs(페이지 전체)가 함께 쓰는 Figma 값 정리 코드

export const hex = ({ r, g, b, a = 1 }, opacity = 1) =>
  '#' + [r, g, b, a * opacity].map(v => Math.round(v * 255).toString(16).padStart(2, '0')).join('').replace(/ff$/, '')

const paint = p => p.type === 'SOLID'
  ? hex(p.color, p.opacity)
  : { type: p.type, handles: p.gradientHandlePositions, stops: p.gradientStops?.map(s => [hex(s.color), s.position]) }
const paints = list => list?.filter(p => p.visible !== false).map(paint)

/* 코드 생성에 필요한 값만 추린다. parent는 위치(at)를 계산할 때만 쓴다. */
export function simplify(n, parent) {
  if (n.visible === false) return null
  const box = n.absoluteBoundingBox
  const pbox = parent?.absoluteBoundingBox
  const out = {
    name: n.name,
    type: n.type,
    size: box && [Math.round(box.width), Math.round(box.height)],
    // 부모에 자동 배치가 없으면 자식의 위치는 값으로만 알 수 있다
    at: box && pbox && !parent.layoutMode ? [Math.round(box.x - pbox.x), Math.round(box.y - pbox.y)] : undefined,
    fills: paints(n.fills),
    strokes: paints(n.strokes),
    strokeWeight: n.strokes?.length ? n.strokeWeight : undefined,
    radius: n.cornerRadius,
    layout: n.layoutMode,
    padding: n.layoutMode && [n.paddingTop, n.paddingRight, n.paddingBottom, n.paddingLeft].map(v => v ?? 0),
    gap: n.itemSpacing,
    opacity: n.opacity,
    effects: n.effects?.filter(e => e.visible !== false).map(e => ({
      type: e.type, color: e.color && hex(e.color), offset: e.offset, blur: e.radius, spread: e.spread,
    })),
    text: n.characters,
    font: n.style && { size: n.style.fontSize, weight: n.style.fontWeight, lineHeight: Math.round(n.style.lineHeightPx) },
    asset: n.__asset, // 페이지 변환이 따로 받아 둔 그림 파일 (AI는 이 파일을 <img>로 넣는다)
    children: n.children?.map(c => simplify(c, n)).filter(Boolean),
  }
  return Object.fromEntries(Object.entries(out).filter(([, v]) => v !== undefined && !(Array.isArray(v) && !v.length)))
}

/* 한 번에 AI에게 맡길 수 있는 최대 크기(글자 수) */
export const MAX_DESIGN_CHARS = 60_000
