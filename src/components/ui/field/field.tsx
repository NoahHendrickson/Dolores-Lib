import * as React from 'react'
import { Field as BaseField } from '@base-ui/react/field'

import { cn } from '@/lib/utils'

function Field({ className, ...props }: React.ComponentProps<typeof BaseField.Root>) {
  return <BaseField.Root data-slot="field" className={cn('grid gap-2', className)} {...props} />
}

function FieldLabel({ className, ...props }: React.ComponentProps<typeof BaseField.Label>) {
  return <BaseField.Label data-slot="field-label" className={cn('text-sm font-medium leading-none', className)} {...props} />
}

function FieldDescription({ className, ...props }: React.ComponentProps<typeof BaseField.Description>) {
  return <BaseField.Description data-slot="field-description" className={cn('text-muted-foreground text-sm', className)} {...props} />
}

function FieldError({ className, ...props }: React.ComponentProps<typeof BaseField.Error>) {
  return <BaseField.Error data-slot="field-error" className={cn('text-destructive text-sm font-medium', className)} {...props} />
}

export { Field, FieldDescription, FieldError, FieldLabel }
