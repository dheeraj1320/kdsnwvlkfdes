import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { TooltipProvider } from '@/components/ui/tooltip'
import { Toaster } from '@/components/ui/sonner'
import './index.css'
import App from './App.tsx'

const queryClient = new QueryClient()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* QueryClientProvider: data-fetching cache for the whole tree */}
    <QueryClientProvider client={queryClient}>
      {/* TooltipProvider: lets any <Tooltip> work without re-wrapping */}
      <TooltipProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
        {/* Toaster (sonner): mounted once so toast() works app-wide */}
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  </StrictMode>,
)
