import { cva } from 'class-variance-authority'

const badgeVariants = cva(
  'group/badge inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden whitespace-nowrap ring-1 ring-inset transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&>svg]:pointer-events-none [&>svg]:size-3! [&>svg]:stroke-[2.25px]',
  {
    variants: {
      variant: {
        default:
          'rounded-full bg-utility-brand-50 px-2 py-0.5 text-xs font-medium text-utility-brand-700 ring-utility-brand-200 [a]:hover:bg-utility-brand-100',
        secondary:
          'rounded-full bg-utility-neutral-50 px-2 py-0.5 text-xs font-medium text-utility-neutral-700 ring-utility-neutral-200 [a]:hover:bg-utility-neutral-100',
        destructive:
          'rounded-full bg-utility-red-50 px-2 py-0.5 text-xs font-medium text-utility-red-700 ring-utility-red-200 [a]:hover:bg-utility-red-100',
        outline:
          'rounded-md bg-primary px-2 py-0.5 text-xs font-medium text-secondary shadow-xs ring-primary [a]:hover:bg-primary_hover',
        ghost:
          'rounded-full border-transparent bg-transparent px-2 py-0.5 text-xs font-medium text-tertiary ring-transparent hover:bg-primary_hover hover:text-tertiary_hover',
        link: 'rounded-none p-0 text-brand-secondary underline-offset-4 ring-transparent hover:text-brand-secondary_hover hover:underline',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

export { badgeVariants }
