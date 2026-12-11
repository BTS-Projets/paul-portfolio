<script module lang="ts">
  import fitWidth from 'bootstrap-icons/icons/arrows-expand-vertical.svg?raw'
  import external from 'bootstrap-icons/icons/box-arrow-up-right.svg?raw'
  import chevronLeft from 'bootstrap-icons/icons/chevron-left.svg?raw'
  import chevronRight from 'bootstrap-icons/icons/chevron-right.svg?raw'
  import menu from 'bootstrap-icons/icons/list.svg?raw'
  import close from 'bootstrap-icons/icons/x-lg.svg?raw'
  import zoomIn from 'bootstrap-icons/icons/zoom-in.svg?raw'
  import zoomOut from 'bootstrap-icons/icons/zoom-out.svg?raw'

  type IconName =
    'external' | 'menu' | 'close' | 'zoom-in' | 'zoom-out' | 'chevron-left' | 'chevron-right' | 'fit-width'

  function extractSvgBody(svg: string): string {
    return svg.replace(/^<svg[^>]*>|<\/svg>$/g, '').trim()
  }

  const icons: Record<IconName, string> = {
    external: extractSvgBody(external),
    menu: extractSvgBody(menu),
    close: extractSvgBody(close),
    'zoom-in': extractSvgBody(zoomIn),
    'zoom-out': extractSvgBody(zoomOut),
    'chevron-left': extractSvgBody(chevronLeft),
    'chevron-right': extractSvgBody(chevronRight),
    'fit-width': extractSvgBody(fitWidth),
  }
</script>

<script lang="ts">
  let { name }: { name: IconName } = $props()
</script>

<svg class="icon" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
  {@html icons[name]}
</svg>
