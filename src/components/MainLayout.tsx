import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'

// Shared layout: navbar and footer stay on screen, the current page renders in <Outlet />
export default function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      {/* pt-16 = height of the fixed navbar (h-16), so content doesn't hide under it */}
      <main className="flex-1 pt-16">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
