import { DynamicHeroSlider } from "@/components/dynamic-hero-slider"
import { DynamicAboutSection } from "@/components/dynamic-about-section"
import { DynamicContactForm } from "@/components/dynamic-contact-form"
import { GallerySection } from "@/components/gallery-section"
import { DynamicServicesSection } from "@/components/dynamic-services-section"
import { DynamicFooter } from "@/components/dynamic-footer"
import { Navigation } from "@/components/navigation"
import { WhatsAppFloat } from "@/components/whatsapp-float"

// Domain: safawalaindia.com
// Brand: Safawala uindia
// Location: uindia

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <DynamicHeroSlider location="uindia" />
      <DynamicAboutSection location="uindia" />
      <DynamicContactForm location="uindia" domain="safawalaindia.com" />
      <GallerySection />
      <DynamicServicesSection location="uindia" domain="safawalaindia.com" />
      <DynamicFooter location="uindia" domain="safawalaindia.com" />
      <WhatsAppFloat />
    </main>
  )
}
