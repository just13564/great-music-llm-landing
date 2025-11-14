function Footer() {
    return (
        <footer className="border-t border-white/5 bg-neutral-950 py-8">
            <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 text-xs text-neutral-400 md:flex-row md:items-center md:justify-between">
                <p>
                    © {new Date().getFullYear()} Great Music LLM. Orchestral services for
                    exceptional events.
                </p>
                <div className="flex flex-wrap gap-4">
                    <a href="#top" className="hover:text-amber-300">
                        Back to top
                    </a>
                    <span className="h-4 w-px bg-white/15" />
                    <span>Based in Montréal · available worldwide</span>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
