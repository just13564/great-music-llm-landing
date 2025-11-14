function Hero() {
    return (
        <section
            id="top"
            className="relative overflow-hidden bg-gradient-to-b from-neutral-950 via-neutral-950 to-neutral-900"
        >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(251,191,36,0.16),_transparent_60%)]" />

            <div className="relative mx-auto flex max-w-6xl flex-col gap-12 px-4 py-16 md:flex-row md:items-center md:py-24">
                <div className="flex-1 space-y-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-300">
                        Orchestral excellence
                    </p>
                    <h1 className="text-balance text-4xl font-semibold tracking-tight text-neutral-50 md:text-5xl lg:text-6xl">
                        Live orchestras, curated for
                        <span className="text-amber-300"> unforgettable moments</span>.
                    </h1>
                    <p className="max-w-xl text-sm leading-relaxed text-neutral-300 md:text-base">
                        Great Music LLM brings together world-class musicians, conductors,
                        and arrangers to craft bespoke orchestral experiences for galas,
                        premieres, and private events.
                    </p>

                    <div className="flex flex-wrap gap-3">
                        <a
                            href="#contact"
                            className="rounded-full bg-amber-400 px-6 py-2.5 text-sm font-semibold text-neutral-950 shadow-sm transition hover:bg-amber-300"
                        >
                            Request a consultation
                        </a>
                        <a
                            href="#services"
                            className="rounded-full border border-white/15 px-6 py-2.5 text-sm font-medium text-neutral-100 hover:border-amber-300 hover:text-amber-300"
                        >
                            Explore our services
                        </a>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-6 text-xs text-neutral-400">
                        <div>
                            <p className="font-semibold text-neutral-200">120+ concerts</p>
                            <p>performed for leading institutions each season</p>
                        </div>
                        <div>
                            <p className="font-semibold text-neutral-200">Fully scalable</p>
                            <p>from chamber ensembles to full symphony orchestra</p>
                        </div>
                    </div>
                </div>

                <div className="flex-1">
                    <div className="relative mx-auto max-w-md rounded-3xl border border-white/10 bg-white/5 p-4 shadow-xl backdrop-blur">
                        <div className="rounded-2xl bg-black/60 p-4">
                            <div className="mb-4 flex items-center justify-between text-xs text-neutral-300">
                                <span>Highlight performance</span>
                                <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                                    Booking now
                                </span>
                            </div>
                            <h2 className="text-lg font-semibold text-neutral-50">
                                “Symphonic Night at the Museum”
                            </h2>
                            <p className="mt-1 text-xs text-neutral-300">
                                Immersive orchestral program designed for museum late-night
                                openings and private viewings.
                            </p>
                            <dl className="mt-4 grid grid-cols-2 gap-3 text-[11px] text-neutral-300">
                                <div>
                                    <dt className="text-neutral-400">Ensemble</dt>
                                    <dd>26 musicians + conductor</dd>
                                </div>
                                <div>
                                    <dt className="text-neutral-400">Repertoire</dt>
                                    <dd>Classical core, film scores, commissions</dd>
                                </div>
                                <div>
                                    <dt className="text-neutral-400">Ideal for</dt>
                                    <dd>Gala events, patron evenings</dd>
                                </div>
                                <div>
                                    <dt className="text-neutral-400">Lead time</dt>
                                    <dd>8–12 weeks</dd>
                                </div>
                            </dl>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Hero;
