"use client";

import { useMemo, useState } from "react";
import { summarize, type Spin } from "@/lib/analytics";

const money = (n: number) => `৳${n.toLocaleString(undefined, { maximumFractionDigits: 2 })}`;
const initial: Spin[] = [];

export default function Home() {
  const [spins, setSpins] = useState<Spin[]>(initial);
  const [game, setGame] = useState("Game 1");
  const [stake, setStake] = useState("10");
  const [payout, setPayout] = useState("0");
  const [videoName, setVideoName] = useState("");
  const stats = useMemo(() => summarize(spins), [spins]);

  function addSpin(e: React.FormEvent) {
    e.preventDefault();
    const s = Number(stake), p = Number(payout);
    if (!Number.isFinite(s) || !Number.isFinite(p) || s <= 0 || p < 0) return;
    setSpins(old => [{ id: crypto.randomUUID(), game, stake: s, payout: p, createdAt: new Date().toISOString() }, ...old]);
    setPayout("0");
  }

  function exportCsv() {
    const rows = [["date", "game", "stake", "payout", "net"], ...spins.map(x => [x.createdAt, x.game, x.stake, x.payout, x.payout - x.stake])];
    const csv = rows.map(r => r.map(v => `"${String(v).replaceAll('"', '""')}"`).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const a = document.createElement("a"); a.href = url; a.download = "slottracker-spins.csv"; a.click(); URL.revokeObjectURL(url);
  }

  return <main className="mx-auto max-w-5xl px-4 py-7 sm:px-6">
    <header className="mb-7 flex flex-wrap items-center justify-between gap-3">
      <div><p className="text-sm font-semibold tracking-widest text-violet-300">SLOTTRACKER AI</p><h1 className="mt-1 text-3xl font-bold">Session dashboard</h1><p className="muted mt-1 text-sm">Historical tracking and descriptive analytics</p></div>
      <span className="rounded-full border border-emerald-800 bg-emerald-950 px-3 py-1 text-xs text-emerald-300">MVP · Local demo</span>
    </header>

    <section className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {[
        ["Total spins", stats.totalSpins.toString()],
        ["Wins / losses", `${stats.wins} / ${stats.losses}`],
        ["Observed RTP", `${stats.rtp.toFixed(2)}%`],
        ["Net result", money(stats.net)]
      ].map(([label, value]) => <div className="panel p-4" key={label}><p className="muted text-xs">{label}</p><p className="mt-2 text-2xl font-bold">{value}</p></div>)}
    </section>

    <section className="mt-5 grid gap-5 md:grid-cols-2">
      <div className="panel p-5">
        <h2 className="text-lg font-semibold">Add a verified spin</h2>
        <p className="muted mb-4 mt-1 text-sm">Use this manual entry until video recognition is connected.</p>
        <form onSubmit={addSpin} className="space-y-3">
          <label className="block text-sm">Game name<input className="field mt-1" value={game} onChange={e => setGame(e.target.value)} placeholder="e.g. Slot title" /></label>
          <label className="block text-sm">Stake<input className="field mt-1" type="number" min="0.01" step="any" value={stake} onChange={e => setStake(e.target.value)} /></label>
          <label className="block text-sm">Payout<input className="field mt-1" type="number" min="0" step="any" value={payout} onChange={e => setPayout(e.target.value)} /></label>
          <button className="btn btn-primary w-full" type="submit">Save spin</button>
        </form>
      </div>

      <div className="panel p-5">
        <h2 className="text-lg font-semibold">Import screen recording</h2>
        <p className="muted mt-1 text-sm">Choose a recording from Photos. This starter build does not yet extract spins automatically.</p>
        <label className="mt-4 block rounded-xl border border-dashed border-slate-600 p-5 text-center">
          <span className="text-sm font-medium">Select a video file</span>
          <input className="mt-3 block w-full text-sm" type="file" accept="video/*" onChange={e => setVideoName(e.target.files?.[0]?.name ?? "")} />
        </label>
        {videoName && <p className="mt-3 break-all text-xs text-violet-300">Selected: {videoName}</p>}
        <p className="muted mt-3 text-xs">Next step: frame extraction, OCR, and a review screen before saving detected results.</p>
      </div>
    </section>

    <section className="panel mt-5 p-5">
      <div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-lg font-semibold">Performance breakdown</h2><p className="muted text-xs">Calculated from entered spins only</p></div><button className="btn btn-secondary text-sm" onClick={exportCsv} disabled={!spins.length}>Export CSV</button></div>
      <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">
        <Metric label="Total wagered" value={money(stats.totalWagered)} />
        <Metric label="Total payouts" value={money(stats.totalPayout)} />
        <Metric label="Win frequency" value={`${stats.hitRate.toFixed(2)}%`} />
        <Metric label="Payout standard deviation" value={money(stats.payoutStdDev)} />
      </div>
    </section>

    <section className="panel mt-5 overflow-hidden">
      <div className="flex items-center justify-between p-5"><h2 className="text-lg font-semibold">Spin history</h2><span className="muted text-xs">{spins.length} records</span></div>
      {spins.length === 0 ? <p className="muted px-5 pb-6 text-sm">No spins recorded yet. Add a spin above to see your history.</p> :
        <div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead className="bg-slate-900 text-slate-400"><tr>{["Time", "Game", "Stake", "Payout", "Net"].map(x => <th className="px-5 py-3" key={x}>{x}</th>)}</tr></thead><tbody>{spins.map(x => <tr className="border-t border-slate-800" key={x.id}><td className="whitespace-nowrap px-5 py-3">{new Date(x.createdAt).toLocaleString()}</td><td className="px-5 py-3">{x.game}</td><td className="px-5 py-3">{money(x.stake)}</td><td className="px-5 py-3">{money(x.payout)}</td><td className={`px-5 py-3 ${x.payout - x.stake >= 0 ? "text-emerald-300" : "text-rose-300"}`}>{money(x.payout - x.stake)}</td></tr>)}</tbody></table></div>}
    </section>
    <footer className="muted mt-6 text-center text-xs leading-5">RTP shown here is observed session RTP, not the game's certified theoretical RTP. Past results do not predict future spins. No next-win prediction is made.</footer>
  </main>;
}

function Metric({ label, value }: { label: string; value: string }) {
  return <div><p className="muted text-xs">{label}</p><p className="mt-1 text-lg font-semibold">{value}</p></div>;
}
