import { Button } from "@/components/ui/button"
import { Github, Zap } from "lucide-react"

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center justify-center py-14 sm:py-20">
          <div className="mb-5 flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center">
              <Zap className="h-5 w-5 text-white" />
            </div>
            <p className="text-sm uppercase tracking-[0.25em] text-emerald-300/80">Stylus Fantasy Framework</p>
          </div>

          <h1 className="mt-3 text-center text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
            <span className="block">The Best Protocol</span>
            <span className="block text-emerald-400 drop-shadow-[0_0_20px_rgba(16,185,129,0.35)]">
              FOR ON-CHAIN FANTASY GAMING
            </span>
            <span className="block text-lg font-normal text-gray-300 mt-4">
              Build High-Performance Competitive dApps on Arbitrum Stylus with Rust & C++
            </span>
          </h1>

          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Button
              asChild
              className="rounded-full bg-emerald-500 px-8 text-white hover:bg-emerald-600 flex items-center gap-2"
            >
              <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                <Github className="h-4 w-4" />
                Get the SDK on GitHub
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="rounded-full border-emerald-400 text-emerald-300 hover:bg-emerald-500/10 bg-transparent"
            >
              <a href="#" target="_blank" rel="noopener noreferrer">
                Explore the Pilot dApp
              </a>
            </Button>
          </div>

          <div className="mt-12 w-full max-w-2xl">
            <div className="rounded-lg liquid-glass p-6 border border-emerald-500/20">
              <p className="text-xs uppercase tracking-widest text-emerald-300 mb-3">Sample Rust Smart Contract</p>
              <pre className="text-sm text-gray-300 overflow-x-auto">
                <code>{`#[public]
pub fn calculate_score(
  player_id: Address,
  performance: u32,
) -> u64 {
  let base_score = performance as u64 * 100;
  base_score + get_bonus(player_id)
}`}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
