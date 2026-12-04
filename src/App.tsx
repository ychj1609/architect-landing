import { useEffect } from 'react'
import { Diagnosis } from './components/Diagnosis'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Specialties } from './components/Specialties'
import { architectLine, office, shareMeta } from './data/officeData'

export default function App() {
  useEffect(() => {
    document.title = `${office.name} · ${architectLine}`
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
