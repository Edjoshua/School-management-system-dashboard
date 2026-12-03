import { useState } from 'react'
import { Outlet } from 'react-router-dom'

import Sidebar from '@/components/Sidebar'
import Header from '@/components/Header'

const DashboardLayout = () => {
  const [open, setOpen] = useState(false)

  const toggleSidebar = () => {
    setOpen((prev) => !prev)
  }

  return (
    <div className="flex min-h-screen w-full bg-background">
      <Sidebar open={open} setOpen={setOpen} />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header open={open} onToggle={toggleSidebar} />

        <main className="flex-1 p-4 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default DashboardLayout
