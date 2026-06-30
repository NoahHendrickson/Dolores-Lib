import { Palette, Plus } from './components/icons'

import { Badge } from './components/ui/badge'
import { Button } from './components/ui/button'
import { Input } from './components/ui/input'
import { Label } from './components/ui/label'

function App() {
  return (
    <main className="mx-auto flex min-h-svh max-w-3xl flex-col gap-8 px-6 py-16">
      <section className="space-y-4">
        <Badge variant="secondary">Dolores-Lib</Badge>
        <div className="space-y-3">
          <h1 className="text-4xl font-semibold tracking-tight">A Storybook-first React component library.</h1>
          <p className="text-muted-foreground text-lg">Built with shadcn/ui patterns, Base UI primitives, Tailwind CSS v4, Geist, and Phosphor icons.</p>
        </div>
      </section>
      <section className="grid gap-3 rounded-xl border bg-card p-6 shadow-sm">
        <Label htmlFor="demo-email">Email</Label>
        <Input id="demo-email" placeholder="dolores@example.com" type="email" />
        <div className="flex gap-3">
          <Button><Plus /> New component</Button>
          <Button variant="outline"><Palette /> Theme tokens</Button>
        </div>
      </section>
    </main>
  )
}

export default App
