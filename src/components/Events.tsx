const events = [
    {
        title: "Winter Gala: Light & Shadow",
        venue: "Théâtre Lumière",
        city: "Montréal",
        date: "February 2026",
    },
    {
        title: "Strings in the Atrium",
        venue: "Kunsthalle Central",
        city: "Berlin",
        date: "April 2026",
    },
    {
        title: "Scores for a New City",
        venue: "Harbourfront Pavilion",
        city: "Toronto",
        date: "June 2026",
    },
];

function Events() {
    return (
        <section
            id="events"
            className="border-t border-white/5 bg-neutral-950 py-16 md:py-20"
        >
            <div className="mx-auto max-w-6xl px-4">
                <div className="mb-8 flex items-end justify-between gap-4">
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-300">
                            Programmes
                        </p>
                        <h2 className="mt-2 text-2xl font-semibold text-neutral-50 md:text-3xl">
                            Recent & upcoming highlights.
                        </h2>
                    </div>
                </div>

                <div className="overflow-hidden rounded-2xl border border-white/10 bg-neutral-900/70">
                    <table className="min-w-full text-left text-sm">
                        <thead className="border-b border-white/10 bg-white/5 text-xs uppercase tracking-wide text-neutral-400">
                            <tr>
                                <th className="px-4 py-3">Programme</th>
                                <th className="px-4 py-3">Venue</th>
                                <th className="px-4 py-3">City</th>
                                <th className="px-4 py-3">Season</th>
                            </tr>
                        </thead>
                        <tbody>
                            {events.map((e, idx) => (
                                <tr
                                    key={e.title}
                                    className={
                                        idx % 2 === 0
                                            ? "border-t border-white/5 bg-neutral-900/60"
                                            : "border-t border-white/5 bg-neutral-900/40"
                                    }
                                >
                                    <td className="px-4 py-3 text-neutral-50">{e.title}</td>
                                    <td className="px-4 py-3 text-neutral-200">{e.venue}</td>
                                    <td className="px-4 py-3 text-neutral-200">{e.city}</td>
                                    <td className="px-4 py-3 text-neutral-300">{e.date}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </section>
    );
}

export default Events;
