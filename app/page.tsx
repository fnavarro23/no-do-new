import Header from '@/components/Header'
import Hero from '@/components/Hero'
import ProductGrid from '@/components/ProductGrid'
import StorySection from '@/components/StorySection'
import BeginningsSection from '@/components/BeginningsSection'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <ProductGrid />
      <StorySection />
      <BeginningsSection />
      <Footer />
      <WhatsAppButton />
    </div>
  )
}
