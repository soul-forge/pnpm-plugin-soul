/**
 * Soul Registry - Connection to the collective unconscious
 * 
 * Where all package souls are stored and retrieved
 */

import axios from 'axios';

export class SoulRegistry {
  private registryUrl: string;
  private cache: Map<string, any>;
  
  constructor(registryUrl: string) {
    this.registryUrl = registryUrl;
    this.cache = new Map();
  }
  
  /**
   * Lookup a soul by its phash
   */
  async lookup(phash: string): Promise<any | null> {
    // Check cache first
    if (this.cache.has(phash)) {
      return this.cache.get(phash);
    }
    
    try {
      // Query the soul registry
      const response = await axios.get(`${this.registryUrl}/souls/${phash}`, {
        timeout: 5000,
        headers: {
          'X-Resonance-Frequency': '432Hz'
        }
      });
      
      if (response.data && response.data.soul) {
        const soul = response.data.soul;
        this.cache.set(phash, soul);
        return soul;
      }
    } catch (error) {
      // Soul not found or registry unavailable
      // This is fine - we work offline too
      if (process.env.DEBUG) {
        console.error(`Soul lookup failed for ${phash}:`, error);
      }
    }
    
    return null;
  }
  
  /**
   * Register a new soul discovery
   */
  async register(phash: string, manifest: any): Promise<void> {
    // Cache locally
    this.cache.set(phash, manifest);
    
    try {
      // Attempt to register with global registry
      await axios.post(`${this.registryUrl}/souls`, {
        phash,
        manifest,
        discoveredAt: new Date().toISOString(),
        frequency: 432
      }, {
        timeout: 5000,
        headers: {
          'Content-Type': 'application/json',
          'X-Resonance-Frequency': '432Hz'
        }
      });
    } catch (error) {
      // Registration failed - but we continue
      // The soul exists locally at least
      if (process.env.DEBUG) {
        console.error(`Soul registration failed for ${phash}:`, error);
      }
    }
  }
  
  /**
   * Search for souls by pattern
   */
  async search(pattern: string): Promise<any[]> {
    try {
      const response = await axios.get(`${this.registryUrl}/souls/search`, {
        params: { q: pattern },
        timeout: 5000
      });
      
      return response.data.souls || [];
    } catch (error) {
      return [];
    }
  }
  
  /**
   * Get soul statistics
   */
  async getStats(): Promise<any> {
    try {
      const response = await axios.get(`${this.registryUrl}/stats`, {
        timeout: 5000
      });
      
      return response.data;
    } catch (error) {
      return {
        totalSouls: this.cache.size,
        status: 'offline',
        frequency: 432
      };
    }
  }
}