const testimonials = [
    {
        quote:
            "Great Music LLM shaped an evening that felt both intimate and monumental. Our guests are still talking about it.",
        name: "Director of Development",
        org: "European Art Museum",
    },
    {
        quote:
            "The ensemble adapted seamlessly to our production schedule and delivered performances that elevated every scene.",
        name: "Executive Producer",
        org: "Feature Film Studio",
    },
    {
        quote:
            "From first conversation to final encore, the process was precise, calm, and deeply musical.",
        name: "Head of Events",
        org: "Global Luxury Brand",
    },
];

function Testimonials() {
    return (
        <section className="border-t border-white/5 bg-neutral-950 py-16 md:py-20">
            <div className="mx-auto max-w-6xl px-4">
                <div className="mb-10">
                    <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-300">
                        Testimonials
                    </p>
                    <h2 className="mt-2 text-2xl font-semibold text-neutral-50 md:text-3xl">
                        Trusted by curators, producers, and institutions.
                    </h2>
                </div>

                <div className="grid gap-6 md:grid-cols-3">
                    {testimonials.map((t) => (
                        <figure
                            key={t.name + t.org}
                            className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-neutral-900/70 p-5"
                        >
                            <blockquote className="text-sm text-neutral-200">
                                “{t.quote}”
                            </blockquote>
                            <figcaption className="mt-4 text-xs text-neutral-400">
                                <div className="font-semibold text-neutral-100">{t.name}</div>
                                <div>{t.org}</div>
                            </figcaption>
                        </figure>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Testimonials;
