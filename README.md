# Dolores-Lib

Dolores-Lib is a publishable React component library designed for Next.js consumers and documented with Storybook. It uses Vite for the package build, Storybook 10.4 for docs/testing/MCP, shadcn/ui patterns with Base UI primitives, Tailwind CSS v4, Geist typography, and Phosphor icons.

## Scripts

```bash
pnpm typecheck
pnpm build
pnpm storybook
pnpm build-storybook
pnpm test:storybook
```

## Consumer Setup

### Install

```bash
pnpm add dolores-lib
```

### Next.js App Router

In `app/layout.tsx`, import the stylesheet once and ensure React 19:

```tsx
import type { Metadata } from 'next'
import 'dolores-lib/styles.css'

export const metadata: Metadata = {
  title: 'My App',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
```

Use components anywhere in your app:

```tsx
import { Button } from 'dolores-lib'

export default function Page() {
  return <Button>Click me</Button>
}
```

Toggle dark mode by applying the `dark` class to the document root.

## Publish to npm

1. Create an npm account at [npmjs.com](https://www.npmjs.com/signup) if needed.
2. Log in locally:

```bash
npm login
```

3. Build and publish from this repo:

```bash
pnpm build
npm publish --access public
```

The `dolores-lib` package name is currently available on npm. After publishing, install it in any project with `pnpm add dolores-lib`.
