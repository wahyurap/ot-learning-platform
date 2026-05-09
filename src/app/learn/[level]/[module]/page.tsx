import { AppShell } from "@/components/layout/AppShell";
import { levels } from "@/data/levels";
import { modules } from "@/data/modules";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookOpen, Clock, ChevronRight, CheckCircle2, FileText, PlayCircle } from "lucide-react";

const lessonContent: Record<string, string> = {
  "what-is-ot": `## Apa itu Operational Technology?

**Operational Technology (OT)** adalah perangkat keras dan perangkat lunak yang mendeteksi atau menyebabkan perubahan melalui monitoring dan kontrol langsung terhadap peralatan fisik, proses, dan kejadian.

### Berbeda dari IT

| Aspek | IT | OT |
|-------|----|----|
| Prioritas utama | Confidentiality | Availability |
| Update/patch | Rutin & cepat | Jarang, terencana |
| Downtime | Diterima | Tidak dapat diterima |
| Lifecycle | 3–5 tahun | 15–30+ tahun |
| Protokol | TCP/IP, HTTP | Modbus, DNP3, Profinet |
| Vendor | Multi-vendor | Proprietary |

### Contoh Nyata
- **Power plant**: PLC mengontrol turbin, DCS mengatur pembakaran
- **Water treatment**: SCADA memonitor level tangki dan kualitas air
- **Manufacturing**: Robot welding, conveyor belt, quality inspection
- **Oil refinery**: DCS mengontrol cracking unit dan distillation column

> **CIA Triad vs AIC**: IT mengutamakan Confidentiality → Integrity → Availability. OT mengutamakan Availability → Integrity → Confidentiality. Perbedaan ini fundamental dan mempengaruhi seluruh pendekatan keamanan.`,

  "ot-vs-it": `## OT vs IT: Perbandingan Mendalam

### Real-time Requirements
OT systems seringkali memiliki **deterministic timing requirements** — respons harus terjadi dalam waktu tertentu (milliseconds hingga microseconds) atau proses fisik bisa gagal atau berbahaya.

### Safety First
Di OT, kesalahan software bisa menyebabkan **kematian manusia, kerusakan lingkungan, atau kerusakan peralatan senilai miliaran rupiah**. Ini sangat berbeda dari bug software IT biasa.

### Contoh Konsekuensi
- SCADA water treatment gagal → air tidak aman dikonsumsi
- DCS refinery gagal → ledakan atau kebakaran
- PLC power grid gagal → blackout ribuan rumah

### Implikasi untuk Keamanan
\`\`\`
IT Security: Block it first, ask questions later
OT Security: Keep it running first, secure carefully
\`\`\`

Karena itu, **active scanning** di jaringan OT bisa mengganggu atau bahkan crash peralatan yang tidak dirancang untuk query jaringan yang berat.`,
};

export default async function ModulePage({ params }: { params: Promise<{ level: string; module: string }> }) {
  const { level: levelSlug, module: moduleSlug } = await params;
  const level = levels.find((l) => l.slug === levelSlug);
  if (!level) notFound();

  const mod = modules.find((m) => m.slug === moduleSlug && m.levelId === level.id);
  if (!mod) notFound();

  const levelModules = modules.filter((m) => m.levelId === level.id);
  const modIndex = levelModules.findIndex((m) => m.id === mod.id);

  return (
    <AppShell>
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-slate-500 mb-6 flex-wrap">
        <Link href="/learn" className="hover:text-slate-300">Learn</Link>
        <ChevronRight className="w-4 h-4" />
        <Link href={`/learn/${levelSlug}`} className="hover:text-slate-300">{level.title}</Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-slate-300">{mod.title}</span>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Sidebar: lesson list */}
        <div className="lg:col-span-1">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 sticky top-6">
            <h3 className="text-sm font-semibold text-white mb-3">Pelajaran dalam Modul ini</h3>
            <div className="space-y-1">
              {mod.lessons.map((lesson, li) => (
                <Link
                  key={lesson.id}
                  href={`/learn/${levelSlug}/${moduleSlug}/${lesson.slug}`}
                  className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg hover:bg-slate-800 transition-colors group"
                >
                  <div className="w-5 h-5 rounded-full border border-slate-700 flex items-center justify-center text-xs text-slate-500 flex-shrink-0">
                    {li + 1}
                  </div>
                  <span className="text-xs text-slate-400 group-hover:text-white leading-snug">{lesson.title}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Main content */}
        <div className="lg:col-span-3">
          {/* Module overview */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 mb-6">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <div className="text-xs text-slate-500 mb-1">Modul {modIndex + 1} · Level {level.id}: {level.title}</div>
                <h1 className="text-2xl font-bold text-white">{mod.title}</h1>
                <p className="text-slate-400 mt-2">{mod.summary}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-sm text-slate-500">
              <div className="flex items-center gap-1.5">
                <BookOpen className="w-4 h-4" />
                <span>{mod.lessons.length} pelajaran</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4" />
                <span>~{mod.estimatedMinutes} menit</span>
              </div>
            </div>
          </div>

          {/* Lesson cards */}
          <div className="space-y-3">
            {mod.lessons.map((lesson, li) => (
              <Link
                key={lesson.id}
                href={`/learn/${levelSlug}/${moduleSlug}/${lesson.slug}`}
                className="flex items-center gap-4 p-4 bg-slate-900 border border-slate-800 rounded-xl hover:border-slate-600 hover:bg-slate-800/50 transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center flex-shrink-0">
                  {li < 2 ? (
                    <PlayCircle className="w-5 h-5 text-cyan-400" />
                  ) : (
                    <FileText className="w-5 h-5 text-slate-500" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="text-xs text-slate-500 mb-0.5">Pelajaran {li + 1}</div>
                  <p className="text-sm font-medium text-white">{lesson.title}</p>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0">
                  {lesson.hasInlineQuiz && (
                    <span className="text-xs bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 px-2 py-0.5 rounded-full">
                      Quiz
                    </span>
                  )}
                  <span className="text-xs text-slate-500">{lesson.durationMinutes}m</span>
                  <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-slate-400" />
                </div>
              </Link>
            ))}
          </div>

          {/* Preview: first lesson content */}
          {lessonContent[mod.lessons[0]?.slug] && (
            <div className="mt-6 bg-slate-900 border border-slate-800 rounded-xl p-6">
              <div className="flex items-center gap-2 text-xs text-slate-500 mb-4 pb-3 border-b border-slate-800">
                <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                Preview: {mod.lessons[0].title}
              </div>
              <div className="prose prose-invert prose-sm max-w-none">
                <div className="text-slate-300 text-sm leading-relaxed whitespace-pre-wrap">
                  {lessonContent[mod.lessons[0].slug]}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}
