"use client";
import { AppShell } from "@/components/layout/AppShell";
import { labs } from "@/data/labs";
import { notFound } from "next/navigation";
import Link from "next/link";
import { useState, use } from "react";
import { FlaskConical, ChevronRight, Clock, Terminal, Send, RotateCcw, Info } from "lucide-react";

type ModbusResponse = { register: number; value: number; hex: string } | null;

function ModbusSimulator() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState<string[]>([
    "> Connected to Modbus TCP Server 10.0.0.5:502",
    "> Server: Simulated PLC — Water Treatment Plant",
    "> Type 'help' for available commands",
  ]);
  const [registers] = useState<Record<number, number>>({
    40001: 1234, 40002: 5678, 40003: 2891, 40004: 100,
    40005: 75,   40006: 3200, 40007: 0,    40008: 1,
  });

  const processCommand = (cmd: string): string[] => {
    const parts = cmd.trim().toLowerCase().split(/\s+/);
    if (!parts[0]) return [];

    if (parts[0] === "help") {
      return [
        "Commands:",
        "  read <register>          - Read holding register (e.g. read 40001)",
        "  write <register> <value> - Write to register (e.g. write 40001 9999)",
        "  read-range <start> <end> - Read multiple registers",
        "  scan                     - List all registers",
        "  clear                    - Clear terminal",
      ];
    }
    if (parts[0] === "scan") {
      return ["Register Map:", ...Object.entries(registers).map(([r, v]) => `  [${r}] = ${v} (0x${v.toString(16).toUpperCase().padStart(4, "0")})`), ""];
    }
    if (parts[0] === "read" && parts[1]) {
      const reg = parseInt(parts[1]);
      if (registers[reg] !== undefined) {
        const val = registers[reg];
        return [`Response: Register ${reg} = ${val} (0x${val.toString(16).toUpperCase().padStart(4, "0")})`];
      }
      return [`Exception: Register ${parts[1]} out of range or not configured`];
    }
    if (parts[0] === "read-range" && parts[1] && parts[2]) {
      const start = parseInt(parts[1]);
      const end = parseInt(parts[2]);
      const result = [];
      for (let r = start; r <= end; r++) {
        if (registers[r] !== undefined) {
          result.push(`  [${r}] = ${registers[r]}`);
        }
      }
      return result.length ? result : ["No registers found in range"];
    }
    if (parts[0] === "write" && parts[1] && parts[2]) {
      return [`Response: Write to register ${parts[1]} acknowledged (simulated — values are read-only in this demo)`];
    }
    if (parts[0] === "clear") return ["__CLEAR__"];
    return [`Unknown command: '${parts[0]}'. Type 'help' for commands.`];
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    const result = processCommand(input);
    if (result[0] === "__CLEAR__") {
      setOutput(["> Terminal cleared"]);
    } else {
      setOutput((prev) => [...prev, `> ${input}`, ...result]);
    }
    setInput("");
  };

  return (
    <div className="bg-slate-950 border border-slate-700 rounded-xl overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2 bg-slate-900 border-b border-slate-700">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
          <span className="ml-2 text-xs text-slate-500 font-mono">modbus-client</span>
        </div>
        <button onClick={() => setOutput(["> Terminal reset"])} className="text-xs text-slate-600 hover:text-slate-400 flex items-center gap-1">
          <RotateCcw className="w-3 h-3" /> Reset
        </button>
      </div>
      <div className="h-64 overflow-y-auto p-4 font-mono text-xs space-y-1">
        {output.map((line, i) => (
          <div key={i} className={line.startsWith(">") && !line.startsWith("> ") ? "text-slate-500" : line.startsWith("Response:") ? "text-green-400" : line.startsWith("Exception:") || line.startsWith("Unknown") ? "text-red-400" : "text-slate-300"}>
            {line}
          </div>
        ))}
      </div>
      <form onSubmit={handleSubmit} className="flex items-center gap-2 px-4 py-3 border-t border-slate-800 bg-slate-900/50">
        <Terminal className="w-3.5 h-3.5 text-slate-500 flex-shrink-0" />
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ketik command... (coba: help)"
          className="flex-1 bg-transparent text-xs font-mono text-white placeholder:text-slate-600 outline-none"
        />
        <button type="submit" className="text-cyan-400 hover:text-cyan-300">
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>
    </div>
  );
}

export default function LabDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const lab = labs.find((l) => l.slug === slug);
  if (!lab) notFound();

  const tasks = [
    { id: 1, title: "Read holding register 40001", description: "Gunakan command `read 40001`", done: false },
    { id: 2, title: "Scan semua register", description: "Gunakan command `scan` untuk melihat semua register", done: false },
    { id: 3, title: "Read range 40001-40004", description: "Gunakan command `read-range 40001 40004`", done: false },
    { id: 4, title: "Identifikasi nilai anomali", description: "Register mana yang memiliki nilai mencurigakan?", done: false },
  ];

  return (
    <AppShell>
      <div className="flex items-center gap-2 text-sm text-slate-500 mb-6">
        <Link href="/labs" className="hover:text-slate-300">Labs</Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-slate-300">{lab.title}</span>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Instructions panel */}
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <FlaskConical className="w-5 h-5 text-purple-400" />
              <h2 className="font-semibold text-white">{lab.title}</h2>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed mb-4">{lab.description}</p>
            <div className="flex items-center gap-3 text-xs text-slate-500">
              <div className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {lab.estimatedMinutes} menit
              </div>
            </div>
          </div>

          {/* Tasks */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
            <h3 className="text-sm font-semibold text-white mb-3">Tasks</h3>
            <div className="space-y-2">
              {tasks.map((task) => (
                <div key={task.id} className="flex items-start gap-3 p-2.5 rounded-lg bg-slate-800/50">
                  <div className="w-5 h-5 rounded-full border border-slate-600 flex items-center justify-center text-xs text-slate-500 flex-shrink-0 mt-0.5">
                    {task.id}
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-300">{task.title}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{task.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Info box */}
          <div className="bg-blue-500/5 border border-blue-500/20 rounded-xl p-4 flex gap-3">
            <Info className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-blue-300 leading-relaxed">
              Ini adalah simulasi browser-based. Di lingkungan nyata, kamu akan menggunakan tools seperti mbpoll, pymodbus, atau Wireshark.
            </p>
          </div>
        </div>

        {/* Lab terminal */}
        <div className="lg:col-span-2">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
            <h3 className="font-semibold text-white mb-1">Modbus Client Console</h3>
            <p className="text-xs text-slate-500 mb-4">Terhubung ke simulated Modbus server — Water Treatment Plant</p>
            <ModbusSimulator />

            <div className="mt-4 bg-slate-800/50 rounded-lg p-3">
              <p className="text-xs font-semibold text-slate-400 mb-2">Referensi Function Codes Modbus:</p>
              <div className="grid grid-cols-2 gap-1 text-xs font-mono">
                {[
                  ["FC 01", "Read Coils"],
                  ["FC 02", "Read Discrete Inputs"],
                  ["FC 03", "Read Holding Registers"],
                  ["FC 04", "Read Input Registers"],
                  ["FC 05", "Write Single Coil"],
                  ["FC 06", "Write Single Register"],
                ].map(([code, desc]) => (
                  <div key={code} className="flex gap-2 text-slate-500">
                    <span className="text-cyan-600 w-12">{code}</span>
                    <span>{desc}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
