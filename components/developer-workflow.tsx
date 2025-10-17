"use client"

import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight } from "lucide-react"

const steps = [
  {
    number: "01",
    title: "Import the Stylus SDK",
    description:
      "Add the framework to your Rust or C++ project with a single command. Get instant access to all core modules.",
  },
  {
    number: "02",
    title: "Define Scoring Rules",
    description:
      "Write your game logic using our intuitive API. Define player progression, rewards, and dynamic NFT evolution.",
  },
  {
    number: "03",
    title: "Deploy to Arbitrum One",
    description: "Compile to WASM and deploy your smart contracts. Your game is live on mainnet in minutes, not weeks.",
  },
  {
    number: "04",
    title: "Monitor & Optimize",
    description: "Use AI Analytics to track player behavior and optimize game mechanics in real-time.",
  },
]

export function DeveloperWorkflow() {
  return (
    <section className="container mx-auto px-4 py-16 sm:py-20">
      <h2 className="mb-4 text-center text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
        Build in 4 Simple Steps
      </h2>
      <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">
        From concept to production-ready dApp in record time
      </p>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, index) => (
          <div key={index} className="relative">
            <Card className="liquid-glass border border-white/10 bg-white/5 backdrop-blur-xl h-full">
              <CardContent className="pt-6">
                <div className="text-4xl font-bold text-emerald-400 mb-3">{step.number}</div>
                <h3 className="text-lg font-semibold text-white mb-2">{step.title}</h3>
                <p className="text-sm text-gray-400">{step.description}</p>
              </CardContent>
            </Card>
            {index < steps.length - 1 && (
              <div className="hidden lg:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10">
                <ArrowRight className="h-6 w-6 text-emerald-400" />
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
