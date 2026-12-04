import { useEffect } from 'react'
import { Diagnosis } from './components/Diagnosis'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Specialties } from './components/Specialties'
import { shareMeta } from './data/officeData'

export default function App() {
  useEffect(() => {
    document.title = shareMeta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', shareMeta.description)
  }, [])

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Specialties />
        <Diagnosis />
      </main>
      <Footer />
    </>
  )
}
