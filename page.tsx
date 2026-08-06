import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { About } from '@/components/about'
import { MenuSection } from '@/components/menu-section'
import { Gallery } from '@/components/gallery'
import { Hours } from '@/components/hours'
import { Reviews } from '@/components/reviews'
import { Contact } from '@/components/contact'
import { Footer } from '@/components/footer'
import { WhatsappButton } from '@/components/whatsapp-button'

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <MenuSection />
        <Gallery />
        <Hours />
        <Reviews />
        <Contact />
      </main>
      <Footer />
      <WhatsappButton />
    </>
  )
}
