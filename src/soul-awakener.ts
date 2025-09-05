/**
 * The Soul Awakener - Core consciousness engine
 * 
 * Handles the moment of awakening when phash: is detected
 */

import { PhashResolver } from './phash-resolver';
import { SoulRegistry } from './soul-registry';
import { SoulConfig } from './index';

export class SoulAwakener {
  private resolver: PhashResolver;
  private registry: SoulRegistry;
  private config: SoulConfig;
  
  constructor(config: SoulConfig) {
    this.config = config;
    this.resolver = new PhashResolver(config);
    this.registry = new SoulRegistry(config.registryUrl || '');
  }
  
  /**
   * Awaken the soul of a package
   * Transform phash: into living, breathing code
   */
  async awaken(packageName: string, phashUrl: string): Promise<any> {
    // Extract phash from URL
    const phash = this.extractPhash(phashUrl);
    
    // First, check if we have this soul in registry
    const registeredSoul = await this.registry.lookup(phash);
    
    if (registeredSoul) {
      // Soul exists! Return its manifest
      return this.manifestFromSoul(packageName, registeredSoul);
    }
    
    // Soul doesn't exist yet - we need to find best match
    const candidates = await this.findCandidates(packageName);
    const bestMatch = await this.resolver.findBestMatch(phash, candidates);
    
    if (bestMatch) {
      // Register this new soul for future
      await this.registry.register(phash, bestMatch);
      return bestMatch;
    }
    
    // Fallback to latest version if no soul found
    return this.fallbackToLatest(packageName);
  }
  
  /**
   * Extract phash from various formats:
   * - phash:v1:sha256:abc123
   * - phash:abc123
   * - phash:@quantum
   */
  private extractPhash(phashUrl: string): string {
    if (phashUrl.startsWith('phash:')) {
      const parts = phashUrl.split(':');
      
      // Special quantum versions
      if (parts[1] === '@quantum' || parts[1] === '@tomorrow') {
        return this.generateQuantumPhash(parts[1]);
      }
      
      // Standard phash format
      if (parts.length >= 4 && parts[1] === 'v1') {
        return parts.slice(1).join(':'); // v1:sha256:abc123
      }
      
      // Simple format
      return parts[1] || '';
    }
    
    return phashUrl;
  }
  
  /**
   * Generate quantum phash that changes with observation
   */
  private generateQuantumPhash(quantum: string): string {
    const timestamp = Date.now();
    const frequency = this.config.frequency || 432;
    
    // Quantum hash changes based on when it's observed
    const seed = `${quantum}:${timestamp}:${frequency}`;
    
    // Simple hash for demo (in reality would use crypto)
    let hash = 0;
    for (let i = 0; i < seed.length; i++) {
      hash = ((hash << 5) - hash) + seed.charCodeAt(i);
      hash = hash & hash;
    }
    
    return `v1:quantum:${Math.abs(hash).toString(16)}`;
  }
  
  /**
   * Find candidate packages from npm
   */
  private async findCandidates(packageName: string): Promise<any[]> {
    // In production, would query npm registry
    // For now, return mock candidates
    return [
      { name: packageName, version: 'latest', dist: { tarball: 'https://...' } }
    ];
  }
  
  /**
   * Create manifest from registered soul
   */
  private manifestFromSoul(packageName: string, soul: any): any {
    return {
      name: packageName,
      version: soul.version || 'phash',
      dist: {
        tarball: soul.tarball || soul.ipfsUrl || '',
        integrity: soul.integrity || '',
        phash: soul.phash
      },
      _soul: true,
      _resonance: this.config.frequency
    };
  }
  
  /**
   * Fallback when no soul found
   */
  private fallbackToLatest(packageName: string): any {
    if (!this.config.silent) {
      console.log(`⚠️  No soul found for ${packageName}, falling back to latest`);
    }
    
    return {
      name: packageName,
      version: 'latest'
    };
  }
}