import { Outlet } from 'react-router-dom'
import Sidebar from '@/components/layout/Sidebar'

export default function DashboardLayout() {
  return (
    <div className="flex min-h-screen bg-[#0a0a0f]">
      <Sidebar />
      <main className="flex-1 min-w-0 overflow-y-auto bg-mesh">
        <Outlet />
      </main>
    </div>
  )
}
