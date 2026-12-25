import { Suspense } from 'react'
import { Outlet } from 'react-router'
import Navigation from './navigation/navigation'
import Footer from './footer/footer'
import Acmo from './acmo/acmo'
import ScrollManager from './scroll-manager'

// Shared chrome for the whole site. ACMO lives here, so he survives page changes.
const SiteLayout = () => (
  <>
    <a className="skip-link" href="#content">Skip to content</a>
    <Navigation />
    <main id="content" tabIndex={-1}>
      {/* The scroll manager waits in here too, there is nowhere to scroll to before the page is loaded */}
      <Suspense><Outlet /><ScrollManager /></Suspense>
    </main>
    <Footer />
    <Acmo />
  </>
)

export default SiteLayout
