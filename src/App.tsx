import { useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'

function App() {
  const [name, setName] = useState('')
  const [reply, setReply] = useState('')
  const [loading, setLoading] = useState(false)

  async function callWorker(event: FormEvent) {
    event.preventDefault()
    setLoading(true)
    try {
      const response = await fetch(`/api/hello?name=${encodeURIComponent(name)}`)
      if (!response.ok) throw new Error(`Request failed with status ${response.status}`)
      const data: { message: string } = await response.json()
      setReply(data.message)
    } catch (error) {
      setReply(error instanceof Error ? error.message : 'Request failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="flex min-h-svh items-center justify-center p-6">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>proj35</CardTitle>
          <CardDescription>Vite, shadcn/ui and Cloudflare Workers</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <form className="flex gap-2" onSubmit={callWorker}>
            <Input
              aria-label="Your name"
              placeholder="Your name"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
            <Button type="submit" disabled={loading}>
              Say hello
            </Button>
          </form>
          <p className="text-sm text-muted-foreground" aria-live="polite">
            {reply}
          </p>
        </CardContent>
      </Card>
    </main>
  )
}

export default App
