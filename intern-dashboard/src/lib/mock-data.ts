// Mock data to simulate backend API responses

export interface InternData {
  id: string;
  name: string;
  email: string;
  referralCode: string;
  totalRaised: number;
  joinDate: string;
  avatar?: string;
}

export interface LeaderboardEntry {
  rank: number;
  intern: InternData;
  raised: number;
}

export interface Reward {
  id: string;
  title: string;
  description: string;
  requirement: number;
  unlocked: boolean;
  icon: string;
}

// Current logged-in intern data
export const currentIntern: InternData = {
  id: "1",
  name: "Alex Johnson",
  email: "alex.johnson@example.com",
  referralCode: "alexj2025",
  totalRaised: 2485.50,
  joinDate: "2024-01-15"
};

// Leaderboard data
export const leaderboardData: LeaderboardEntry[] = [
  {
    rank: 1,
    intern: {
      id: "2",
      name: "Sarah Chen",
      email: "sarah.chen@example.com",
      referralCode: "sarahc2025",
      totalRaised: 3420.75,
      joinDate: "2024-01-10"
    },
    raised: 3420.75
  },
  {
    rank: 2,
    intern: {
      id: "3",
      name: "Marcus Williams",
      email: "marcus.w@example.com",
      referralCode: "marcusw2025",
      totalRaised: 2890.25,
      joinDate: "2024-01-12"
    },
    raised: 2890.25
  },
  {
    rank: 3,
    intern: currentIntern,
    raised: 2485.50
  },
  {
    rank: 4,
    intern: {
      id: "4",
      name: "Emma Rodriguez",
      email: "emma.r@example.com",
      referralCode: "emmar2025",
      totalRaised: 2156.80,
      joinDate: "2024-01-18"
    },
    raised: 2156.80
  },
  {
    rank: 5,
    intern: {
      id: "5",
      name: "David Park",
      email: "david.park@example.com",
      referralCode: "davidp2025",
      totalRaised: 1943.60,
      joinDate: "2024-01-20"
    },
    raised: 1943.60
  }
];

// Rewards system
export const rewards: Reward[] = [
  {
    id: "1",
    title: "First Donation",
    description: "Raise your first $100",
    requirement: 100,
    unlocked: true,
    icon: "🎯"
  },
  {
    id: "2",
    title: "Rising Star",
    description: "Raise $500 in donations",
    requirement: 500,
    unlocked: true,
    icon: "⭐"
  },
  {
    id: "3",
    title: "Fundraising Hero",
    description: "Raise $1,000 in donations",
    requirement: 1000,
    unlocked: true,
    icon: "🏆"
  },
  {
    id: "4",
    title: "Champion",
    description: "Raise $2,500 in donations",
    requirement: 2500,
    unlocked: false,
    icon: "👑"
  },
  {
    id: "5",
    title: "Donation Master",
    description: "Raise $5,000 in donations",
    requirement: 5000,
    unlocked: false,
    icon: "💎"
  }
];

// Mock API functions
export const mockAPI = {
  // Simulate login
  login: async (email: string, password: string): Promise<{ success: boolean; user?: InternData }> => {
    await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate network delay
    
    if (email === currentIntern.email && password === "password") {
      return { success: true, user: currentIntern };
    }
    return { success: false };
  },

  // Get current user data
  getCurrentUser: async (): Promise<InternData> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return currentIntern;
  },

  // Get leaderboard
  getLeaderboard: async (): Promise<LeaderboardEntry[]> => {
    await new Promise(resolve => setTimeout(resolve, 800));
    return leaderboardData;
  },

  // Get rewards
  getRewards: async (): Promise<Reward[]> => {
    await new Promise(resolve => setTimeout(resolve, 600));
    return rewards;
  }
};