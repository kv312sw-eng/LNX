import { 
  type User, 
  type InsertUser, 
  type TokenInfo, 
  type InsertTokenInfo,
  type TeamMember,
  type InsertTeamMember,
  type RoadmapItem,
  type InsertRoadmapItem,
  type CommunityStats,
  type InsertCommunityStats,
  type Newsletter,
  type InsertNewsletter,
  type ContactMessage,
  type InsertContactMessage
} from "@shared/schema";
import { randomUUID } from "crypto";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getTokenInfo(): Promise<TokenInfo>;
  createNewsletter(newsletter: InsertNewsletter): Promise<Newsletter>;
  createContactMessage(message: InsertContactMessage): Promise<ContactMessage>;
  getTeamMembers(): Promise<TeamMember[]>;
  getRoadmapItems(): Promise<RoadmapItem[]>;
  getCommunityStats(): Promise<CommunityStats[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private newsletters: Map<string, Newsletter>;
  private contactMessages: Map<string, ContactMessage>;
  private tokenInfo: TokenInfo;
  private teamMembers: TeamMember[];
  private roadmapItems: RoadmapItem[];
  private communityStats: CommunityStats[];

  constructor() {
    this.users = new Map();
    this.newsletters = new Map();
    this.contactMessages = new Map();
    
    // Initialize token info
    this.tokenInfo = {
      id: randomUUID(),
      symbol: "LERA",
      name: "Lera Token",
      totalSupply: "1000000",
      contractAddress: "0x742d35Cc6aB8...",
      currentPrice: "0.0247",
      marketCap: "24700",
      volume24h: "125430",
      priceChange24h: "12.5",
      updatedAt: new Date(),
    };

    // Initialize team members
    this.teamMembers = [
      {
        id: randomUUID(),
        name: "Alex Johnson",
        position: "CEO & Founder",
        bio: "10+ years in blockchain technology and cryptocurrency. Former Goldman Sachs analyst.",
        imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300",
        linkedinUrl: "#",
        twitterUrl: "#",
        githubUrl: null,
        orderIndex: 0,
      },
      {
        id: randomUUID(),
        name: "Sarah Chen",
        position: "CTO",
        bio: "Smart contract expert with 8+ years in DeFi. Former Ethereum Foundation developer.",
        imageUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300",
        linkedinUrl: "#",
        twitterUrl: null,
        githubUrl: "#",
        orderIndex: 1,
      }
    ];

    // Initialize roadmap items
    this.roadmapItems = [
      {
        id: randomUUID(),
        quarter: "Q1 2025",
        title: "Launch",
        description: "Initial launch phase",
        status: "completed",
        items: ["Smart Contract Development", "Security Audit Complete", "Website Launch", "Token Deployment"],
        orderIndex: 0,
      },
      {
        id: randomUUID(),
        quarter: "Q2 2025", 
        title: "Growth",
        description: "Growth and expansion phase",
        status: "in_progress",
        items: ["Uniswap Listing", "Marketing Campaign", "Partnership Announcements", "Community 10,000+"],
        orderIndex: 1,
      }
    ];

    // Initialize community stats
    this.communityStats = [
      {
        id: randomUUID(),
        platform: "Telegram",
        memberCount: 25000,
        url: "#",
        isActive: true,
      },
      {
        id: randomUUID(),
        platform: "Discord",
        memberCount: 15000,
        url: "#",
        isActive: true,
      }
    ];
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getTokenInfo(): Promise<TokenInfo> {
    return this.tokenInfo;
  }

  async createNewsletter(insertNewsletter: InsertNewsletter): Promise<Newsletter> {
    const id = randomUUID();
    const newsletter: Newsletter = {
      ...insertNewsletter,
      id,
      subscriptionDate: new Date(),
      isActive: true,
    };
    this.newsletters.set(id, newsletter);
    return newsletter;
  }

  async createContactMessage(insertMessage: InsertContactMessage): Promise<ContactMessage> {
    const id = randomUUID();
    const message: ContactMessage = {
      ...insertMessage,
      id,
      subject: insertMessage.subject || null,
      createdAt: new Date(),
      isRead: false,
    };
    this.contactMessages.set(id, message);
    return message;
  }

  async getTeamMembers(): Promise<TeamMember[]> {
    return this.teamMembers;
  }

  async getRoadmapItems(): Promise<RoadmapItem[]> {
    return this.roadmapItems;
  }

  async getCommunityStats(): Promise<CommunityStats[]> {
    return this.communityStats;
  }
}

export const storage = new MemStorage();
