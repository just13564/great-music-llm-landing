import { useState } from "react";

function Header() {
    const [open, setOpen] = useState(false);

    const navItems = [
        { href: "#services", label: "Services" },
        { href: "#musicians", label: "Musicians" },
        { href: "#events", label: "Events" },
        { href: "#contact", label: "Contact" },
    ];

    return (
        <header className="sticky top-0 z-30 border-b border-white/5 bg-neutral-950/80 backdrop-blur">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:py-4">
                <a href="#top" className="flex items-baseline gap-2">
                    <span className="text-sm font-semibold tracking-[0.25em] text-amber-400">
                        GREAT MUSIC
                    </span>
                    <span className="text-xs font-medium text-neutral-400">LLM</span>
                </a>

                <nav className="hidden items-center gap-8 text-sm font-medium text-neutral-200 md:flex">
                    {navItems.map((item) => (
                        <a
                            key={item.href}
                            href={item.href}
                            className="transition hover:text-amber-300"
                        >
                            {item.label}
                        </a>
                    ))}
                    <a
                        href="#contact"
                        className="rounded-full bg-amber-400 px-4 py-2 text-xs font-semibold text-neutral-950 shadow-sm transition hover:bg-amber-300"
                    >
                        Book an event
                    </a>
                </nav>

                {/* Mobile menu button */}
                <button
                    type="button"
                    className="inline-flex items-center justify-center rounded-full border border-white/10 p-2 text-neutral-200 md:hidden"
                    onClick={() => setOpen((v) => !v)}
                    aria-label="Toggle navigation"
                >
                    <span className="h-[2px] w-4 bg-current" />
                </button>
            </div>

            {/* Mobile nav */}
            {open && (
                <div className="border-t border-white/5 bg-neutral-950 md:hidden">
                    <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3 text-sm">
                        {navItems.map((item) => (
                            <a
                                key={item.href}
                                href={item.href}
                                className="rounded-md px-2 py-2 text-neutral-100 hover:bg-white/5"
                                onClick={() => setOpen(false)}
                            >
                                {item.label}
                            </a>
                        ))}
                        <a
                            href="#contact"
                            className="mt-2 rounded-full bg-amber-400 px-4 py-2 text-center text-xs font-semibold text-neutral-950"
                            onClick={() => setOpen(false)}
                        >
                            Book an event
                        </a>
                    </nav>
                </div>
            )}
        </header>
    );
}

export default Header;
