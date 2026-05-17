import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Header } from './Header'
import { useUIStore } from '@/store/ui.store'
import { cn } from '@/lib/utils'
import { TooltipProvider } from '@/components/ui/tooltip'
import { Sidebar } from './Sidebar'
import { useIsMobile } from '@/hooks/useIsMobile'

export function AppShell() {
  const { sidebarOpen, setSidebarOpen } = useUIStore()
  const isMobile = useIsMobile()
  const location = useLocation()

  // On mobile: auto-close sidebar on mount & route changes
  useEffect(() => {
    if (isMobile) {
      setSidebarOpen(false)
    }
  }, [isMobile, location.pathname, setSidebarOpen])

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-background overflow-x-hidden">
        {/* Mobile Sidebar Backdrop Overlay */}
        {isMobile && sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity duration-300 animate-in fade-in"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        <Sidebar />
        <Header />
        
        <main
          className={cn(
            'pt-16 min-h-screen transition-all duration-300 ease-in-out',
            isMobile ? 'pl-0' : sidebarOpen ? 'pl-64' : 'pl-20'
          )}
        >
          <div className="p-4 sm:p-6 max-w-full overflow-x-hidden">
            <Outlet />
          </div>
        </main>
      </div>
    </TooltipProvider>
  )
}

