"use client"

import { Reveal } from "@/components/ui/reveal"

const brands = [
    "Airbnb", "VRBO", "Booking.com", "Expedia", "Marriott Homes", "TripAdvisor"
]

export function TrustedBy() {
    return (
        <section className="py-10 bg-black border-y border-white/5 overflow-hidden">
            <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center gap-8 md:gap-16">
                <p className="text-slate-500 text-sm font-semibold tracking-widest uppercase whitespace-nowrap">
                    Trusted Partners
                </p>
                <div className="flex flex-wrap justify-center md:justify-start gap-8 md:gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                    {brands.map((brand, i) => (
                        <span key={i} className="text-xl md:text-2xl font-serif font-bold text-white/40 hover:text-white transition-colors cursor-default">
                            {brand}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    )
}
