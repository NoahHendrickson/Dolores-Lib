import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  ArrowLeft,
  ArrowRight,
  CaretDoubleLeft,
  CaretDoubleRight,
  CaretLeft,
  CaretRight,
} from '@phosphor-icons/react'
import { fn } from 'storybook/test'
import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { ButtonGroup } from '@/components/ui/button-group'
import { Input } from '@/components/ui/input'
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { cn } from '@/lib/utils'

const meta = {
  title: 'Application/Pagination',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Pagination components — six page-controls variants (`PaginationPageDefault`, `PaginationPageMinimalCenter`, `PaginationCardDefault`, `PaginationCardMinimal`, `PaginationButtonGroup`, `PaginationCardAdvanced`) plus dot/line indicators. Implemented with Dolores-Lib pagination primitives and layout patterns from dolores-ds.',
      },
    },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

function buildPages(total: number, current: number) {
  if (total <= 7) {
    return Array.from({ length: total }, (_, index) => index + 1)
  }

  const pages: Array<number | 'ellipsis'> = [1]

  if (current > 3) {
    pages.push('ellipsis')
  }

  const start = Math.max(2, current - 1)
  const end = Math.min(total - 1, current + 1)

  for (let page = start; page <= end; page += 1) {
    pages.push(page)
  }

  if (current < total - 2) {
    pages.push('ellipsis')
  }

  pages.push(total)
  return pages
}

function PageNumbers({
  page,
  total,
  onPageChange,
  rounded,
}: {
  page: number
  total: number
  onPageChange: (page: number) => void
  rounded?: boolean
}) {
  return (
    <PaginationContent className="gap-0.5">
      {buildPages(total, page).map((item, index) =>
        item === 'ellipsis' ? (
          <PaginationItem key={`ellipsis-${index}`}>
            <PaginationEllipsis />
          </PaginationItem>
        ) : (
          <PaginationItem key={item}>
            <PaginationLink
              href="#"
              isActive={page === item}
              className={cn(
                'size-9 text-quaternary hover:bg-primary_hover hover:text-secondary',
                rounded ? 'rounded-full' : 'rounded-lg',
                page === item && 'bg-primary_hover text-secondary',
              )}
              onClick={(event) => {
                event.preventDefault()
                onPageChange(item)
              }}
            >
              {item}
            </PaginationLink>
          </PaginationItem>
        ),
      )}
    </PaginationContent>
  )
}

function Stateful({
  Component,
  total = 10,
  ...rest
}: {
  Component: React.ComponentType<{
    page: number
    total: number
    onPageChange: (page: number) => void
  }>
  total?: number
} & Record<string, unknown>) {
  const [page, setPage] = useState(1)
  return <Component page={page} total={total} onPageChange={setPage} {...rest} />
}

function PaginationPageDefault({
  page,
  total,
  onPageChange,
}: {
  page: number
  total: number
  onPageChange: (page: number) => void
}) {
  return (
    <Pagination className="flex w-full items-center justify-between gap-3 border-t border-secondary pt-4 md:pt-5">
      <div className="hidden flex-1 justify-start md:flex">
        <Button
          variant="link-gray"
          size="xs"
          disabled={page === 1}
          onClick={() => onPageChange(Math.max(1, page - 1))}
        >
          <ArrowLeft data-icon="inline-start" />
          Previous
        </Button>
      </div>

      <Button
        variant="secondary"
        size="xs"
        className="md:hidden"
        disabled={page === 1}
        onClick={() => onPageChange(Math.max(1, page - 1))}
        aria-label="Go to previous page"
      >
        <ArrowLeft />
      </Button>

      <div className="hidden md:flex">
        <PageNumbers page={page} total={total} onPageChange={onPageChange} />
      </div>
      <div className="flex justify-center text-sm whitespace-pre text-fg-secondary md:hidden">
        Page <span className="font-medium">{page}</span> of <span className="font-medium">{total}</span>
      </div>

      <div className="hidden flex-1 justify-end md:flex">
        <Button
          variant="link-gray"
          size="xs"
          disabled={page === total}
          onClick={() => onPageChange(Math.min(total, page + 1))}
        >
          Next
          <ArrowRight data-icon="inline-end" />
        </Button>
      </div>

      <Button
        variant="secondary"
        size="xs"
        className="md:hidden"
        disabled={page === total}
        onClick={() => onPageChange(Math.min(total, page + 1))}
        aria-label="Go to next page"
      >
        <ArrowRight />
      </Button>
    </Pagination>
  )
}

function PaginationPageMinimalCenter({
  page,
  total,
  onPageChange,
}: {
  page: number
  total: number
  onPageChange: (page: number) => void
}) {
  return (
    <Pagination className="flex w-full items-center justify-between gap-3 border-t border-secondary pt-4 md:pt-5">
      <div className="flex flex-1 justify-start">
        <Button
          variant="secondary"
          size="xs"
          disabled={page === 1}
          onClick={() => onPageChange(Math.max(1, page - 1))}
        >
          <ArrowLeft data-icon="inline-start" />
          Previous
        </Button>
      </div>

      <div className="hidden md:flex">
        <PageNumbers page={page} total={total} onPageChange={onPageChange} />
      </div>
      <div className="flex justify-center text-sm whitespace-pre text-fg-secondary md:hidden">
        Page <span className="font-medium">{page}</span> of <span className="font-medium">{total}</span>
      </div>

      <div className="flex flex-1 justify-end">
        <Button
          variant="secondary"
          size="xs"
          disabled={page === total}
          onClick={() => onPageChange(Math.min(total, page + 1))}
        >
          Next
          <ArrowRight data-icon="inline-end" />
        </Button>
      </div>
    </Pagination>
  )
}

function PaginationCardDefault({
  page,
  total,
  onPageChange,
}: {
  page: number
  total: number
  onPageChange: (page: number) => void
}) {
  return (
    <Pagination className="flex w-full items-center justify-between gap-3 border-t border-secondary px-4 py-3 md:px-6 md:pt-3 md:pb-4">
      <div className="flex flex-1 justify-start">
        <Button
          variant="secondary"
          size="xs"
          disabled={page === 1}
          onClick={() => onPageChange(Math.max(1, page - 1))}
        >
          <ArrowLeft data-icon="inline-start" />
          Previous
        </Button>
      </div>

      <div className="hidden md:flex">
        <PageNumbers page={page} total={total} onPageChange={onPageChange} />
      </div>
      <div className="flex justify-center text-sm whitespace-pre text-fg-secondary md:hidden">
        Page <span className="font-medium">{page}</span> of <span className="font-medium">{total}</span>
      </div>

      <div className="flex flex-1 justify-end">
        <Button
          variant="secondary"
          size="xs"
          disabled={page === total}
          onClick={() => onPageChange(Math.min(total, page + 1))}
        >
          Next
          <ArrowRight data-icon="inline-end" />
        </Button>
      </div>
    </Pagination>
  )
}

function PaginationCardMinimal({
  page,
  total,
  pageSize,
  onPageChange,
  onPageSizeChange,
}: {
  page: number
  total: number
  pageSize: number
  onPageChange: (page: number) => void
  onPageSizeChange: (pageSize: number) => void
}) {
  return (
    <div className="border-t border-secondary px-4 py-3 md:px-6 md:pt-3 md:pb-4">
      <nav aria-label="Pagination" className="flex items-center justify-between md:hidden">
        <Button
          variant="secondary"
          size="xs"
          disabled={page === 1}
          onClick={() => onPageChange(Math.max(1, page - 1))}
          aria-label="Go to previous page"
        >
          <ArrowLeft />
        </Button>
        <span className="text-sm text-fg-secondary">
          Page <span className="font-medium">{page}</span> of <span className="font-medium">{total}</span>
        </span>
        <Button
          variant="secondary"
          size="xs"
          disabled={page === total}
          onClick={() => onPageChange(Math.min(total, page + 1))}
          aria-label="Go to next page"
        >
          <ArrowRight />
        </Button>
      </nav>

      <nav aria-label="Pagination" className="hidden items-center justify-between gap-3 md:flex">
        <Button
          variant="secondary"
          size="xs"
          disabled={page === 1}
          onClick={() => onPageChange(Math.max(1, page - 1))}
        >
          Previous
        </Button>
        <div className="ml-auto flex items-center gap-3">
          <span className="text-sm font-medium text-fg-secondary">
            Page {page} of {total}
          </span>
          <Select
            value={String(pageSize)}
            onValueChange={(value) => onPageSizeChange(Number(value))}
            items={[
              { value: '10', label: '10 per page' },
              { value: '25', label: '25 per page' },
              { value: '50', label: '50 per page' },
              { value: '100', label: '100 per page' },
            ]}
          >
            <SelectTrigger aria-label="Page Size" size="sm" className="min-w-24">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="10">10</SelectItem>
              <SelectItem value="25">25</SelectItem>
              <SelectItem value="50">50</SelectItem>
              <SelectItem value="100">100</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Button
          variant="secondary"
          size="xs"
          disabled={page === total}
          onClick={() => onPageChange(Math.min(total, page + 1))}
        >
          Next
        </Button>
      </nav>
    </div>
  )
}

function PaginationButtonGroup({
  page,
  total,
  onPageChange,
}: {
  page: number
  total: number
  onPageChange: (page: number) => void
}) {
  return (
    <div className="flex border-t border-secondary px-4 py-3 md:px-6 md:pt-3 md:pb-4">
      <ButtonGroup>
        <Button
          variant="secondary"
          size="xs"
          disabled={page === 1}
          onClick={() => onPageChange(Math.max(1, page - 1))}
        >
          <ArrowLeft data-icon="inline-start" />
          Previous
        </Button>
        {buildPages(total, page).map((item, index) =>
          item === 'ellipsis' ? (
            <Button key={`ellipsis-${index}`} variant="secondary" size="xs" className="pointer-events-none size-9">
              &#8230;
            </Button>
          ) : (
            <Button
              key={item}
              variant={page === item ? 'default' : 'secondary'}
              size="xs"
              className="size-9"
              onClick={() => onPageChange(item)}
            >
              {item}
            </Button>
          ),
        )}
        <Button
          variant="secondary"
          size="xs"
          disabled={page === total}
          onClick={() => onPageChange(Math.min(total, page + 1))}
        >
          Next
          <ArrowRight data-icon="inline-end" />
        </Button>
      </ButtonGroup>
    </div>
  )
}

function PaginationCardAdvanced({
  page,
  total,
  pageSize,
  onPageChange,
  onPageSizeChange,
}: {
  page: number
  total: number
  pageSize: number
  onPageChange: (page: number) => void
  onPageSizeChange: (pageSize: number) => void
}) {
  return (
    <div className="border-t border-secondary px-4 py-3 md:px-6 md:pt-3 md:pb-4">
      <Pagination className="flex items-center gap-3">
        <div className="hidden items-center gap-2 text-sm font-medium whitespace-nowrap text-fg-secondary md:flex">
          Page
          <Input
            aria-label="Page"
            value={String(page)}
            className="field-sizing-content min-w-9 text-center"
            onChange={(event) => onPageChange(Number(event.target.value) || 1)}
          />
          of {total}
        </div>
        <hr className="mx-1 hidden h-4 w-px border-l border-primary md:block" />
        <div className="hidden items-center gap-2 md:flex">
          <span className="text-sm font-medium whitespace-nowrap text-secondary">Rows per page</span>
          <Select
            value={String(pageSize)}
            onValueChange={(value) => onPageSizeChange(Number(value))}
            items={[
              { value: '10', label: '10' },
              { value: '25', label: '25' },
              { value: '50', label: '50' },
              { value: '100', label: '100' },
            ]}
          >
            <SelectTrigger aria-label="Page Size" size="sm" className="min-w-16">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="10">10</SelectItem>
              <SelectItem value="25">25</SelectItem>
              <SelectItem value="50">50</SelectItem>
              <SelectItem value="100">100</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex flex-1 items-center gap-4 md:ml-auto md:justify-end">
          <div className="flex gap-2">
            <Button
              variant="secondary"
              size="xs"
              disabled={page === 1}
              onClick={() => onPageChange(1)}
              aria-label="Go to first page"
            >
              <CaretDoubleLeft />
            </Button>
            <Button
              variant="secondary"
              size="xs"
              disabled={page === 1}
              onClick={() => onPageChange(Math.max(1, page - 1))}
              aria-label="Go to previous page"
            >
              <CaretLeft />
            </Button>
          </div>
          <div className="hidden md:flex">
            <PageNumbers page={page} total={total} onPageChange={onPageChange} />
          </div>
          <div className="flex flex-1 justify-center text-sm whitespace-pre text-fg-secondary md:hidden">
            Page <span className="font-medium">{page}</span> of <span className="font-medium">{total}</span>
          </div>
          <div className="flex gap-2">
            <Button
              variant="secondary"
              size="xs"
              disabled={page === total}
              onClick={() => onPageChange(Math.min(total, page + 1))}
              aria-label="Go to next page"
            >
              <CaretRight />
            </Button>
            <Button
              variant="secondary"
              size="xs"
              disabled={page === total}
              onClick={() => onPageChange(total)}
              aria-label="Go to last page"
            >
              <CaretDoubleRight />
            </Button>
          </div>
        </div>
      </Pagination>
    </div>
  )
}

function PaginationDot({
  page,
  total,
  onPageChange,
  isBrand,
}: {
  page: number
  total: number
  onPageChange: (page: number) => void
  isBrand?: boolean
}) {
  return (
    <div className="flex gap-3">
      {Array.from({ length: total }, (_, index) => {
        const value = index + 1
        const isCurrent = page === value

        return (
          <button
            key={value}
            type="button"
            aria-label={`Page ${value}`}
            aria-current={isCurrent ? 'page' : undefined}
            onClick={() => onPageChange(value)}
            className={cn(
              'relative h-2 w-2 cursor-pointer rounded-full bg-quaternary outline-focus-ring after:absolute after:-inset-x-1.5 after:-inset-y-2 focus-visible:outline-2 focus-visible:outline-offset-2',
              isCurrent && !isBrand && 'bg-fg-brand-primary_alt',
              isBrand && 'bg-fg-brand-secondary',
              isBrand && isCurrent && 'bg-fg-white',
            )}
          />
        )
      })}
    </div>
  )
}

function PaginationLine({
  page,
  total,
  onPageChange,
}: {
  page: number
  total: number
  onPageChange: (page: number) => void
}) {
  return (
    <div className="flex w-full gap-2">
      {Array.from({ length: total }, (_, index) => {
        const value = index + 1
        const isCurrent = page === value

        return (
          <button
            key={value}
            type="button"
            aria-label={`Page ${value}`}
            aria-current={isCurrent ? 'page' : undefined}
            onClick={() => onPageChange(value)}
            className={cn(
              'relative h-1.5 w-full cursor-pointer rounded-full bg-quaternary outline-focus-ring after:absolute after:-inset-x-1.5 after:-inset-y-2 focus-visible:outline-2 focus-visible:outline-offset-2',
              isCurrent && 'bg-fg-brand-primary_alt',
            )}
          />
        )
      })}
    </div>
  )
}

export const PageDefault: Story = {
  render: () => (
    <div className="w-full max-w-3xl">
      <Stateful Component={PaginationPageDefault} />
    </div>
  ),
}

export const PageMinimalCenter: Story = {
  render: () => (
    <div className="w-full max-w-3xl">
      <Stateful Component={PaginationPageMinimalCenter} />
    </div>
  ),
}

export const CardDefault: Story = {
  render: () => (
    <div className="w-full max-w-3xl rounded-xl border border-secondary bg-primary">
      <div className="p-6 text-sm text-tertiary">Card body</div>
      <Stateful Component={PaginationCardDefault} />
    </div>
  ),
}

function CardMinimalStory() {
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)

  return (
    <div className="w-full max-w-3xl rounded-xl border border-secondary bg-primary">
      <div className="p-6 text-sm text-tertiary">Card body</div>
      <PaginationCardMinimal
        page={page}
        total={10}
        pageSize={pageSize}
        onPageChange={setPage}
        onPageSizeChange={setPageSize}
      />
    </div>
  )
}

function CardAdvancedStory() {
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)

  return (
    <div className="w-full max-w-3xl rounded-xl border border-secondary bg-primary">
      <div className="p-6 text-sm text-tertiary">Card body</div>
      <PaginationCardAdvanced
        page={page}
        total={10}
        pageSize={pageSize}
        onPageChange={setPage}
        onPageSizeChange={setPageSize}
      />
    </div>
  )
}

function DotStory() {
  const [page, setPage] = useState(1)
  return <PaginationDot page={page} total={5} onPageChange={setPage} />
}

function DotBrandStory() {
  const [page, setPage] = useState(1)
  return (
    <div className="rounded-xl bg-brand-solid p-6">
      <PaginationDot page={page} total={5} isBrand onPageChange={setPage} />
    </div>
  )
}

function LineStory() {
  const [page, setPage] = useState(1)
  return (
    <div className="w-80">
      <PaginationLine page={page} total={5} onPageChange={setPage} />
    </div>
  )
}

export const CardMinimal: Story = {
  render: () => <CardMinimalStory />,
}

export const ButtonGroupVariant: Story = {
  render: () => (
    <div className="w-full max-w-3xl rounded-xl border border-secondary bg-primary">
      <div className="p-6 text-sm text-tertiary">Card body</div>
      <Stateful Component={PaginationButtonGroup} />
    </div>
  ),
}

export const CardAdvanced: Story = {
  render: () => <CardAdvancedStory />,
}

export const Dot: Story = {
  args: { onClick: fn() },
  render: () => <DotStory />,
}

export const DotBrand: Story = {
  render: () => <DotBrandStory />,
}

export const Line: Story = {
  render: () => <LineStory />,
}
