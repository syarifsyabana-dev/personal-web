const services = [
  {
    title: "Frontend Development",
    description:
      "Membangun antarmuka web yang responsif, cepat, dan modern menggunakan React, Next.js, dan TailwindCSS.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
        />
      </svg>
    ),
  },
  {
    title: "Landing Page",
    description:
      "Landing page conversion-focused yang dirancang untuk menarik perhatian, membangun trust, dan mendorong aksi.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    title: "Full Stack Web App",
    description:
      "Membangun aplikasi web end-to-end dengan backend API, database, autentikasi, dan dashboard admin.",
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
    title: "CMS & Admin Panel",
    description:
      "Dashboard internal yang mudah digunakan untuk mengelola konten, data, dan pengaturan aplikasi.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z"
        />
      </svg>
    ),
  },
  {
    title: "API Integration",
    description:
      "Menghubungkan website atau aplikasi dengan layanan pihak ketiga seperti payment gateway, maps, notifikasi, dan lainnya.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
        />
      </svg>
    ),
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-24 bg-[#080c1a]">
      {/* Aurora */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute bottom-0 right-0 w-150 h-125 rounded-full bg-cyan-500/4 blur-[120px]" />
        <div className="absolute top-0 left-0 w-100 h-100 rounded-full bg-emerald-500/3 blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-card text-xs text-slate-400 mb-6">
            Services
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Layanan yang Tersedia
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Dari website statis hingga aplikasi web yang kompleks — semua dikerjakan
            dengan standar kode yang bersih dan performa tinggi.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service) => (
            <div
              key={service.title}
              className="glass-card rounded-2xl p-6 border border-white/6 hover:border-white/12 transition-all duration-300 group hover:-translate-y-0.5"
            >
              <div className="w-10 h-10 rounded-lg bg-linear-to-br from-cyan-500/10 to-violet-500/10 flex items-center justify-center text-cyan-400 mb-4 group-hover:from-cyan-500/20 group-hover:to-violet-500/20 transition-all duration-300">
                {service.icon}
              </div>
              <h3 className="text-white font-semibold mb-2">{service.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{service.description}</p>
            </div>
          ))}

          {/* Custom card */}
          <div className="glass-card rounded-2xl p-6 border border-dashed border-white/10 flex flex-col items-center justify-center text-center gap-3 hover:border-white/20 transition-all duration-300">
            <div className="text-slate-500 text-sm">Butuh sesuatu yang berbeda?</div>
            <div className="gradient-text text-sm font-medium">
              Diskusikan kebutuhan spesifik Anda
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
