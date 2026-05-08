const projects = [
  {
    id: "01",
    title: "Landing Page & Company Profile",
    description:
      "Website modern dan conversion-focused untuk bisnis yang ingin tampil profesional dan mendapatkan lebih banyak leads secara online.",
    tags: ["Mobile Friendly", "SEO Ready", "Fast Loading", "CTA Optimal", "Modern Design"],
    color: "cyan" as const,
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
        />
      </svg>
    ),
    href: "#",
  },
  {
    id: "02",
    title: "Web App & Dashboard",
    description:
      "Aplikasi web full stack dengan dashboard interaktif, manajemen data, autentikasi user, dan antarmuka yang intuitif.",
    tags: ["Full Stack", "Auth System", "Data Management", "REST API", "Responsive UI"],
    color: "violet" as const,
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z"
        />
      </svg>
    ),
    href: "#",
  },
  {
    id: "03",
    title: "Portfolio & Personal Site",
    description:
      "Website personal yang menampilkan karya, skill, dan cerita profesional dengan desain yang elegan dan berkesan.",
    tags: ["Personal Branding", "Blog Ready", "Dark Mode", "Smooth Animation", "CMS"],
    color: "emerald" as const,
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
        />
      </svg>
    ),
    href: "#",
  },
];

const colorMap = {
  cyan: {
    iconBg: "bg-cyan-500/10",
    iconText: "text-cyan-400",
    tagBg: "bg-cyan-500/10 text-cyan-400",
    hoverBorder: "hover:border-cyan-500/30",
    badge: "bg-cyan-500/[0.08] text-cyan-400 border border-cyan-500/20",
    link: "text-cyan-400",
  },
  violet: {
    iconBg: "bg-violet-500/10",
    iconText: "text-violet-400",
    tagBg: "bg-violet-500/10 text-violet-400",
    hoverBorder: "hover:border-violet-500/30",
    badge: "bg-violet-500/[0.08] text-violet-400 border border-violet-500/20",
    link: "text-violet-400",
  },
  emerald: {
    iconBg: "bg-emerald-500/10",
    iconText: "text-emerald-400",
    tagBg: "bg-emerald-500/10 text-emerald-400",
    hoverBorder: "hover:border-emerald-500/30",
    badge: "bg-emerald-500/[0.08] text-emerald-400 border border-emerald-500/20",
    link: "text-emerald-400",
  },
};

export default function DemoProjects() {
  return (
    <section id="demo" className="relative py-24 bg-[#080c1a]">
      {/* Aurora accent */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-200 h-100 rounded-full bg-violet-600/5 blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-card text-xs text-slate-400 mb-6">
            Projects
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Project yang Pernah Saya Bangun
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Beberapa contoh jenis project yang sudah saya kerjakan — dari website
            sederhana hingga aplikasi web yang lebih kompleks.
          </p>
        </div>

        {/* Project cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project) => {
            const colors = colorMap[project.color];
            return (
              <div
                key={project.id}
                className={`glass-card rounded-2xl p-6 border border-white/6 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${colors.hoverBorder} group`}
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-5">
                  <div
                    className={`w-12 h-12 rounded-xl ${colors.iconBg} ${colors.iconText} flex items-center justify-center`}
                  >
                    {project.icon}
                  </div>
                  <span className={`text-xs font-mono px-2 py-1 rounded-md ${colors.badge}`}>
                    {project.id}
                  </span>
                </div>

                {/* Content */}
                <h3 className="text-white font-semibold text-lg mb-3">{project.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-5">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span key={tag} className={`text-xs px-2 py-1 rounded-md ${colors.tagBg}`}>
                      {tag}
                    </span>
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
