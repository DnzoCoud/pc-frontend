import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "@/assets/global.css"
import App from './App.tsx'
import { TooltipProvider } from './components/ui/tooltip.tsx'
import "@/app/infrastructure/http/interceptors/request-auth.interceptor.ts"
import { Toaster } from 'sonner'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <TooltipProvider>
      <App />
      <Toaster richColors position='top-center'/>
    </TooltipProvider>
  </StrictMode>,
)
