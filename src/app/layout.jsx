import { Suspense } from 'react'
import { Outlet } from 'react-router'
import Navigation from './navigation/navigation'
import Footer from './footer/footer'
import Acmo from './acmo/acmo'
import Loading from './loading/loading'
import ScrollManager from './scroll-manager'

// Shared chrome for the whole site. ACMO lives here, so he survives page changes.
const SiteLayout = () => (
  <>
    <a className="skip-link" href="#content">Skip to content</a>
    <Navigation />
    <main id="content" tabIndex={-1}>
      {/* The last two wait in here too: before the page is loaded there is nowhere to scroll to and nothing to show */}
      <Suspense><Outlet /><ScrollManager /><Loading /></Suspense>
    </main>
    <Footer />
    <Acmo />
  </>
)

export default SiteLayout
