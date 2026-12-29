import { Outlet } from 'react-router'
import Navbar from '../organisms/Navbar'
import Footer from '../organisms/Footer'
function MainLayout() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex flex-col flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default MainLayout
