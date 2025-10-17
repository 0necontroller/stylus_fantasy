"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle } from "lucide-react"

export function EcosystemAlignment() {
  return (
    <section className="container mx-auto px-4 py-16 sm:py-20">
      <div className="max-w-3xl mx-auto">
        <Card className="liquid-glass border border-emerald-500/20 bg-white/5 backdrop-blur-xl">
          <CardHeader>
            <CardTitle className="text-3xl text-white">Strategic Fit with Arbitrum</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-gray-300">
              Stylus Fantasy Framework is built on Arbitrum Stylus, enabling developers to write smart contracts in Rust
              and C++ that compile to WebAssembly (WASM). This strategic alignment delivers:
            </p>

            <div className="space-y-3">
              {[
                "Accelerated Stylus adoption through a purpose-built gaming framework",
                "GameFi diversification with competitive, skill-based on-chain gaming",
                "Developer empowerment with familiar languages and high-performance execution",
                "Ecosystem growth through reduced barriers to entry for game studios",
              ].map((item, index) => (
                <div key={index} className="flex gap-3 items-start">
                  <CheckCircle className="h-5 w-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <p className="text-gray-300">{item}</p>
                </div>
              ))}
            </div>

            <p className="text-gray-400 text-sm pt-4 border-t border-white/10">
              By combining Arbitrum's scalability with Stylus's performance, we're creating the infrastructure for the
              next generation of competitive on-chain gaming.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
