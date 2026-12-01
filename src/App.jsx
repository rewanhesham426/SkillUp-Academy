import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Courses from './components/Courses'
import Features from './components/Features'
import HowItWorks from './components/HowItWorks'
import Register from './components/Register'
import Footer from './components/Footer'

export default function App() {
  // Lets a course card pre-select its course in the registration form
  const [selectedCourse, setSelectedCourse] = useState('')

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Courses onRegister={setSelectedCourse} />
        <Features />
        <HowItWorks />
        <Register selectedCourse={selectedCourse} setSelectedCourse={setSelectedCourse} />
      </main>
      <Footer />
    </>
  )
}
