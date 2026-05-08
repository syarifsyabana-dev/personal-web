const stacks = [
  {
    category: "Frontend",
    color: "cyan",
    items: [
      { name: "Next.js", level: 90 },
      { name: "React", level: 90 },
      { name: "TypeScript", level: 80 },
      { name: "TailwindCSS", level: 95 },
    ],
  },
  {
    category: "Backend",
    color: "violet",
    items: [
      { name: "CodeIgniter", level: 85 },
      { name: "Node.js", level: 75 },
      { name: "REST API", level: 85 },
      { name: "PHP", level: 80 },
    ],
  },
  {
    category: "Database & Tools",
    color: "emerald",
    items: [
      { name: "MySQL", level: 80 },
      { name: "PostgreSQL", level: 70 },
      { name: "Git & GitHub", level: 90 },
      { name: "Docker", level: 60 },
    ],
  },
];

const colorMap: Record<string, { bar: string; badge: string; label: string }> = {
  cyan: {
    bar: "bg-cyan-500",
    badge: "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20",
    label: "text-cyan-400",
  },
  violet: {
    bar: "bg-violet-500",
    badge: "bg-violet-500/10 text-violet-400 border border-violet-500/20",
    label: "text-violet-400",
  },
  emerald: {
    bar: "bg-emerald-500",
    badge: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20",
    label: "text-emerald-400",
  },
};

export default function TechStack() {
  return (
    <section id="stack" className="relative py-24 bg-[#080c1a]">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-175 h-100 rounded-full bg-violet-600/5 blur-[120px]" />
      </div>
      <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-white/8 to-transparent" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-card text-xs text-slate-400 mb-6">
            Tech Stack
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Yang Saya Gunakan
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Teknologi dan tools yang saya gunakan sehari-hari untuk membangun
            website dan aplikasi web.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {stacks.map((stack) => {
            const c = colorMap[stack.color];
            return (
              <div
                key={stack.category}
                className="glass-card rounded-2xl p-6 border border-white/6 hover:border-white/12 transition-all duration-300"
              >
                {/* Category badge */}
                <div className={`inline-flex text-xs font-medium px-2.5 py-1 rounded-md mb-5 ${c.badge}`}>
                  {stack.category}
                </div>

                <div className="space-y-4">
                  {stack.items.map((item) => (
                    <div key={item.name}>
                      <div className="flex justify-between items-center mb-1.5">
                        <span className="text-slate-300 text-sm">{item.name}</span>
                        <span className={`text-xs font-mono ${c.label}`}>{item.level}%</span>
                      </div>
                      <div className="w-full h-1.5 bg-white/6 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${c.bar} opacity-70`}
                          style={{ width: `${item.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
