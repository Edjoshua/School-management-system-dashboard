import { Search, Bell, Maximize2, ChevronDown } from 'lucide-react'

import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { SidebarTrigger } from '@/components/Sidebar'
import jocelynAvatar from '@/assets/jocelyn-avatar.jpg'

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

interface HeaderProps {
  open: boolean
  onToggle: () => void
}

const Header = ({ open, onToggle }: HeaderProps) => {
  return (
    <header className="sticky top-0 z-40 bg-card border-b border-border">
      <div className="flex items-center justify-between gap-3 px-4 py-3 md:px-8 md:py-4">
        <SidebarTrigger open={open} onToggle={onToggle} />

        <div className="relative flex-1 min-w-0 max-w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />

          <Input
            type="search"
            placeholder="Search..."
            className="pl-10 bg-muted border-none focus-visible:ring-1"
          />
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-1 sm:gap-2 md:gap-4 shrink-0">
          <Button variant="ghost" size="icon" className="rounded-full hidden sm:inline-flex">
            <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold">
              🇺🇸
            </div>
          </Button>

          <Button variant="ghost" size="icon" className="rounded-full relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full" />
          </Button>

          <Button variant="ghost" size="icon" className="rounded-full hidden md:inline-flex">
            <Maximize2 className="w-5 h-5" />
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="flex items-center gap-2 h-auto py-1 px-1 sm:px-2">
                <img
                  src={jocelynAvatar}
                  alt="Jocelyn Cal"
                  loading="lazy"
                  width={816}
                  height={816}
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-full"
                />

                <div className="text-left hidden md:block">
                  <p className="text-sm font-medium">Jocelyn Cal</p>
                  <p className="text-xs text-muted-foreground">Parent</p>
                </div>

                <ChevronDown className="w-4 h-4 text-muted-foreground hidden sm:block" />
              </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Profile</DropdownMenuItem>
              <DropdownMenuItem>Settings</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Log out</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}

export default Header
