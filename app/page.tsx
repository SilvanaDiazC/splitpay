import Header from "@/components/header"
import Hero from "@/components/hero"
import Problem from "@/components/problem"
import Features from "@/components/features"
import FinancialProfile from "@/components/financial-profile"
import Benefits from "@/components/benefits"
import Security from "@/components/security"
import CTA from "@/components/cta"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <Problem />
      <Features />
      <FinancialProfile />
      <Benefits />
      <Security />
      <CTA />
      <Footer />
    </main>
  )
}
