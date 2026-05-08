const experiences = [
  {
    company: "LaWaveDesign",
    abbr: "LW",
    role: "Fullstack Web Developer",
    period: "Feb 2016 � Okt 2017",
    duration: "1 yr 9 mos",
    description:
      "Membangun website untuk klien di berbagai industri mulai dari company profile hingga e-commerce sederhana.",
    tags: ["HTML/CSS", "JavaScript", "PHP", "Web Design"],
    color: "cyan" as const,
    current: false,
  },
  {
    company: "Truvel",
    abbr: "TR",
    role: "Fullstack Web Developer",
    period: "Nov 2017 � Jun 2018",
    duration: "8 mos",
    description:
      "Mengembangkan platform pemesanan perjalanan dan sistem manajemen paket wisata berbasis web.",
    tags: ["HTML/CSS", "JavaScript", "PHP", "Bootstrap"],
    color: "violet" as const,
    current: false,
  },
  {
    company: "Kwadran Lima · Client: Astra International",
    abbr: "KL",
    role: "Frontend Web Developer",
    period: "Jul 2018 - Jan 2019",
    duration: "7 mos",
    description:
      "Ditempatkan di Astra International sebagai outsource developer untuk membangun antarmuka aplikasi order sparepart online — dari katalog produk hingga alur pemesanan yang intuitif.",
    tags: ["HTML/CSS", "JavaScript", "React", "SCSS"],
    color: "emerald" as const,
    current: false,
  },
  {
    company: "PT Interdata Media (SCAP ERP)",
    abbr: "IM",
    role: "Frontend Web Developer",
    period: "Feb 2019 - Nov 2020",
    duration: "1 yr 9 mos",
    description:
      "Mengembangkan antarmuka produk SaaS SCAP ERP — solusi manajemen bisnis berbasis cloud yang melayani berbagai industri mulai dari F&B, distribusi, hingga manufaktur.",
    tags: ["React", "JavaScript", "REST API", "Redux"],
    color: "cyan" as const,
    current: false,
  },
  {
    company: "PT Makmur Prima Trading",
    abbr: "MP",
    role: "Frontend Web Developer",
    period: "Dec 2020 � Sep 2023",
    duration: "2 yrs 10 mos",
    description:
      "Mengembangkan sistem internal perusahaan trading, dashboard monitoring, dan integrasi data bisnis.",
    tags: ["React", "TypeScript", "REST API", "Tailwind"],
    color: "violet" as const,
    current: false,
  },
  {
    company: "Axa Mandiri Financial Services",
    abbr: "AM",
    role: "Frontend Web Developer",
    period: "Okt 2023 � Sekarang",
    duration: "Ongoing",
    description:
      "Membangun antarmuka web sales tools dan berbagai aplikasi internal, serta mengintegrasikan sistem lintas divisi untuk mendukung operasional bisnis asuransi jiwa skala nasional.",
    tags: ["React", "TypeScript", "Next.js", "REST API"],
    color: "emerald" as const,
    current: true,
  },
];

const colorMap = {
  cyan: {
    abbr: "bg-cyan-500/15 text-cyan-400 border border-cyan-500/30",
    dot: "bg-cyan-500",
    glow: "shadow-cyan-500/20",
    badge: "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20",
    tagBg: "bg-cyan-500/10 text-cyan-400",
    period: "text-cyan-400",
    hover: "hover:border-cyan-500/20",
  },
  violet: {
    abbr: "bg-violet-500/15 text-violet-400 border border-violet-500/30",
    dot: "bg-violet-500",
    glow: "shadow-violet-500/20",
    badge: "bg-violet-500/10 text-violet-400 border border-violet-500/20",
    tagBg: "bg-violet-500/10 text-violet-400",
    period: "text-violet-400",
    hover: "hover:border-violet-500/20",
  },
  emerald: {
    abbr: "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30",
    dot: "bg-emerald-500",
    glow: "shadow-emerald-500/20",
    badge: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20",
    tagBg: "bg-emerald-500/10 text-emerald-400",
    period: "text-emerald-400",
    hover: "hover:border-emerald-500/20",
  },
};

const stats = [
  { value: "9+", label: "Tahun Pengalaman" },
  { value: "6", label: "Perusahaan" },
  { value: "3", label: "Stack Berbeda" },
];

export default function WorkExperience() {
  return (
    <section id="experience" className="relative py-24 bg-[#0d1121]">
      {/* Aurora accent */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 right-0 w-96 h-96 -translate-y-1/2 rounded-full bg-violet-600/4 blur-[120px]" />
        <div className="absolute top-1/2 left-0 w-80 h-80 -translate-y-1/2 rounded-full bg-cyan-500/4 blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-card text-xs text-slate-400 mb-6">
            Pengalaman
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Perjalanan{" "}
            <span className="gradient-text">Karir Saya</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Lebih dari 9 tahun membangun produk digital di berbagai industri.
          </p>
        </div>

        {/* Stats bar */}
        <div className="grid grid-cols-3 gap-4 mb-14">
          {stats.map((s) => (
            <div
              key={s.label}
              className="glass-card rounded-xl p-4 border border-white/6 text-center"
            >
              <div className="text-2xl font-bold gradient-text mb-0.5">{s.value}</div>
              <div className="text-xs text-slate-400">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical connector line */}
          <div className="absolute left-6.75 top-8 bottom-8 w-px bg-linear-to-b from-white/10 via-white/6 to-transparent hidden sm:block" />

          <div className="space-y-4">
            {experiences.map((exp, i) => {
              const colors = colorMap[exp.color];
              return (
                <div key={i} className="relative flex gap-5">
                  {/* Left: dot + abbr badge */}
                  <div className="hidden sm:flex flex-col items-center shrink-0 pt-5">
                    <div
                      className={`w-14 h-14 rounded-2xl ${colors.abbr} flex items-center justify-center text-sm font-bold z-10 ${exp.current ? `shadow-lg ${colors.glow}` : ""}`}
                    >
                      {exp.abbr}
                    </div>
                  </div>

                  {/* Card */}
                  <div
                    className={`flex-1 glass-card rounded-2xl p-5 border border-white/6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg ${colors.hover} ${exp.current ? `border-white/10 shadow-md ${colors.glow}` : ""}`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                      <div>
                        {/* Mobile abbr */}
                        <span className={`sm:hidden inline-flex items-center justify-center w-9 h-9 rounded-xl text-xs font-bold mr-2 ${colors.abbr}`}>
                          {exp.abbr}
                        </span>
                        <div className="inline">
                          <h3 className="inline text-white font-semibold text-base leading-tight">
                            {exp.role}
                          </h3>
                        </div>
                        <p className="text-slate-400 text-sm mt-0.5 flex items-center gap-2">
                          {exp.company}
                          {exp.current && (
                            <span className="inline-flex items-center gap-1 text-emerald-400 text-xs">
                              <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                              </span>
                              Saat ini
                            </span>
                          )}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0 flex-wrap">
                        <span className={`text-xs font-mono ${colors.period}`}>{exp.period}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${colors.badge}`}>{exp.duration}</span>
                      </div>
                    </div>

                    <p className="text-slate-400 text-sm leading-relaxed mb-4">
                      {exp.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {exp.tags.map((tag) => (
                        <span key={tag} className={`text-xs px-2.5 py-1 rounded-lg ${colors.tagBg}`}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
