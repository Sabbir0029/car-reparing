'use client'

import { Bell, Settings } from 'lucide-react'
import { Button } from '@/components/ui/button'
import LogoutBut from './LogoutBut';

export function DashboardNavbar() {


  return (
    <nav className="fixed top-0 left-0 right-0 h-16 bg-card border-b border-border shadow-sm z-40">
      <div className="h-full px-4 md:px-6 flex items-center justify-between">
        {/* Logo and Title */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center flex-shrink-0">
            <span className="text-primary-foreground font-bold text-sm">CAR</span>
          </div>
          <span className="font-bold text-foreground text-lg hidden sm:inline">Repairing Station</span>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full w-9 h-9 text-muted-foreground hover:text-foreground hover:bg-muted relative"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="rounded-full w-9 h-9 text-muted-foreground hover:text-foreground hover:bg-muted"
          >
            <Settings className="w-5 h-5" />
          </Button>

          {/* User Profile */}
           <LogoutBut />
        </div>
      </div>
    </nav>
  )
}
