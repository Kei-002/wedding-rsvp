import './flowers.css'

/** Expand the local SVG symbols so each repeated petal gets its own stroke. */
function prepareDrawing(source: string) {
  const doc = new DOMParser().parseFromString(source, 'image/svg+xml')
  const svg = doc.documentElement
  if (svg.localName !== 'svg') throw new Error('Invalid flower illustration')
  for (const instance of Array.from(svg.querySelectorAll('use'))) {
    const shape = doc.getElementById(instance.getAttribute('href')!.slice(1))!
    const copy = shape.cloneNode(true) as Element
    copy.removeAttribute('id')
    copy.setAttribute('transform', instance.getAttribute('transform') ?? '')
    instance.replaceWith(copy)
  }
  svg.querySelector('defs')?.remove()
  svg.setAttribute('stroke', 'currentColor')
  const lines = svg.querySelectorAll('path, circle, ellipse')
  lines.forEach((line, index) => {
    line.setAttribute('pathLength', '1')
    // Overlap strokes so fine details finish as the main contours close.
    const start = (0.54 * index / lines.length).toFixed(3)
    line.setAttribute('style', '--start: ' + start)
  })
  return svg
}

export function animateFlowers() {
  const frames = new Set<HTMLElement>()
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  const compact = matchMedia('(max-width: 760px), (pointer: coarse)')
  const nearby = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const frame = entry.target as HTMLElement
      if (entry.isIntersecting) frames.add(frame)
      else {
        frames.delete(frame)
        frame.classList.remove('swaying')
        frame.style.setProperty('--progress', motion.matches || entry.boundingClientRect.bottom <= 0 ? '1' : '0')
      }
    }
    schedule()
  }, { rootMargin: '150px 0px' })
  let scheduled = false

  function update() {
    scheduled = false
    const remaining = Math.max(0, document.documentElement.scrollHeight - innerHeight - scrollY)
    // Read geometry before updating SVG styles to avoid repeated layout work.
    const positions = Array.from(frames, frame => ({ frame, rect: frame.getBoundingClientRect() }))
    for (const { frame, rect } of positions) {
      const { top, height } = rect
      const travel = Math.min((innerHeight + height) * .43, Math.max(1, innerHeight - top + remaining))
      const progress = motion.matches ? 1 : Math.min(1, Math.max(0, (innerHeight - top) / travel))
      // Each change repaints every stroke in this flower. Bound the number of
      // distinct paints on phones while retaining reversible scroll progress.
      frame.classList.toggle('swaying', !motion.matches && progress === 1 && rect.bottom > 0 && top < innerHeight)
      const value = compact.matches ? String(Math.round(progress * 32) / 32) : progress.toFixed(3)
      if (frame.style.getPropertyValue('--progress') !== value) {
        frame.style.setProperty('--progress', value)
      }
    }
  }

  function schedule() {
    if (!frames.size) return
    if (!scheduled) requestAnimationFrame(update)
    scheduled = true
  }
  window.addEventListener('scroll', schedule, { passive: true })
  window.addEventListener('resize', schedule)
  motion.addEventListener('change', schedule)
  new ResizeObserver(schedule).observe(document.body)

  const drawings = new Map<string, Promise<Element>>()
  document.querySelectorAll<HTMLElement>('.invitation section :is(.line-bloom,.section-spray)').forEach(async frame => {
    const name = getComputedStyle(frame).getPropertyValue('--flower').trim() || 'peony'
    const suffix = name === 'peony' ? '' : '-' + name
    try {
      if (!drawings.has(name)) {
        drawings.set(name, fetch('/assets/floral-line' + suffix + '.svg')
          .then(response => response.text()).then(prepareDrawing))
      }
      const drawing = await drawings.get(name)!
      frame.replaceChildren(drawing.cloneNode(true))
      frame.classList.add('line-drawing')
      nearby.observe(frame)
      schedule()
    } catch {
      // Leave the original CSS mask in place if the drawing cannot load.
    }
  })
}
