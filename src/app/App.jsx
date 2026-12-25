import './globals.css' // first, so the styles of a component win
import { lazy } from 'react'
import { Route, Routes } from 'react-router'
import SiteLayout from './layout'
import Home from './home'

// After a deploy the files an old tab asks for are gone, a reload gets the new ones. Never twice in a row
const page = load => lazy(() => load().catch(error => {
  if (performance.now() < 1e4 && performance.getEntriesByType('navigation')[0]?.type === 'reload') throw error
  location.reload()
  return new Promise(() => {})
}))
const Projects = page(() => import('./projects/projects'))
const Robot = page(() => import('./robot/robot'))
const NotFound = page(() => import('./not-found/not-found'))

// Navigate only handles in-app paths, so external URLs need a real redirect
function ExternalRedirect({ to }) {
  window.location.replace(to)
  return null
}

function App() {

  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<Home />} />
        <Route path="projects" element={<Projects />} />
        <Route path="projects/acmo" element={<Robot />} />
        <Route path="*" element={<NotFound />} />
      </Route>
      {/* Short links to projects that live on their own address */}
      <Route path="projects/better-schedule" element={<ExternalRedirect to="https://better-schedule.qu.acm.org" />} />
      <Route path="projects/csewiki" element={<ExternalRedirect to="https://csewiki.qu.acm.org" />} />
      <Route path="projects/banner-redesign" element={<ExternalRedirect to="https://chromewebstore.google.com/detail/jlkacmjcffobfchlhmeeifpgefkaifcn?authuser=1&hl=en" />} />
    </Routes>
  )
}

export default App
