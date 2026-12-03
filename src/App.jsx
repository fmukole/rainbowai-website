import { Outlet } from 'react-router-dom'
import ScrollManager from './components/ScrollManager.jsx'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import WhatsAppFloat from './components/WhatsAppFloat.jsx'
import MotionDirector from './components/fx/MotionDirector.jsx'
import BurstLayer from './components/fx/BurstLayer.jsx'

export default function App() {
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <ScrollManager />
      <MotionDirector />
      <Navbar />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppFloat />
      <BurstLayer />
    </>
  )
}
