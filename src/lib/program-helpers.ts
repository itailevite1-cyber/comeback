export interface RewardTier {
  cycle: number;
  targetCount: number;
  rewardTitle: string;
}

export function getCycleReward(
  program: {
    targetCount: number;
    rewardTitle: string;
    rewardTiers?: unknown;
  },
  totalRedeemed: number
): { cycle: number; targetCount: number; rewardTitle: string } {
  const tiers = Array.isArray(program.rewardTiers)
    ? (program.rewardTiers as RewardTier[])
    : [];

  if (tiers.length === 0) {
    return {
      cycle: totalRedeemed + 1,
      targetCount: program.targetCount,
      rewardTitle: program.rewardTitle,
    };
  }

  const idx = Math.min(totalRedeemed, tiers.length - 1);
  const tier = tiers[idx];
  return {
    cycle: totalRedeemed + 1,
    targetCount: Number(tier.targetCount || program.targetCount),
    rewardTitle: String(tier.rewardTitle || program.rewardTitle),
  };
}
