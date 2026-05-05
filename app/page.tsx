'use client'

import Hero from '@/components/Hero'
import ProductsSection from '@/components/ProductsSection'
import FactoriesSection from '@/components/FactoriesSection'
import AboutSection from '@/components/AboutSection'
import CertificationsSection from '@/components/CertificationsSection'
import ContactSection from '@/components/ContactSection'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ProductsSection />
        <FactoriesSection />
        <AboutSection />
        <CertificationsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
