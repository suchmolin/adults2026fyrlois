/**
 * Ritmo responsive alineado con landing2026fyrlois (px-4 → sm:px-6 → lg:px-10),
 * con un paso extra en xl/2xl para monitores grandes.
 * Usar en header, secciones y footers de esta landing.
 */
export const landingOverflow = 'overflow-x-hidden'

/** Padding horizontal estándar de secciones (hero, CTA, etc.). */
export const landingSectionHx =
  'px-4 sm:px-6 lg:px-10 xl:px-12 2xl:px-14'

/** Padding típico del header en landing (+ xl/2xl). */
export const landingHeaderPad =
  'px-4 pt-4 pb-3 sm:px-6 sm:pt-5 sm:pb-4 lg:px-10 lg:pt-6 xl:px-12 2xl:px-14'

/** Fila del header: flex + ancho máximo. */
export const landingMaxWidthInner =
  'mx-auto flex w-full min-w-0 max-w-[120rem]'

/** Interior de sección: ancho máximo sin forzar flex (el hijo define layout). */
export const landingMaxWidthBox =
  'mx-auto w-full min-w-0 max-w-[120rem]'

/** Vertical típico de bloques de contenido (p. ej. ClassesCta en landing). */
export const landingSectionY =
  'py-12 sm:py-16 lg:py-20'
