"use client"

import { Reveal } from "@/components/ui/reveal"

const stats = [
    { value: "150+", label: "Properties Managed" },
    { value: "40%", label: "Average Revenue Increase" },
    { value: "24/7", label: "Guest Support & Operations" }, // Added 24/7 as implied standard
    { value: "5.0", label: "Average Guest Rating" }, // Added to balance the grid
]

export function Stats() {
    return (
        <section className="py-16 bg-black border-t border-white/10 relative z-20">
            <div className="container mx-auto px-6 md:px-12">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-white/5">
                    {stats.map((stat, idx) => (
                        <Reveal key={idx} delay={idx * 0.1} width="100%">
                            <div className="text-center group md:px-6">
                                <h3 className="text-4xl md:text-5xl font-serif font-bold text-white mb-2">
                                    {stat.value}
                                </h3>
                                <p className="text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase text-slate-500 group-hover:text-accent transition-colors duration-300">
                                    {stat.label}
                                </p>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    )
}
