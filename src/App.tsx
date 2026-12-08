import { useEffect, useState } from 'react'
import Header, { type PageId } from './components/Header'
import Footer from './components/Footer'
import Coding from './sections/Coding'
import Other from './sections/Other'
import About from './sections/About'
import CaseStudyGomiBiyori from './sections/CaseStudyGomiBiyori'
import CaseStudyYoruGohan from './sections/CaseStudyYoruGohan'
import { parseLocation, type CaseStudyId } from './routes'
import './App.css'

const titles: Record<PageId, string> = {
  coding: 'Namba Koki Portfolio',
  other: 'その他の制作 | Namba Koki Portfolio',
  about: 'About | Namba Koki Portfolio',
}

const caseStudyTitles: Record<CaseStudyId, string> = {
  'gomi-biyori': 'ごみ日和 | Namba Koki Portfolio',
  'yoru-gohan': 'yoru-Gohan | Namba Koki Portfolio',
}

function App() {
  const [location, setLocation] = useState(parseLocation)

  useEffect(() => {
    const onPopState = () => setLocation(parseLocation())
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  useEffect(() => {
    document.title = location.caseStudy
      ? caseStudyTitles[location.caseStudy]
      : titles[location.page]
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
