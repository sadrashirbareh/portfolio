import { Outlet } from 'react-router'
import Navbar from '../organisms/NavBar'

function MainLayout() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex flex-col flex-1">
        <Outlet />
      </main>
    </div>
  )
}

export default MainLayout
