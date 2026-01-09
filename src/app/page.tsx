import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Hero } from "@/components/sections/hero"
import { Services } from "@/components/sections/services"
import { Showcase } from "@/components/sections/showcase"
import { Stats } from "@/components/sections/stats"
import { Testimonials } from "@/components/sections/testimonials"
import { Pricing } from "@/components/sections/pricing"
import { PricingComparison } from "@/components/sections/pricing-comparison"
import { CTA } from "@/components/sections/cta"
import { Gallery } from "@/components/sections/gallery"
import { Contact } from "@/components/sections/contact"
import { ScrollToTop } from "@/components/ui/scroll-to-top"
import { NoSSR } from "@/components/ui/no-ssr"
import { getContentBySection, getMembershipPlans, getGalleryImages } from "@/lib/content-loader"

// Force dynamic rendering
export const dynamic = 'force-dynamic'

export default async function Home() {
  // Fetch dynamic content with fallbacks
  const heroContent = await getContentBySection('hero')
  const servicesContent = await getContentBySection('services')
  const testimonialsContent = await getContentBySection('testimonials')
  const membershipPlans = await getMembershipPlans()
  const galleryImages = await getGalleryImages()

  // Prepare pricing content with fallback
  const pricingContent = {
    title: "Choose Your Plan",
    subtitle: "Flexible membership options to fit your lifestyle and budget",
    plans: membershipPlans && membershipPlans.length > 0 ? membershipPlans : []
  }

  // Prepare gallery content with fallback
  const galleryContent = {
    title: "Our Facility",
    subtitle: "Take a look at our state-of-the-art equipment and modern facilities",
    categories: ["All", ...Array.from(new Set((galleryImages && galleryImages.length > 0 ? galleryImages : []).map(img => img.category).filter(Boolean)))],
    images: galleryImages && galleryImages.length > 0 ? galleryImages : []
  }

  return (
    <div className="min-h-screen bg-gray-900">
      <Header />
      <main>
        <section id="home">
          <Hero content={heroContent} />
        </section>
        <section id="services">
          <Services content={servicesContent} />
        </section>
        <section id="showcase">
          <Showcase />
        </section>
        <section id="stats">
          <Stats />
        </section>
        <section id="testimonials">
          <Testimonials content={testimonialsContent} />
        </section>
        <section id="pricing">
          <Pricing content={pricingContent} />
        </section>
        <section id="pricing-comparison">
          <PricingComparison />
        </section>
        <section id="cta">
          <CTA />
        </section>
        <section id="gallery">
          <Gallery content={galleryContent} />
        </section>
        <section id="contact">
          <Contact />
        </section>
      </main>
      <Footer />
      <NoSSR>
        <ScrollToTop />
      </NoSSR>
    </div>
  )
}