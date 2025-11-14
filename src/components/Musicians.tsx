const musicians = [
  {
    name: "Elena Moreau",
    role: "Artistic Director & Conductor",
    bio: "Specialist in 20th-century repertoire and cross-disciplinary collaborations.",
  },
  {
    name: "Jonas Richter",
    role: "Concertmaster",
    bio: "Leads our string sections with a focus on warmth, clarity, and flexibility across styles.",
  },
  {
    name: "Maya Tanaka",
    role: "Lead Pianist & Arranger",
    bio: "Bridges classical, jazz, and contemporary idioms to craft bespoke arrangements.",
  },
];

function Musicians() {
  return (
    <section
      id="musicians"
      className="border-t border-white/5 bg-neutral-950 py-16 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-300">
              Musicians
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-neutral-50 md:text-3xl">
              An ensemble built from first-call players.
            </h2>
          </div>
          <p className="max-w-xl text-sm text-neutral-300">
            Our network brings together principal players from leading
            orchestras, chamber groups, and contemporary ensembles.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {musicians.map((m) => (
            <article
              key={m.name}
              className="flex flex-col rounded-2xl border border-white/10 bg-neutral-900/70 p-5"
            >
              <div className="mb-4 h-20 w-20 rounded-full bg-gradient-to-br from-neutral-700 to-neutral-500" />
              <h3 className="text-sm font-semibold text-neutral-50">{m.name}</h3>
              <p className="text-xs font-medium text-amber-300">{m.role}</p>
              <p className="mt-3 text-sm text-neutral-300">{m.bio}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Musicians;
