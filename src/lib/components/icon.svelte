<script module lang="ts">
  import arrowUp from 'bootstrap-icons/icons/arrow-up.svg?raw'
  import fitWidth from 'bootstrap-icons/icons/arrows-expand-vertical.svg?raw'
  import external from 'bootstrap-icons/icons/box-arrow-up-right.svg?raw'
  import briefcase from 'bootstrap-icons/icons/briefcase.svg?raw'
  import chevronLeft from 'bootstrap-icons/icons/chevron-left.svg?raw'
  import chevronRight from 'bootstrap-icons/icons/chevron-right.svg?raw'
  import code from 'bootstrap-icons/icons/code-slash.svg?raw'
  import mail from 'bootstrap-icons/icons/envelope.svg?raw'
  import pdf from 'bootstrap-icons/icons/file-earmark-pdf.svg?raw'
  import github from 'bootstrap-icons/icons/github.svg?raw'
  import home from 'bootstrap-icons/icons/house.svg?raw'
  import linkedin from 'bootstrap-icons/icons/linkedin.svg?raw'
  import menu from 'bootstrap-icons/icons/list.svg?raw'
  import education from 'bootstrap-icons/icons/mortarboard.svg?raw'
  import watch from 'bootstrap-icons/icons/newspaper.svg?raw'
  import person from 'bootstrap-icons/icons/person.svg?raw'
  import play from 'bootstrap-icons/icons/play-fill.svg?raw'
  import close from 'bootstrap-icons/icons/x-lg.svg?raw'
  import zoomIn from 'bootstrap-icons/icons/zoom-in.svg?raw'
  import zoomOut from 'bootstrap-icons/icons/zoom-out.svg?raw'

  type IconName =
    | 'external'
    | 'menu'
    | 'close'
    | 'zoom-in'
    | 'zoom-out'
    | 'chevron-left'
    | 'chevron-right'
    | 'fit-width'
    | 'pdf'
    | 'mail'
    | 'github'
    | 'linkedin'
    | 'arrow-up'
    | 'home'
    | 'person'
    | 'education'
    | 'code'
    | 'briefcase'
    | 'watch'
    | 'play'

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
    pdf: extractSvgBody(pdf),
    mail: extractSvgBody(mail),
    github: extractSvgBody(github),
    linkedin: extractSvgBody(linkedin),
    'arrow-up': extractSvgBody(arrowUp),
    home: extractSvgBody(home),
    person: extractSvgBody(person),
    education: extractSvgBody(education),
    code: extractSvgBody(code),
    briefcase: extractSvgBody(briefcase),
    watch: extractSvgBody(watch),
    play: extractSvgBody(play),
  }
</script>

<script lang="ts">
  let { name }: { name: IconName } = $props()
</script>

<svg class="icon" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
  {@html icons[name]}
</svg>
