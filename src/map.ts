import type { LatLngTuple } from 'leaflet'

// Cross-origin frames can get a smaller viewport in mobile emulation.
// Measure an isolated frame because Google Maps cannot be inspected directly.
export function setupMap(frame: HTMLIFrameElement, coordinates: string, venue: string) {
  const container = frame.parentElement!
  const observer = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return
    observer.disconnect()
    const probe = document.createElement('iframe')
    probe.sandbox.add('allow-scripts')
    probe.tabIndex = -1
    probe.style.cssText = 'position:absolute;inset:0;opacity:0;pointer-events:none'
    probe.srcdoc = '<script>setTimeout(()=>parent.postMessage(innerWidth,"*"),300)</script>'
    function cleanup() {
      window.removeEventListener('message', measure)
      probe.remove()
    }
    function measure(message: MessageEvent) {
      if (message.source !== probe.contentWindow || typeof message.data !== 'number') return
      const clipped = message.data > 0 && message.data < probe.clientWidth - 2
      cleanup()
      if (clipped) void renderLocalMap()
    }
    window.addEventListener('message', measure)
    container.append(probe)
    window.setTimeout(cleanup, 5000)
  }, { rootMargin: '400px' })
  observer.observe(container)

  async function renderLocalMap() {
    const [L] = await Promise.all([import('leaflet'), import('leaflet/dist/leaflet.css')])
    const center = coordinates.split(',').map(Number) as LatLngTuple
    const surface = document.createElement('div')
    surface.style.cssText = 'height:100%;isolation:isolate'
    surface.setAttribute('aria-label', 'Map showing ' + venue)
    surface.setAttribute('role', 'region')
    frame.replaceWith(surface)
    const map = L.map(surface, { scrollWheelZoom: false, dragging: !L.Browser.mobile }).setView(center, 16)
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map)
    L.circleMarker(center, { radius: 10, color: 'white', weight: 3, fillColor: '#84283a', fillOpacity: 1 })
      .addTo(map).bindTooltip(venue, { permanent: true, direction: 'top', offset: [0, -10] })
    new ResizeObserver(() => map.invalidateSize()).observe(surface)
  }
}
