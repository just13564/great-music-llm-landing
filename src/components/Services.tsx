const services = [
    {
        title: "Signature gala programmes",
        description:
            "Tailored orchestral sets for fundraising galas, award ceremonies, and institutional celebrations.",
    },
    {
        title: "Film & game scoring sessions",
        description:
            "Studio-ready ensembles with click-track experience for scoring sessions and live-to-picture events.",
    },
    {
        title: "Curated chamber evenings",
        description:
            "Intimate strings, winds, or mixed ensembles designed for salons, private dinners, and brand launches.",
    },
    {
        title: "Educational & outreach projects",
        description:
            "Custom programmes that connect your audience to repertoire, composers, and the stories behind the music.",
    },
];

function Services() {
    return (
        <section
            id="services"
            className="border-t border-white/5 bg-neutral-950 py-16 md:py-20"
        >
            <div className="mx-auto max-w-6xl px-4">
                <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-300">
                            Services
                        </p>
                        <h2 className="mt-2 text-2xl font-semibold text-neutral-50 md:text-3xl">
                            Orchestral experiences, from concept to final note.
                        </h2>
                    </div>
                    <p className="max-w-xl text-sm text-neutral-300">
                        We collaborate closely with artistic directors, producers, and event
                        teams to design programmes that reflect your space, audience, and
                        story.
                    </p>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                    {services.map((service) => (
                        <div
                            key={service.title}
                            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-neutral-900/70 p-6 transition hover:border-amber-300/70 hover:bg-neutral-900"
                        >
                            <div className="absolute inset-0 opacity-0 group-hover:opacity-100">
                                <div className="pointer-events-none h-full w-full bg-gradient-to-br from-amber-500/10 via-transparent to-amber-300/10" />
                            </div>
                            <div className="relative space-y-3">
                                <h3 className="text-base font-semibold text-neutral-50">
                                    {service.title}
                                </h3>
                                <p className="text-sm text-neutral-300">
                                    {service.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Services;
