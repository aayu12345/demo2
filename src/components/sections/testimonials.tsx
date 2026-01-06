"use client"

import { Reveal } from "@/components/ui/reveal"
import { Quote } from "lucide-react"

export function Testimonials() {
    return (
        <section className="py-24 relative overflow-hidden bg-[#0a0a0a]">
            {/* Background Decor */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-accent/5 via-transparent to-transparent opacity-40"></div>

            <div className="container mx-auto px-6 md:px-12 relative z-10">
                <Reveal width="100%">
                    <div className="max-w-5xl mx-auto text-center">

                        {/* Quote Icon */}
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 mb-10 border border-accent/20">
                            <Quote className="w-8 h-8 text-accent fill-accent" />
                        </div>

                        <blockquote className="text-3xl md:text-4xl lg:text-5xl font-serif font-medium text-white leading-[1.3] mb-12 drop-shadow-sm">
                            "STR Brains transformed our short-term rental operations. Occupancy rates increased by
                            <span className="text-accent relative inline-block mx-2">
                                40%
                                <svg className="absolute w-full h-3 -bottom-1 left-0 text-accent opacity-30" viewBox="0 0 100 10" preserveAspectRatio="none">
                                    <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="2" fill="none" />
                                </svg>
                            </span>,
                            operations became seamlessly efficient, and we finally achieved the peace of mind we were seeking."
                        </blockquote>

                        <div className="flex flex-col items-center gap-4">
                            <div className="w-16 h-1 bg-gradient-to-r from-transparent via-accent to-transparent opacity-50"></div>
                            <cite className="not-italic flex flex-col items-center">
                                <span className="text-xl font-bold text-white tracking-wide">Timothy Darling</span>
                                <span className="text-slate-400 text-sm mt-1 uppercase tracking-widest font-semibold">Property Owner • San Diego, CA</span>
                            </cite>
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    )
}
