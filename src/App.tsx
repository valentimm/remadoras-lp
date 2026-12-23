import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Gallery } from './components/Gallery'
import { Header } from './components/Header'
import { ProgressBar } from './components/ProgressBar'
import { ScrollStory } from './components/ScrollStory'
import { siteContent } from './data/siteContent'

export default function App() {
  return (
    <>
      <ProgressBar />
      <Header />
      <main id="conteudo">
        <p className="sr-only">{siteContent.localeNote}</p>
        <ScrollStory />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
