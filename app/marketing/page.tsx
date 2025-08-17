import React from 'react'
import { NavbarGen } from '@/components/navbar'
import { Hero } from '@/components/Hero'
import { About } from '@/components/About'
import { Services } from '@/components/Services'
import { Industries } from '@/components/Industries'
import { Projects } from '@/components/Projects'
import { Contact } from '@/components/Contact'
import { Footer } from '@/components/Footer'

export default function MarketingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
        
        <NavbarGen />

          <Hero />
      <About />
         <Services />
      <Industries />
      <Projects />
      <Contact />
      <Footer />
            </div>
  )
}
