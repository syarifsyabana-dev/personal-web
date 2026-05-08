const steps = [
  {
    number: "01",
    title: "Discovery",
    description:
      "Memahami kebutuhan, tujuan, dan target pengguna project secara mendalam sebelum mulai.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
        />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Design",
    description:
      "Mendesain tampilan modern, mobile-friendly, dan sesuai dengan tujuan serta identitas project.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
        />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Development",
    description:
      "Membangun website dan sistem sesuai kebutuhan dengan teknologi modern dan performa tinggi.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
        />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Deployment",
    description:
      "Deploy ke production server. Project langsung online dan siap digunakan.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
        />
      </svg>
    ),
  },
];

export default function Workflow() {
  return (
    <section id="workflow" className="relative py-24 bg-[#080c1a]">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-175 h-100 rounded-full bg-violet-600/5 blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-card text-xs text-slate-400 mb-6">
            Workflow
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Proses Kerja yang Jelas
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Dari konsultasi sampai launch, semua prosesnya terstruktur dan transparan.
          </p>
        </div>

        {/* Desktop: horizontal steps */}
        <div className="hidden md:grid md:grid-cols-4 gap-6 relative">
          {/* Connecting line */}
          <div className="absolute top-8 left-[12.5%] right-[12.5%] h-px bg-linear-to-r from-transparent via-white/8 to-transparent" />

          {steps.map((step) => (
            <div key={step.number} className="relative flex flex-col items-center text-center pt-2">
              {/* Step icon */}
              <div className="relative z-10 w-16 h-16 rounded-2xl glass-card border border-white/10 flex items-center justify-center text-cyan-400 mb-5 bg-[#080c1a]">
                {step.icon}
                <span className="absolute -top-2 -right-2 text-[10px] font-mono text-slate-500 bg-[#0d1525] border border-white/6 rounded-md px-1.5 py-0.5">
                  {step.number}
                </span>
              </div>
              <h3 className="text-white font-semibold mb-2">{step.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>

        {/* Mobile: vertical steps */}
        <div className="md:hidden flex flex-col gap-5 relative pl-8">
          {/* Vertical line */}
          <div className="absolute left-3 top-4 bottom-4 w-px bg-linear-to-b from-transparent via-white/8 to-transparent" />

          {steps.map((step) => (
            <div key={step.number} className="relative">
              {/* Dot */}
              <div className="absolute -left-8 top-4 w-2 h-2 rounded-full bg-cyan-500/60 ring-4 ring-cyan-500/10" />
              <div className="glass-card rounded-2xl p-5 border border-white/6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400 shrink-0">
                    {step.icon}
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-slate-500">{step.number}</div>
                    <h3 className="text-white font-semibold text-sm">{step.title}</h3>
                  </div>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
