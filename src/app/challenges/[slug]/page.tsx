"use client";
import { AppShell } from "@/components/layout/AppShell";
import { challenges } from "@/data/challenges";
import { notFound } from "next/navigation";
import Link from "next/link";
import { use, useState } from "react";
import { Trophy, ChevronRight, Send, CheckCircle2, XCircle, Download, Lightbulb } from "lucide-react";

const catColor: Record<string, string> = {
  forensics: "bg-blue-500/20 text-blue-300 border-blue-500/30",
  protocol: "bg-yellow-500/20 text-yellow-300 border-yellow-500/30",
  recon: "bg-purple-500/20 text-purple-300 border-purple-500/30",
  exploitation: "bg-red-500/20 text-red-300 border-red-500/30",
  defense: "bg-green-500/20 text-green-300 border-green-500/30",
};

export default function ChallengeDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const challenge = challenges.find((c) => c.slug === slug);
  if (!challenge) notFound();

  const [flag, setFlag] = useState("");
  const [result, setResult] = useState<"correct" | "wrong" | null>(null);
  const [hintsUsed, setHintsUsed] = useState(0);

  const hints = [
    "Perhatikan Function Code pada Modbus frame. FC 05 adalah Write Single Coil.",
    "Filter pcap dengan `modbus && modbus.func_code == 5` di Wireshark.",
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Demo: flag is always "OTL{modbus_fc05_pump_stop}"
    if (flag.trim().toLowerCase() === "otl{modbus_fc05_pump_stop}") {
      setResult("correct");
    } else {
      setResult("wrong");
    }
  };

  return (
    <AppShell>
      <div className="flex items-center gap-2 text-sm text-slate-500 mb-6">
        <Link href="/challenges" className="hover:text-slate-300">Challenges</Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-slate-300">{challenge.title}</span>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Challenge detail */}
        <div className="lg:col-span-2 space-y-5">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <span className={`inline-flex text-xs px-2.5 py-1 rounded-full border mb-2 ${catColor[challenge.category]}`}>
                  {challenge.category.charAt(0).toUpperCase() + challenge.category.slice(1)}
                </span>
                <h1 className="text-2xl font-bold text-white">{challenge.title}</h1>
              </div>
              <div className="flex items-center gap-1.5 text-yellow-400 font-bold text-lg flex-shrink-0">
                <Trophy className="w-5 h-5" />
                {challenge.points} pts
              </div>
            </div>

            <div className="flex items-center gap-3 mb-5">
              <div className="flex">
                {Array.from({ length: 5 }, (_, i) => (
                  <span key={i} className={`${i < challenge.difficulty ? "text-yellow-400" : "text-slate-700"}`}>★</span>
                ))}
              </div>
              <span className="text-sm text-slate-500">Difficulty {challenge.difficulty}/5</span>
            </div>

            <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-4 mb-5">
              <h3 className="text-sm font-semibold text-white mb-2">Skenario</h3>
              <p className="text-sm text-slate-300 leading-relaxed">{challenge.description}</p>
            </div>

            <div className="flex flex-wrap gap-2 mb-5">
              {challenge.tags.map((tag) => (
                <span key={tag} className="text-xs bg-slate-800 text-slate-400 border border-slate-700 px-2 py-0.5 rounded-full">
                  {tag}
                </span>
              ))}
            </div>

            {/* Attachments */}
            <div className="flex gap-3">
              <button className="flex items-center gap-2 text-sm text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 px-3 py-2 rounded-lg transition-colors">
                <Download className="w-4 h-4" />
                capture.pcap (demo)
              </button>
            </div>
          </div>

          {/* Hints */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
            <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
              <Lightbulb className="w-4 h-4 text-yellow-400" />
              Hints
            </h3>
            <div className="space-y-2">
              {hints.map((hint, i) => (
                <div key={i}>
                  {i < hintsUsed ? (
                    <div className="bg-yellow-500/5 border border-yellow-500/20 rounded-lg p-3 text-sm text-yellow-200">
                      {hint}
                    </div>
                  ) : (
                    <button
                      onClick={() => setHintsUsed(Math.max(hintsUsed, i + 1))}
                      className="w-full text-left text-sm text-slate-500 hover:text-slate-300 bg-slate-800/50 hover:bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 transition-colors"
                    >
                      Buka Hint {i + 1} (-50 pts)
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Submit flag */}
        <div className="space-y-5">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
            <h3 className="font-semibold text-white mb-4">Submit Flag</h3>

            {result === "correct" ? (
              <div className="flex items-center gap-3 bg-green-500/10 border border-green-500/30 rounded-xl p-4 mb-4">
                <CheckCircle2 className="w-6 h-6 text-green-400 flex-shrink-0" />
                <div>
                  <p className="text-green-400 font-semibold">Correct!</p>
                  <p className="text-green-300/70 text-sm">+{challenge.points} pts diperoleh</p>
                </div>
              </div>
            ) : result === "wrong" ? (
              <div className="flex items-center gap-3 bg-red-500/10 border border-red-500/30 rounded-xl p-4 mb-4">
                <XCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
                <div>
                  <p className="text-red-400 font-semibold">Flag salah</p>
                  <p className="text-red-300/70 text-sm">Coba lagi!</p>
                </div>
              </div>
            ) : null}

            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label className="text-xs text-slate-400 block mb-1.5">Format: OTL{"{flag}"}</label>
                <input
                  type="text"
                  value={flag}
                  onChange={(e) => setFlag(e.target.value)}
                  placeholder="OTL{...}"
                  className="w-full bg-slate-800 border border-slate-700 text-white text-sm px-3 py-2.5 rounded-lg outline-none focus:border-cyan-500 font-mono"
                />
              </div>
              <button
                type="submit"
                disabled={!flag || result === "correct"}
                className="w-full flex items-center justify-center gap-2 bg-cyan-500 hover:bg-cyan-400 disabled:bg-slate-700 disabled:text-slate-500 text-slate-950 font-semibold text-sm py-2.5 rounded-lg transition-colors"
              >
                <Send className="w-4 h-4" />
                Submit Flag
              </button>
            </form>

            <p className="text-xs text-slate-600 mt-3 text-center">
              Demo flag: <code className="text-slate-500">OTL{"{modbus_fc05_pump_stop}"}</code>
            </p>
          </div>

          {/* Challenge stats */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
            <h3 className="font-semibold text-white mb-3 text-sm">Info Challenge</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">Points</span>
                <span className="text-white font-medium">{challenge.points}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Category</span>
                <span className="text-white">{challenge.category}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Solves</span>
                <span className="text-white">—</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Hints</span>
                <span className="text-white">{hints.length}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
