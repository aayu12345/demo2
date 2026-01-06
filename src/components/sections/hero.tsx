"use client"

import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/ui/reveal"
import { ArrowRight, Star } from "lucide-react"

export function Hero() {
    return (
        <section className="relative min-h-[100dvh] flex items-center pt-28 overflow-hidden bg-background">
            {/* Background Image - Corporate/Luxury Vibe */}
            <div
                className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat transform scale-105 animate-[zoom-slow_20s_infinite_alternate]"
                style={{
                    // Using a new high-quality Unsplash image as requested
                    backgroundImage: "url('https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop')"
                }}
            />

            {/* Heavy layered overlays for maximum text contrast */}
            <div className="absolute inset-0 z-10 bg-black/50 sm:bg-black/40" />
            <div className="absolute inset-0 z-10 bg-gradient-to-r from-background via-background/90 to-transparent" />
            <div className="absolute inset-0 z-10 bg-gradient-to-t from-background via-transparent to-transparent opacity-80" />

            <div className="container mx-auto px-6 md:px-12 relative z-20 grid lg:grid-cols-2 gap-12 items-center h-full">
                <div className="space-y-6 sm:space-y-8 pt-8 md:pt-0 pb-12">
                    <Reveal>
                        <div className="inline-flex items-center gap-3 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full glass-panel border border-accent/20 bg-background/50 backdrop-blur-md">
                            <Star className="w-3 h-3 fill-accent text-accent" />
                            <span className="text-[10px] sm:text-xs font-bold tracking-widest text-accent uppercase">Premium Property Management</span>
                        </div>
                    </Reveal>

                    <Reveal delay={0.15}>
                        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold leading-[1.1] tracking-tight text-white drop-shadow-lg">
                            Smarter <span className="text-gradient-gold italic pr-2">Luxury</span>
                            <br />Short-Term Rentals.
                        </h1>
                    </Reveal>

                    <Reveal delay={0.3}>
                        <p className="text-base sm:text-lg md:text-xl text-slate-100 max-w-xl leading-relaxed font-light drop-shadow-md">
                            Partner with the industry leaders to maximize occupancy, optimize revenue streams, and scale your portfolio with <strong className="text-white font-medium">zero</strong> operational burden.
                        </p>
                    </Reveal>

                    <Reveal delay={0.45}>
                        <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 w-full sm:w-auto mt-4">
                            <Button
                                variant="gold"
                                size="lg"
                                className="group h-12 sm:h-14 px-8 text-base shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:shadow-[0_0_30px_rgba(212,175,55,0.5)] border border-transparent w-full sm:w-auto justify-center"
                            >
                                Schedule Consultation
                                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </Button>
                            <Button
                                variant="outline"
                                size="lg"
                                className="h-12 sm:h-14 px-8 text-base border-white/50 bg-black/40 text-white hover:bg-white hover:text-black hover:border-white w-full sm:w-auto transition-all justify-center"
                            >
                                Explore Services
                            </Button>
                        </div>
                    </Reveal>

                    {/* Trust Indicators - Mobile Optimized */}
                    <Reveal delay={0.6}>
                        <div className="pt-8 mt-4 border-t border-white/20 grid grid-cols-3 gap-4 sm:gap-8 text-sm font-medium text-slate-300">
                            <div className="text-center sm:text-left">
                                <span className="block text-2xl sm:text-3xl font-serif text-white mb-1">40%</span>
                                <span className="text-xs sm:text-sm opacity-80">Revenue Lift</span>
                            </div>
                            <div className="relative text-center sm:text-left">
                                <div className="absolute left-0 top-0 bottom-0 w-px bg-white/20 hidden sm:block"></div>
                                <span className="block text-2xl sm:text-3xl font-serif text-white mb-1">150+</span>
                                <span className="text-xs sm:text-sm opacity-80">Properties</span>
                            </div>
                            <div className="relative text-center sm:text-left">
                                <div className="absolute left-0 top-0 bottom-0 w-px bg-white/20 hidden sm:block"></div>
                                <span className="block text-2xl sm:text-3xl font-serif text-white mb-1">5.0</span>
                                <span className="text-xs sm:text-sm opacity-80">Avg Rating</span>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-white/50 animate-bounce cursor-pointer opacity-0 sm:opacity-100 transition-opacity">
                <span className="text-[10px] uppercase tracking-widest">Scroll</span>
                <div className="w-px h-12 bg-gradient-to-b from-white/50 to-transparent" />
            </div>
        </section>
    )
}
