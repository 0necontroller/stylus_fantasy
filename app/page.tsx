import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { Features } from "@/components/features"
import { DeveloperWorkflow } from "@/components/developer-workflow"
import { EcosystemAlignment } from "@/components/ecosystem-alignment"
import { AppverseFooter } from "@/components/appverse-footer"
import Script from "next/script"

// ✅ Force static generation for low TTFB
export const dynamic = "force-static"

export default function Page() {
  const pageStructuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://stylusfantasy.dev/",
    name: "Stylus Fantasy Framework | On-Chain Gaming Protocol",
    description:
      "The open-source protocol for on-chain fantasy gaming. Build high-performance competitive dApps on Arbitrum Stylus with Rust & C++.",
    url: "https://stylusfantasy.dev/",
    mainEntity: {
      "@type": "SoftwareApplication",
      name: "Stylus Fantasy Framework",
      applicationCategory: "DeveloperApplication",
      url: "https://stylusfantasy.dev",
      description: "Open-source SDK for building on-chain gaming experiences on Arbitrum Stylus",
    },
  }

  return (
    <>
      <main className="min-h-[100dvh] text-white">
        <SiteHeader />
        <Hero />
        <Features />
        <div id="workflow">
          <DeveloperWorkflow />
        </div>
        <div id="ecosystem">
          <EcosystemAlignment />
        </div>
        <AppverseFooter />
      </main>

      {/* JSON-LD structured data */}
      <Script
        id="page-structured-data"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(pageStructuredData),
        }}
      />
    </>
  )
}
