import { Routes, Route } from 'react-router-dom'

import { Button } from '@/components/ui/button'
import { toast } from 'sonner'

const quotes = [
  "The only way to do great work is to love what you do. — Steve Jobs",
  "In the middle of every difficulty lies opportunity. — Albert Einstein",
  "Be yourself; everyone else is already taken. — Oscar Wilde",
  "Two things are infinite: the universe and human stupidity. — Albert Einstein",
  "Stay hungry, stay foolish. — Steve Jobs",
  "It is never too late to be what you might have been. — George Eliot",
  "The journey of a thousand miles begins with a single step. — Lao Tzu",
  "Believe you can and you're halfway there. — Theodore Roosevelt",
  "Your time is limited, don't waste it living someone else's life. — Steve Jobs",
  "The best revenge is massive success. — Frank Sinatra",
  "Get busy living or get busy dying. — Stephen King",
  "Life is what happens when you're busy making other plans. — John Lennon",
  "The unexamined life is not worth living. — Socrates",
  "Turn your wounds into wisdom. — Oprah Winfrey",
  "Everything you've ever wanted is on the other side of fear. — George Addair",
  "It does not matter how slowly you go as long as you don't stop. — Confucius",
]

function Home() {
  function showRandomQuote() {
    const quote = quotes[Math.floor(Math.random() * quotes.length)]
    toast(quote, { duration: 5000 })
  }

  return (
    <div className="flex min-h-svh items-center justify-center">
      <Button size="lg" onClick={showRandomQuote}>
        Click me
      </Button>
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
