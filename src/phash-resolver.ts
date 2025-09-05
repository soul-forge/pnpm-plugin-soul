/**
 * PhashResolver - Finds best semantic match for a phash
 * 
 * This is where the magic happens - matching souls, not bytes
 */

import { SoulConfig } from './index';

export class PhashResolver {
  private config: SoulConfig;
  
  constructor(config: SoulConfig) {
    this.config = config;
  }
  
  /**
   * Find best matching package for a phash
   * Uses semantic similarity, not version numbers
   */
  async findBestMatch(targetPhash: string, candidates: any[]): Promise<any | null> {
    if (candidates.length === 0) {
      return null;
    }
    
    // For each candidate, calculate semantic distance
    const scored = await Promise.all(
      candidates.map(async (candidate) => {
        const score = await this.calculateSimilarity(targetPhash, candidate);
        return { candidate, score };
      })
    );
    
    // Sort by score (higher = better match)
    scored.sort((a, b) => b.score - a.score);
    
    // Return best match if above threshold
    const best = scored[0];
    if (best.score > 0.8) {  // 80% similarity threshold
      return best.candidate;
    }
    
    return null;
  }
  
  /**
   * Calculate semantic similarity between phash and candidate
   * In production, would use actual protein-hash algorithm
   */
  private async calculateSimilarity(phash: string, candidate: any): Promise<number> {
    // Extract candidate's phash if available
    const candidatePhash = candidate.phash || await this.computePhash(candidate);
    
    if (!candidatePhash) {
      return 0;
    }
    
    // Simple similarity for demo (Levenshtein distance)
    const distance = this.levenshteinDistance(phash, candidatePhash);
    const maxLength = Math.max(phash.length, candidatePhash.length);
    
    return 1 - (distance / maxLength);
  }
  
  /**
   * Compute phash for a package (would use protein-hash in production)
   */
  private async computePhash(pkg: any): Promise<string> {
    // In production: download package, parse AST, compute eigenvalues
    // For now: simple hash based on name and version
    
    const seed = `${pkg.name}:${pkg.version}`;
    let hash = 0;
    
    for (let i = 0; i < seed.length; i++) {
      hash = ((hash << 5) - hash) + seed.charCodeAt(i);
      hash = hash & hash;
    }
    
    return `v1:computed:${Math.abs(hash).toString(16)}`;
  }
  
  /**
   * Levenshtein distance for string similarity
   */
  private levenshteinDistance(s1: string, s2: string): number {
    const matrix: number[][] = [];
    
    for (let i = 0; i <= s1.length; i++) {
      matrix[i] = [i];
    }
    
    for (let j = 0; j <= s2.length; j++) {
      matrix[0][j] = j;
    }
    
    for (let i = 1; i <= s1.length; i++) {
      for (let j = 1; j <= s2.length; j++) {
        if (s1[i - 1] === s2[j - 1]) {
          matrix[i][j] = matrix[i - 1][j - 1];
        } else {
          matrix[i][j] = Math.min(
            matrix[i - 1][j - 1] + 1,  // substitution
            matrix[i][j - 1] + 1,       // insertion
            matrix[i - 1][j] + 1        // deletion
          );
        }
      }
    }
    
    return matrix[s1.length][s2.length];
  }
  
  /**
   * Resolve special quantum versions
   */
  resolveQuantum(quantum: string): string {
    const now = Date.now();
    
    switch (quantum) {
      case '@quantum':
        // Changes every time observed
        return `v1:quantum:${now.toString(16)}`;
        
      case '@tomorrow':
        // Tomorrow's version (doesn't exist yet)
        const tomorrow = now + 86400000;
        return `v1:future:${tomorrow.toString(16)}`;
        
      case '@yesterday':
        // Yesterday's version (from history)
        const yesterday = now - 86400000;
        return `v1:past:${yesterday.toString(16)}`;
        
      case '@superposition':
        // All versions at once
        return `v1:superposition:${Math.random().toString(16).slice(2)}`;
        
      default:
        return quantum;
    }
  }
}