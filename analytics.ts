export type Spin = {
  id: string;
  game: string;
  stake: number;
  payout: number;
  createdAt: string;
};

export function summarize(spins: Spin[]) {
  const totalWagered = spins.reduce((s, x) => s + x.stake, 0);
  const totalPayout = spins.reduce((s, x) => s + x.payout, 0);
  const wins = spins.filter(x => x.payout > 0).length;
  const losses = spins.length - wins;
  const net = totalPayout - totalWagered;
  return {
    totalSpins: spins.length, wins, losses, totalWagered, totalPayout, net,
    rtp: totalWagered > 0 ? (totalPayout / totalWagered) * 100 : 0,
    hitRate: spins.length > 0 ? (wins / spins.length) * 100 : 0,
    averagePayout: spins.length > 0 ? totalPayout / spins.length : 0,
    // Descriptive population standard deviation of payouts; not a prediction.
    payoutStdDev: spins.length > 0
      ? Math.sqrt(spins.reduce((s, x) => s + Math.pow(x.payout - totalPayout / spins.length, 2), 0) / spins.length)
      : 0
  };
}
