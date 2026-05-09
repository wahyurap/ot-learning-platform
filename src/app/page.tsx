import Link from "next/link";
import { levels } from "@/data/levels";
import {
  ShieldAlert,
  ArrowRight,
  BookOpen,
  FlaskConical,
  Trophy,
  Award,
  ChevronRight,
  Zap,
  Lock,
  Network,
  Cpu,
} from "lucide-react";

const levelColorMap: Record<string, string> = {
  green: "from-green-500/20 to-green-600/5 border-green-700/50 hover:border-green-500/70",
  blue: "from-blue-500/20 to-blue-600/5 border-blue-700/50 hover:border-blue-500/70",
  purple: "from-purple-500/20 to-purple-600/5 border-purple-700/50 hover:border-purple-500/70",
  red: "from-red-500/20 to-red-600/5 border-red-700/50 hover:border-red-500/70",
};

const levelBadgeMap: Record<string, string> = {
  green: "bg-green-500/20 text-green-300 border-green-600/40",
  blue: "bg-blue-500/20 text-blue-300 border-blue-600/40",
  purple: "bg-purple-500/20 text-purple-300 border-purple-600/40",
  red: "bg-red-500/20 text-red-300 border-red-600/40",
};

const stats = [
  { label: "Total Lessons", value: "52+", icon: BookOpen },
  { label: "Virtual Labs", value: "12", icon: FlaskConical },
  { label: "CTF Challenges", value: "25+", icon: Trophy },
  { label: "Case Studies", value: "7", icon: Award },
];

const features = [
  {
    icon: Cpu,
    title: "Foundation to Advanced",
    description: "Jalur belajar terstruktur dari komponen PLC dasar, protokol industri, hingga arsitektur OT enterprise.",
  },
  {
    icon: FlaskConical,
    title: "Virtual Labs Interaktif",
    description: "Praktik langsung dengan Modbus simulator, PLC ladder editor, SCADA HMI mock, dan packet analysis lab.",
  },
  {
    icon: Lock,
    title: "OT Security Specialist",
    description: "Pelajari framework IEC 62443, MITRE ATT&CK for ICS, threat modeling, dan incident response di OT.",
  },
  {
    icon: Network,
    title: "CTF & Case Studies",
    description: "Tantang dirimu dengan CTF berbasis skenario nyata dan analisis insiden Stuxnet, TRITON, Colonial Pipeline.",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Navbar */}
      <nav className="border-b border-slate-800/60 backdrop-blur-sm sticky top-0 z-50 bg-slate-950/80">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-6 h-6 text-cyan-400" />
            <span className="font-bold text-lg">
              OT<span className="text-cyan-400">Learn</span>
            </span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm text-slate-400">
            <Link href="/learn" className="hover:text-white transition-colors">Curriculum</Link>
            <Link href="/labs" className="hover:text-white transition-colors">Labs</Link>
            <Link href="/challenges" className="hover:text-white transition-colors">Challenges</Link>
            <Link href="/case-studies" className="hover:text-white transition-colors">Case Studies</Link>
          </div>
          <Link
            href="/dashboard"
            className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
          >
            Mulai Belajar
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-blue-500/5 pointer-events-none" />
        <div className="absolute top-20 left-1/4 w-72 h-72 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto px-6 pt-20 pb-24 text-center relative">
          <div className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full px-4 py-1.5 text-sm text-cyan-400 mb-8">
            <Zap className="w-3.5 h-3.5" />
            Dari Basic hingga OT Security Specialist
          </div>

          <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
            Master{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Operational Technology
            </span>
            <br />
            untuk Industri Modern
          </h1>

          <p className="text-slate-400 text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Platform belajar OT terlengkap — mulai dari PLC & SCADA dasar, protokol industri,
            hingga OT Security framework dan incident response.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/dashboard"
              className="flex items-center justify-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold px-8 py-4 rounded-xl transition-colors text-lg"
            >
              Mulai Gratis
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/learn"
              className="flex items-center justify-center gap-2 border border-slate-700 hover:border-slate-500 text-slate-300 hover:text-white px-8 py-4 rounded-xl transition-colors text-lg"
            >
              Lihat Kurikulum
              <ChevronRight className="w-5 h-5" />
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 max-w-3xl mx-auto">
            {stats.map(({ label, value, icon: Icon }) => (
              <div key={label} className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 text-center">
                <Icon className="w-5 h-5 text-cyan-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">{value}</div>
                <div className="text-xs text-slate-500 mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Paths */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">4 Level Pembelajaran Terstruktur</h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Setiap level dibangun di atas level sebelumnya — dengan assessment dan sertifikat di akhir setiap level.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {levels.map((level) => (
            <Link
              key={level.id}
              href={`/learn/${level.slug}`}
              className={`block bg-gradient-to-br ${levelColorMap[level.color]} border rounded-2xl p-6 transition-all hover:scale-[1.01] group`}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full border mb-3 ${levelBadgeMap[level.color]}`}>
                    Level {level.id}
                  </div>
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <span className="text-2xl">{level.icon}</span>
                    {level.title}
                  </h3>
                </div>
                <ArrowRight className="w-5 h-5 text-slate-500 group-hover:text-white group-hover:translate-x-1 transition-all mt-1" />
              </div>
              <p className="text-sm text-slate-400 mb-5 leading-relaxed">{level.description}</p>
              <div className="flex items-center gap-4 text-xs text-slate-500">
                <span>{level.totalModules} modul</span>
                <span>·</span>
                <span>~{level.totalHours} jam</span>
                <span>·</span>
                <span className="text-cyan-400">Cert: {level.certificate}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="bg-slate-900/40 border-y border-slate-800/60 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Belajar dengan Cara yang Tepat</h2>
            <p className="text-slate-400">Konten akademis + praktik hands-on + skenario dunia nyata.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map(({ icon: Icon, title, description }) => (
              <div key={title} className="bg-slate-900 border border-slate-800 rounded-xl p-5">
                <div className="w-10 h-10 bg-cyan-500/10 border border-cyan-500/30 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-cyan-400" />
                </div>
                <h3 className="font-semibold text-white mb-2">{title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-6 py-24 text-center">
        <h2 className="text-4xl font-bold mb-6">
          Siap menjadi{" "}
          <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
            OT Security Specialist
          </span>
          ?
        </h2>
        <p className="text-slate-400 text-lg mb-10 max-w-lg mx-auto">
          Bergabunglah dan mulai perjalanan dari OT Foundation hingga security practitioner.
        </p>
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white font-bold px-10 py-4 rounded-xl transition-all text-lg shadow-lg shadow-cyan-500/20"
        >
          Mulai Sekarang — Gratis
          <ArrowRight className="w-5 h-5" />
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-slate-400">
            <ShieldAlert className="w-4 h-4 text-cyan-400" />
            <span className="text-sm">OTLearn — Platform Pembelajaran OT</span>
          </div>
          <div className="flex gap-6 text-sm text-slate-500">
            <Link href="/learn" className="hover:text-slate-300">Curriculum</Link>
            <Link href="/labs" className="hover:text-slate-300">Labs</Link>
            <Link href="/challenges" className="hover:text-slate-300">Challenges</Link>
            <Link href="/glossary" className="hover:text-slate-300">Glossary</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
