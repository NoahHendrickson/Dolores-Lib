import { cva } from 'class-variance-authority'

import {
  buttonHighlightBefore,
  shadowChunkyPrimary,
  shadowChunkySecondary,
  shadowChunkySecondaryDestructive,
} from '@/styles/shadows'

const buttonCommon = [
  'group relative inline-flex h-max cursor-pointer items-center justify-center whitespace-nowrap outline-brand transition duration-100 ease-linear before:absolute',
  'focus-visible:outline-2 focus-visible:outline-offset-2',
  'data-pressed:translate-y-px active:translate-y-px',
  'in-data-input-wrapper:shadow-xs in-data-input-wrapper:focus:!z-50',
  'in-data-input-wrapper:in-data-leading:-mr-px in-data-input-wrapper:in-data-leading:rounded-r-none in-data-input-wrapper:in-data-leading:before:rounded-r-none',
  'in-data-input-wrapper:in-data-trailing:-ml-px in-data-input-wrapper:in-data-trailing:rounded-l-none in-data-input-wrapper:in-data-trailing:before:rounded-l-none',
  'disabled:cursor-not-allowed disabled:opacity-50 in-data-input-wrapper:disabled:opacity-100',
  '*:data-icon:pointer-events-none *:data-icon:size-5 *:data-icon:shrink-0 *:data-icon:transition-inherit-all',
].join(' ')

const buttonContentShift =
  '*:data-text:-translate-y-[1px] *:data-icon:-translate-y-[1px]'

const buttonVariants = cva(buttonCommon, {
  variants: {
    variant: {
      default: [
        'bg-brand-solid text-white hover:bg-brand-solid_hover data-loading:bg-brand-solid_hover',
        buttonHighlightBefore,
        shadowChunkyPrimary,
        buttonContentShift,
        '*:data-icon:text-white/80 hover:*:data-icon:text-white/90',
      ].join(' '),
      secondary: [
        'bg-secondary text-secondary ring-1 ring-primary ring-inset hover:bg-secondary_hover hover:text-secondary_hover data-loading:bg-secondary_hover',
        shadowChunkySecondary,
        buttonContentShift,
        '*:data-icon:text-fg-tertiary hover:*:data-icon:text-fg-tertiary_hover',
      ].join(' '),
      outline: [
        'bg-secondary text-secondary ring-1 ring-primary ring-inset hover:bg-secondary_hover hover:text-secondary_hover data-loading:bg-secondary_hover',
        shadowChunkySecondary,
        buttonContentShift,
        '*:data-icon:text-fg-tertiary hover:*:data-icon:text-fg-tertiary_hover',
      ].join(' '),
      ghost: [
        'text-tertiary hover:bg-primary_hover hover:text-tertiary_hover data-loading:bg-primary_hover',
        '*:data-icon:text-fg-tertiary hover:*:data-icon:text-fg-tertiary_hover',
      ].join(' '),
      destructive: [
        'bg-error-solid text-white outline-error hover:bg-error-solid_hover data-loading:bg-error-solid_hover',
        buttonHighlightBefore,
        shadowChunkyPrimary,
        buttonContentShift,
        '*:data-icon:text-white/80 hover:*:data-icon:text-white/90',
      ].join(' '),
      'secondary-destructive': [
        'bg-primary text-error-primary ring-1 ring-error_subtle outline-error ring-inset hover:bg-error-primary hover:text-error-primary_hover data-loading:bg-error-primary',
        shadowChunkySecondaryDestructive,
        buttonContentShift,
        '*:data-icon:text-fg-error-primary',
      ].join(' '),
      'tertiary-destructive': [
        'text-error-primary outline-error hover:bg-error-primary hover:text-error-primary_hover data-loading:bg-error-primary',
        '*:data-icon:text-fg-error-primary',
      ].join(' '),
      link: [
        'justify-normal rounded p-0! text-brand-secondary hover:text-brand-secondary_hover',
        '*:data-text:underline *:data-text:decoration-transparent hover:*:data-text:decoration-fg-brand-secondary_alt',
        '*:data-icon:text-fg-brand-primary hover:*:data-icon:text-fg-brand-primary_alt',
      ].join(' '),
      'link-gray': [
        'justify-normal rounded p-0! text-tertiary hover:text-tertiary_hover',
        '*:data-text:underline *:data-text:decoration-transparent hover:*:data-text:decoration-fg-quaternary',
        '*:data-icon:text-fg-tertiary hover:*:data-icon:text-fg-tertiary_hover',
      ].join(' '),
      'link-destructive': [
        'justify-normal rounded p-0! text-error-primary outline-error hover:text-error-primary_hover',
        '*:data-text:underline *:data-text:decoration-transparent *:data-text:underline-offset-2 hover:*:data-text:decoration-current',
        '*:data-icon:text-fg-error-primary',
      ].join(' '),
    },
    size: {
      xs: [
        'gap-1 rounded-lg px-2.5 py-1.5 text-sm font-semibold before:rounded-[7px] data-icon-only:p-2',
        'in-data-input-wrapper:px-3.5 in-data-input-wrapper:py-2.5 in-data-input-wrapper:data-icon-only:p-2.5',
        '*:data-icon:size-4 *:data-icon:stroke-[2.25px]',
      ].join(' '),
      sm: [
        'gap-1 rounded-lg px-3 py-2 text-sm font-semibold before:rounded-[7px] data-icon-only:p-2',
        'in-data-input-wrapper:px-3.5 in-data-input-wrapper:py-2.5 in-data-input-wrapper:data-icon-only:p-2.5',
      ].join(' '),
      default: [
        'gap-1 rounded-lg px-3.5 py-2.5 text-sm font-semibold before:rounded-[7px] data-icon-only:p-2.5',
        'in-data-input-wrapper:gap-1.5 in-data-input-wrapper:px-4 in-data-input-wrapper:text-md in-data-input-wrapper:data-icon-only:p-3',
      ].join(' '),
      lg: [
        'gap-1.5 rounded-lg px-4 py-2.5 text-md font-semibold before:rounded-[7px] data-icon-only:p-3',
      ].join(' '),
      xl: [
        'gap-1.5 rounded-lg px-4.5 py-3 text-md font-semibold before:rounded-[7px] data-icon-only:p-3.5',
      ].join(' '),
      icon: [
        'gap-1 rounded-lg px-3.5 py-2.5 text-sm font-semibold before:rounded-[7px] data-icon-only:p-2.5',
      ].join(' '),
      'icon-xs': [
        'gap-1 rounded-lg px-2.5 py-1.5 text-sm font-semibold before:rounded-[7px] data-icon-only:p-2',
        '*:data-icon:size-4 *:data-icon:stroke-[2.25px]',
      ].join(' '),
      'icon-sm': [
        'gap-1 rounded-lg px-3 py-2 text-sm font-semibold before:rounded-[7px] data-icon-only:p-2',
      ].join(' '),
      'icon-lg': [
        'gap-1.5 rounded-lg px-4 py-2.5 text-md font-semibold before:rounded-[7px] data-icon-only:p-3',
      ].join(' '),
    },
  },
  compoundVariants: [
    {
      variant: ['link', 'link-gray', 'link-destructive'],
      size: 'xs',
      class: 'gap-1 *:data-text:underline-offset-3',
    },
    {
      variant: ['link', 'link-gray', 'link-destructive'],
      size: ['sm', 'default', 'icon', 'icon-xs', 'icon-sm'],
      class: 'gap-1 *:data-text:underline-offset-3',
    },
    {
      variant: ['link', 'link-gray', 'link-destructive'],
      size: ['lg', 'xl', 'icon-lg'],
      class: 'gap-1.5 *:data-text:underline-offset-4',
    },
  ],
  defaultVariants: {
    variant: 'default',
    size: 'xs',
  },
})

export { buttonVariants }
