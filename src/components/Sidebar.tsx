import { useEffect, type ReactNode, type Dispatch, type SetStateAction } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  LayoutDashboard,
  ClipboardList,
  Presentation,
  Building2,
  AlignLeft,
  Receipt,
  Bus,
  FileCheck,
  CalendarDays,
  CalendarClock,
  BookOpen,
  Settings,
  Lock,
  ChevronRight,
  Menu,
  X,
  type LucideIcon,
} from 'lucide-react'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
interface SidebarTriggerProps {
  open: boolean
  onToggle: () => void
  className?: string
}

export const SidebarTrigger = ({ open, onToggle, className }: SidebarTriggerProps) => {
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      className={cn('lg:hidden shrink-0', className)}
      onClick={onToggle}
      aria-label={open ? 'Close menu' : 'Open menu'}
      aria-expanded={open}
      aria-controls="app-sidebar"
    >
      <Menu className="h-5 w-5" />
    </Button>
  )
}

interface NavItem {
  title: string
  icon: LucideIcon
  path: string
}

const menuItems: NavItem[] = [
  { title: 'Dashboard', icon: LayoutDashboard, path: '/' },
  { title: 'Results', icon: ClipboardList, path: '/results' },
  { title: 'Teachers', icon: Presentation, path: '/teachers' },
  { title: 'Homework', icon: Building2, path: '/homework' },
  { title: 'Subjects', icon: AlignLeft, path: '/subjects' },
  { title: 'Invoices', icon: Receipt, path: '/invoices' },
  { title: 'Holiday', icon: Bus, path: '/holiday' },
  { title: 'Exam list', icon: FileCheck, path: '/exam-list' },
  { title: 'Events', icon: CalendarDays, path: '/events' },
  { title: 'Time Table', icon: CalendarClock, path: '/timetable' },
  { title: 'Blogs', icon: BookOpen, path: '/blogs' },
  { title: 'Settings', icon: Settings, path: '/settings' },
]

interface SidebarLinkProps {
  item: NavItem
  active: boolean
  onNavigate: () => void
  trailing?: ReactNode
}

const SidebarLink = ({ item, active, onNavigate, trailing }: SidebarLinkProps) => (
  <Link
    to={item.path}
    onClick={onNavigate}
    aria-current={active ? 'page' : undefined}
    className={cn(
      'flex h-[49px] w-full items-center gap-7 rounded-r-xl pr-4 text-[15px] transition-colors duration-200',
      active
        ? 'bg-[#0F766E] pl-[53px] font-medium text-white'
        : 'pl-[18px] text-gray-500 hover:bg-gray-100 hover:text-gray-700',
    )}
  >
    <item.icon className="h-5 w-5 shrink-0" />
    <span className="truncate">{item.title}</span>
    {trailing}
  </Link>
)

interface SidebarProps {
  open: boolean
  setOpen: Dispatch<SetStateAction<boolean>>
  activeItem?: string
  className?: string
}

const Sidebar = ({ open, setOpen, activeItem, className }: SidebarProps) => {
  const { pathname } = useLocation()
  const currentPath = activeItem ?? pathname

  const isActive = (path: string) =>
    path === '/' ? currentPath === '/' : currentPath === path || currentPath.startsWith(`${path}/`)
  const closeDrawer = () => setOpen(false)

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }

    const mql = window.matchMedia('(min-width: 1024px)')
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setOpen(false)
    }

    window.addEventListener('keydown', onKeyDown)
    mql.addEventListener('change', onChange)

    return () => {
      window.removeEventListener('keydown', onKeyDown)
      mql.removeEventListener('change', onChange)
    }
  }, [setOpen])

  useEffect(() => {
    if (!open) return
    if (!window.matchMedia('(max-width: 1023px)').matches) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [open])

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={closeDrawer}
        aria-hidden="true"
        className={cn(
          'fixed inset-0 z-50 bg-black/50 transition-opacity duration-300 lg:hidden',
          open ? 'opacity-100' : 'pointer-events-none opacity-0',
        )}
      />

      <aside
        id="app-sidebar"
        className={cn(
          'flex h-screen w-[229px] pr-2 shrink-0 flex-col bg-white',
          'fixed left-0 top-0 z-[60] shadow-xl transition-[transform,visibility] duration-300 ease-in-out',
          open ? 'translate-x-0' : 'invisible -translate-x-full',
          'lg:visible lg:sticky lg:z-auto lg:translate-x-0 lg:border-r lg:border-gray-200 lg:shadow-none',
          className,
        )}
      >
        <button
          type="button"
          onClick={closeDrawer}
          aria-label="Close menu"
          className="absolute right-3 top-3 rounded-lg p-1.5 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700 lg:hidden"
        >
          <X className="h-5 w-5" />
        </button>

        <nav aria-label="Sidebar" className="flex-1 overflow-y-auto pb-6 pt-8">
          <p className="mb-3 px-[18px] text-sm tracking-wide text-gray-400">Main Menu</p>

          <ul>
            {menuItems.map((item) => (
              <li key={item.path}>
                <SidebarLink item={item} active={isActive(item.path)} onNavigate={closeDrawer} />
              </li>
            ))}
          </ul>

          <p className="mb-3 mt-8 px-[18px] text-sm tracking-wide text-gray-400">Pages</p>

          <ul>
            <li>
              <SidebarLink
                item={{
                  title: 'Authentication',
                  icon: Lock,
                  path: '/authentication',
                }}
                active={isActive('/authentication')}
                onNavigate={closeDrawer}
                trailing={<ChevronRight className="ml-auto h-4 w-4 shrink-0" />}
              />
            </li>
          </ul>
        </nav>
      </aside>
    </>
  )
}

export default Sidebar
