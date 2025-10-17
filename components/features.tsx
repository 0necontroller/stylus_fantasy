"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Zap, Cpu, Sparkles, Network } from "lucide-react"

const features = [
  {
    icon: Zap,
    title: "High-Performance/Low-Cost",
    description:
      "Leveraging Stylus for speed and efficiency. Execute complex game logic at lightning speed with minimal gas costs.",
    color: "from-emerald-500 to-emerald-600",
  },
  {
    icon: Cpu,
    title: "Open-Source SDK",
    description:
      "A modular, ready-to-use development kit. Build faster with pre-built components and comprehensive documentation.",
    color: "from-emerald-500 to-teal-600",
  },
  {
    icon: Sparkles,
    title: "Dynamic NFTs",
    description:
      "Assets that evolve based on real-world data. Create living, breathing in-game assets that respond to player actions.",
    color: "from-teal-500 to-emerald-600",
  },
  {
    icon: Network,
    title: "AI Analytics",
    description:
      "Integrated tools for predictive intelligence. Gain insights into player behavior and optimize game mechanics.",
    color: "from-emerald-500 to-teal-600",
  },
]

export function Features() {
  return (
    <section id="features" className="container mx-auto px-4 py-16 sm:py-20">
      <h2 className="mb-4 text-center text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
        Core Value Propositions
      </h2>
      <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">
        Everything you need to build next-generation on-chain gaming experiences
      </p>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {features.map((feature, index) => {
          const Icon = feature.icon
          return (
            <Card
              key={index}
              className="liquid-glass border border-white/10 bg-white/5 backdrop-blur-xl hover:border-emerald-500/30 transition-colors"
            >
              <CardHeader>
                <div
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br ${feature.color} mb-3`}
                >
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <CardTitle className="text-lg text-white">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-400">{feature.description}</p>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </section>
  )
}
