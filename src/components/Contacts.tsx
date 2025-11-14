function Contacts() {
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
    };

    return (
        <section
            id="contact"
            className="border-t border-white/5 bg-neutral-950 py-16 md:py-20"
        >
            <div className="mx-auto max-w-6xl px-4">
                <div className="mb-8 max-w-xl">
                    <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-300">
                        Contact
                    </p>
                    <h2 className="mt-2 text-2xl font-semibold text-neutral-50 md:text-3xl">
                        Tell us about your stage, audience, and vision.
                    </h2>
                    <p className="mt-3 text-sm text-neutral-300">
                        Share a few details about your event and we’ll follow up with a
                        tailored orchestral proposal and timeline.
                    </p>
                </div>

                <div className="grid gap-10 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
                    <form
                        onSubmit={handleSubmit}
                        className="space-y-4 rounded-2xl border border-white/10 bg-neutral-900/70 p-6"
                    >
                        <div className="grid gap-4 md:grid-cols-2">
                            <div>
                                <label className="block text-xs font-medium text-neutral-300">
                                    Name
                                </label>
                                <input
                                    type="text"
                                    className="mt-1 w-full rounded-md border border-white/10 bg-neutral-950 px-3 py-2 text-sm text-neutral-100 outline-none ring-0 focus:border-amber-300"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-neutral-300">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    className="mt-1 w-full rounded-md border border-white/10 bg-neutral-950 px-3 py-2 text-sm text-neutral-100 outline-none ring-0 focus:border-amber-300"
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-medium text-neutral-300">
                                Organisation / venue
                            </label>
                            <input
                                type="text"
                                className="mt-1 w-full rounded-md border border-white/10 bg-neutral-950 px-3 py-2 text-sm text-neutral-100 outline-none ring-0 focus:border-amber-300"
                            />
                        </div>

                        <div className="grid gap-4 md:grid-cols-2">
                            <div>
                                <label className="block text-xs font-medium text-neutral-300">
                                    Event date (approx.)
                                </label>
                                <input
                                    type="text"
                                    placeholder="e.g. October 2026"
                                    className="mt-1 w-full rounded-md border border-white/10 bg-neutral-950 px-3 py-2 text-sm text-neutral-100 outline-none ring-0 focus:border-amber-300"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-neutral-300">
                                    Ensemble size
                                </label>
                                <select className="mt-1 w-full rounded-md border border-white/10 bg-neutral-950 px-3 py-2 text-sm text-neutral-100 outline-none ring-0 focus:border-amber-300">
                                    <option>Undecided</option>
                                    <option>Chamber (5–12 musicians)</option>
                                    <option>Medium (13–30 musicians)</option>
                                    <option>Full orchestra (30+ musicians)</option>
                                </select>
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-medium text-neutral-300">
                                Event description
                            </label>
                            <textarea
                                rows={4}
                                className="mt-1 w-full rounded-md border border-white/10 bg-neutral-950 px-3 py-2 text-sm text-neutral-100 outline-none ring-0 focus:border-amber-300"
                                placeholder="Share the setting, audience, and any repertoire ideas you already have."
                            />
                        </div>

                        <button
                            type="submit"
                            className="rounded-full bg-amber-400 px-6 py-2.5 text-sm font-semibold text-neutral-950 shadow-sm transition hover:bg-amber-300"
                        >
                            Submit enquiry
                        </button>
                    </form>

                    <div className="space-y-4 text-sm text-neutral-300">
                        <div>
                            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-400">
                                Typical timeline
                            </h3>
                            <p className="mt-2">
                                For full orchestral productions, we recommend an 8–16 week lead
                                time to align repertoire, rehearsal schedules, and technical
                                requirements.
                            </p>
                        </div>
                        <div>
                            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-400">
                                Technical partners
                            </h3>
                            <p className="mt-2">
                                We happily integrate with your existing production team or can
                                recommend trusted audio and staging partners in major cities.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Contacts;
