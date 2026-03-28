export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  points: number;
  unlocked: boolean;
}

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "attack_novice",
    name: "Attacker I",
    description: "Complete 1 successful attack",
    icon: "⚔️",
    points: 50,
    unlocked: false,
  },
  {
    id: "defense_novice",
    name: "Defender I",
    description: "Raise shield successfully",
    icon: "🛡️",
    points: 50,
    unlocked: false,
  },
  {
    id: "balanced_warrior",
    name: "Balanced Warrior",
    description: "Reach 20 total points in Attack/Defense Lab",
    icon: "⚖️",
    points: 100,
    unlocked: false,
  },
  {
    id: "pw_cracker",
    name: "Password Cracker",
    description: "Crack 3 weak passwords",
    icon: "🔓",
    points: 75,
    unlocked: false,
  },
  {
    id: "master_breacher",
    name: "Master Breacher",
    description: "Earn 100 attack points",
    icon: "💀",
    points: 200,
    unlocked: false,
  },
  // Add more as needed
];

