import { useEffect, useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Coding from './sections/Coding'
import Other from './sections/Other'
import About from './sections/About'
import CaseStudyGomiBiyori from './sections/CaseStudyGomiBiyori'
import CaseStudyYoruGohan from './sections/CaseStudyYoruGohan'
import { parseLocation, titleFor } from './routes'
import './App.css'

function App() {
  const [location, setLocation] = useState(parseLocation)

  useEffect(() => {
    const onPopState = () => setLocation(parseLocation())
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  useEffect(() => {
    document.title = titleFor(location)
  }, [location])

  return (
    <>
      <Header currentPage={location.page} />
      <main className="app">
        {location.caseStudy === 'gomi-biyori' ? (
          <CaseStudyGomiBiyori />
        ) : location.caseStudy === 'yoru-gohan' ? (
          <CaseStudyYoruGohan />
        ) : (
          <>
            {location.page === 'coding' && <Coding />}
            {location.page === 'other' && <Other />}
            {location.page === 'about' && <About />}
          </>
        )}
      </main>
      <Footer />
    </>
  )
}

export default App
