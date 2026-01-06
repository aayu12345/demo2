"use client"

import React, { useState } from "react"
import { Reveal } from "@/components/ui/reveal"
import { ArrowUpRight } from "lucide-react"
import { cn } from "@/components/ui/button"

const services = [
    {
        id: "01",
        title: "Revenue Optimization",
        description: "We utilize proprietary algorithms to adjust pricing in real-time, ensuring you capture maximum revenue during peaks and maintain occupancy during lows.",
        image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=1000&auto=format&fit=crop" // Finance/Graph vibe
    },
    {
        id: "02",
        title: "Full-Service Management",
        description: "From 24/7 guest communication to absolute white-glove housekeeping. We handle the entire lifecycle of the reservation.",
        image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=1000&auto=format&fit=crop" // Bedroom
    },
    {
        id: "03",
        title: "Interior Design & Staging",
        description: "Our in-house design team transforms properties into highly desirable, 'Instagrammable' experiences that drive clicks and bookings.",
        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1000&auto=format&fit=crop" // Living Room
    },
    {
        id: "04",
        title: "Asset Protection",
        description: "Rigorous guest screening, $5M liability insurance coverage, and smart monitoring systems to keep your investment safe.",
        image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=1000&auto=format&fit=crop" // Smart lock/security
    }
]

export function Services() {
    const [activeService, setActiveService] = useState(0)

    return (
        <section id="services" className="py-24 bg-[#020617] relative overflow-hidden">
            <div className="container mx-auto px-6 md:px-12 relative z-10">

                <div className="mb-20">
                    <Reveal>
                        <span className="text-accent text-sm font-bold tracking-widest uppercase mb-4 block">Our Expertise</span>
                        <h2 className="text-4xl md:text-6xl font-serif font-bold text-white max-w-2xl leading-[1.1]">
                            Elevating Property Management.
                        </h2>
                    </Reveal>
                </div>

                <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
                    {/* Left: Service List */}
                    <div className="lg:col-span-5 flex flex-col gap-2">
                        {services.map((service, index) => (
                            <div
                                key={index}
                                className={cn(
                                    "group relative p-6 cursor-pointer border-l-2 transition-all duration-500",
                                    activeService === index
                                        ? "border-accent bg-white/5"
                                        : "border-white/10 hover:border-white/30"
                                )}
                                onMouseEnter={() => setActiveService(index)}
                            >
                                <div className="flex items-baseline justify-between mb-2">
                                    <h3 className={cn(
                                        "text-2xl font-serif font-bold transition-colors duration-300",
                                        activeService === index ? "text-white" : "text-slate-500 group-hover:text-slate-300"
                                    )}>
                                        {service.title}
                                    </h3>
                                    <span className="text-xs font-mono text-slate-600">/{service.id}</span>
                                </div>

                                <div className={cn(
                                    "grid transition-all duration-500 ease-in-out overflow-hidden",
                                    activeService === index ? "grid-rows-[1fr] opacity-100 opacity-100" : "grid-rows-[0fr] opacity-0"
                                )}>
                                    <div className="min-h-0">
                                        <p className="text-slate-400 leading-relaxed pt-2 text-sm">{service.description}</p>
                                        <div className="flex items-center gap-2 text-accent text-xs font-bold tracking-widest uppercase mt-4">
                                            Explore <ArrowUpRight className="w-4 h-4" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Right: Dynamic Image Display */}
                    <div className="lg:col-span-7 relative h-[600px] rounded-3xl overflow-hidden hidden lg:block border border-white/10">
                        {services.map((service, index) => (
                            <div
                                key={index}
                                className={cn(
                                    "absolute inset-0 transition-opacity duration-700 ease-in-out bg-cover bg-center",
                                    activeService === index ? "opacity-100 scale-100" : "opacity-0 scale-105"
                                )}
                                style={{ backgroundImage: `url('${service.image}')` }}
                            >
                                <div className="absolute inset-0 bg-black/20" /> {/* Subtle darkening */}
                            </div>
                        ))}

                        {/* Glass Info Card Overlay */}
                        <div className="absolute bottom-8 right-8 left-8 p-6 bg-black/40 backdrop-blur-md border border-white/10 rounded-2xl flex justify-between items-center text-white/90">
                            <span className="font-medium">Premium Service Standard</span>
                            <div className="flex gap-2">
                                <div className="w-2 h-2 rounded-full bg-red-500" />
                                <div className="w-2 h-2 rounded-full bg-yellow-500" />
                                <div className="w-2 h-2 rounded-full bg-green-500" />
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    )
}
