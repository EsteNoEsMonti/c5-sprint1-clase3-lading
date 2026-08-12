import Navbar from './components/Navbar'
import Hero from './components/Hero'
import BenefitsSection from './components/BenefistsSection/BenefitsSection'
import DivisionsSection from './components/DivisionsSection/DivisionsSection'
import RecruitmentForm from './components/RecruitmentForm'
import Footer from './components/Footer'

function App() {
  return (
    <div className='flex min-h-screen flex-col bg-background font-mono text-body-md text-on-background'>
      <Navbar />

      <main id='inicio' className='flex-grow pt-xxl'>
        <Hero />
        <BenefitsSection />
        <DivisionsSection />
        <RecruitmentForm />
      </main>

      <Footer />
    </div>
  )
}

export default App
