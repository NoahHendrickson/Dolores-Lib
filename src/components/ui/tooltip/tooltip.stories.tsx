import type { Meta, StoryObj } from '@storybook/react-vite'
import { Tooltip as BaseTooltip } from '@base-ui/react/tooltip'

import { cn } from '@/lib/utils'

import { Button } from '../button'
import { TooltipProvider, Tooltip, TooltipTrigger } from './tooltip'

type Args = {
  title: string
  description?: string
  arrow?: boolean
  delay?: number
  placement?:
    | 'top'
    | 'bottom'
    | 'left'
    | 'right'
    | 'top start'
    | 'top end'
    | 'bottom start'
    | 'bottom end'
  isDisabled?: boolean
}

function mapPlacement(placement: Args['placement']) {
  switch (placement) {
    case 'bottom':
    case 'bottom start':
    case 'bottom end':
      return { side: 'bottom' as const, align: placement.endsWith('start') ? ('start' as const) : placement.endsWith('end') ? ('end' as const) : ('center' as const) }
    case 'left':
      return { side: 'left' as const, align: 'center' as const }
    case 'right':
      return { side: 'right' as const, align: 'center' as const }
    case 'top':
    case 'top start':
    case 'top end':
    default:
      return {
        side: 'top' as const,
        align: placement?.endsWith('start')
          ? ('start' as const)
          : placement?.endsWith('end')
            ? ('end' as const)
            : ('center' as const),
      }
  }
}

function StoryTooltipContent({
  title,
  description,
  arrow = true,
  placement = 'top',
}: Pick<Args, 'title' | 'description' | 'arrow' | 'placement'>) {
  const { side, align } = mapPlacement(placement)

  return (
    <BaseTooltip.Portal>
      <BaseTooltip.Positioner side={side} align={align} sideOffset={4}>
        <BaseTooltip.Popup
          data-slot="tooltip-content"
          role="tooltip"
          className={cn(
            'bg-primary text-primary-foreground z-50 flex w-fit max-w-xs flex-col gap-1 rounded-md px-3 py-1.5 text-xs text-balance transition data-[ending-style]:scale-95 data-[ending-style]:opacity-0 data-[starting-style]:scale-95 data-[starting-style]:opacity-0',
            description ? 'py-3' : undefined,
          )}
        >
          <span className="font-semibold">{title}</span>
          {description ? (
            <span className="text-tooltip-supporting-text font-medium">{description}</span>
          ) : null}
          {arrow ? <BaseTooltip.Arrow className="fill-primary" /> : null}
        </BaseTooltip.Popup>
      </BaseTooltip.Positioner>
    </BaseTooltip.Portal>
  )
}

const meta: Meta<Args> = {
  title: 'Base/Tooltip/Tooltip',
  component: Tooltip as never,
  tags: ['autodocs'],
  argTypes: {
    title: { control: 'text' },
    description: { control: 'text' },
    arrow: { control: 'boolean' },
    delay: { control: 'number' },
    placement: {
      control: 'select',
      options: [
        'top',
        'bottom',
        'left',
        'right',
        'top start',
        'top end',
        'bottom start',
        'bottom end',
      ],
    },
    isDisabled: { control: 'boolean' },
  },
  args: {
    title: 'Tooltip title',
    description: 'A short helpful description.',
    arrow: true,
    placement: 'top',
    delay: 200,
  },
  render: (args) => (
    <TooltipProvider delay={args.delay}>
      <div className="grid place-items-center py-12">
        <Tooltip disabled={args.isDisabled}>
          <TooltipTrigger render={<Button variant="secondary">Hover me</Button>} />
          <StoryTooltipContent
            title={args.title}
            description={args.description}
            arrow={args.arrow}
            placement={args.placement}
          />
        </Tooltip>
      </div>
    </TooltipProvider>
  ),
}

export default meta
type Story = StoryObj<Args>

export const Default: Story = {}
export const NoArrow: Story = { args: { arrow: false } }
export const Bottom: Story = { args: { placement: 'bottom' } }
export const Right: Story = { args: { placement: 'right' } }
export const TitleOnly: Story = { args: { description: undefined } }
