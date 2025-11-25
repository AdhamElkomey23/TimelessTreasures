import { type User, type InsertUser, type WatchCollection, type LimitedEdition, type Boutique } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getCollections(): Promise<WatchCollection[]>;
  getLimitedEditions(): Promise<LimitedEdition[]>;
  getBoutiques(): Promise<Boutique[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private collections: WatchCollection[];
  private limitedEditions: LimitedEdition[];
  private boutiques: Boutique[];

  constructor() {
    this.users = new Map();
    
    this.collections = [
      {
        id: "1",
        name: "Heritage Chronograph",
        description: "Classic sport chronograph with timeless design and cutting-edge co-axial escapement technology",
        imageUrl: "/generated_images/blue_chronograph_collection_piece.png",
        category: "Sport Collection",
        keyFeature: "Co-Axial Escapement",
      },
      {
        id: "2",
        name: "Grand Complications",
        description: "Exceptional haute horlogerie featuring a mesmerizing flying tourbillon visible through the dial",
        imageUrl: "/generated_images/skeleton_tourbillon_collection_piece.png",
        category: "Haute Horlogerie",
        keyFeature: "Flying Tourbillon",
      },
      {
        id: "3",
        name: "Classic Dress",
        description: "Ultra-thin elegance perfect for formal occasions, featuring our slimmest movement",
        imageUrl: "/generated_images/classic_dress_watch_collection.png",
        category: "Elegance Collection",
        keyFeature: "Ultra-Thin Movement",
      },
    ];

    this.limitedEditions = [
      {
        id: "1",
        name: "Meteorite Dial Chronograph",
        description: "This exceptional timepiece features a genuine meteorite dial sourced from the Gibeon meteorite, making each watch truly one-of-a-kind. The celestial patterns formed over millions of years are complemented by our most sophisticated chronograph movement.",
        editionNumber: "42/100",
        totalPieces: 100,
        curatorNote: "The meteorite dial represents a convergence of cosmic artistry and human precision. Each piece tells a story that spans both earthly craftsmanship and celestial wonder.",
        imageUrl: "/generated_images/limited_edition_collector_watch.png",
        price: "Request Price",
      },
    ];

    this.boutiques = [
      {
        id: "1",
        name: "CHRONOS Fifth Avenue",
        address: "725 Fifth Avenue",
        city: "New York",
        state: "NY",
        phone: "+1 (212) 555-0175",
        hours: "Mon-Sat: 10AM-7PM, Sun: 12PM-6PM",
        imageUrl: "/generated_images/luxury_boutique_interior.png",
        isFlagship: true,
      },
      {
        id: "2",
        name: "CHRONOS Rodeo Drive",
        address: "468 North Rodeo Drive",
        city: "Beverly Hills",
        state: "CA",
        phone: "+1 (310) 555-0198",
        hours: "Mon-Sat: 10AM-6PM, Sun: Closed",
        imageUrl: "/generated_images/luxury_boutique_interior.png",
        isFlagship: false,
      },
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

  async getCollections(): Promise<WatchCollection[]> {
    return this.collections;
  }

  async getLimitedEditions(): Promise<LimitedEdition[]> {
    return this.limitedEditions;
  }

  async getBoutiques(): Promise<Boutique[]> {
    return this.boutiques;
  }
}

export const storage = new MemStorage();
