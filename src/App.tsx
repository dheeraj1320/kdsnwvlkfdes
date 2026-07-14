import { Routes, Route } from 'react-router-dom'

import { Button } from '@/components/ui/button'

function Home() {
  return (
    <div className="flex min-h-svh items-center justify-center">
      <Button size="lg">Click me</Button>
    </div>
  )
}

function NotFound() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-2">
      <h1 className="text-3xl font-bold">404</h1>
      <p className="text-muted-foreground">This page could not be found.</p>
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      {/* Catch-all — keep this last so real routes match first. */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default App
