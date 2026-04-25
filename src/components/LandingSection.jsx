import {
  landingMaxWidthBox,
  landingOverflow,
  landingSectionHx,
  landingSectionY,
} from '../lib/landingLayout.js'

/**
 * Sección con el mismo padding horizontal que landing2026fyrlois (+ xl/2xl).
 * Usa `className` para `py-*` distintos o fondos; `paddedY={false}` si defines el vertical tú mismo.
 */
export function LandingSection({
  children,
  className = '',
  contentClassName = '',
  paddedY = true,
  ...rest
}) {
  return (
    <section
      className={`w-full min-w-0 ${landingOverflow} ${landingSectionHx} ${paddedY ? landingSectionY : ''} ${className}`.trim()}
      {...rest}
    >
      <div className={`${landingMaxWidthBox} ${contentClassName}`.trim()}>
        {children}
      </div>
    </section>
  )
}
