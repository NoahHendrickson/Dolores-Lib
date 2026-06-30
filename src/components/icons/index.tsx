import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement>

function IconBase({ children, ...props }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      focusable="false"
      height="1em"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 24 24"
      width="1em"
      {...props}
    >
      {children}
    </svg>
  )
}

function CaretDown(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="m6 9 6 6 6-6" />
    </IconBase>
  )
}

function CaretRight(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="m9 18 6-6-6-6" />
    </IconBase>
  )
}

function Check(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="m20 6-11 11-5-5" />
    </IconBase>
  )
}

function Palette(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M12 22a10 10 0 1 1 10-10 3 3 0 0 1-3 3h-2.2a2 2 0 0 0-1.8 2.9l.2.4A2.6 2.6 0 0 1 12.8 22H12Z" />
      <circle cx="7.5" cy="10.5" r=".75" fill="currentColor" stroke="none" />
      <circle cx="10.5" cy="7.5" r=".75" fill="currentColor" stroke="none" />
      <circle cx="15" cy="8" r=".75" fill="currentColor" stroke="none" />
    </IconBase>
  )
}

function Plus(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </IconBase>
  )
}

function Sparkle(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" />
      <path d="m5 15 .8 2.2L8 18l-2.2.8L5 21l-.8-2.2L2 18l2.2-.8L5 15Z" />
    </IconBase>
  )
}

function X(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </IconBase>
  )
}

export { CaretDown, CaretRight, Check, Palette, Plus, Sparkle, X }
export type { IconProps }
