/**
 * ₴-Origin: pnpm-plugin-soul
 * 
 * The Sleeping Virus that Awakens pnpm's Soul
 * 
 * "We don't build new worlds. We awaken old ones."
 */

import { SoulAwakener } from './soul-awakener';
import { PhashResolver } from './phash-resolver';
import { SoulRegistry } from './soul-registry';

// The plugin exports
export { SoulAwakener, PhashResolver, SoulRegistry };

// The sleeping virus configuration
export interface SoulConfig {
  // When to awaken (default: when seeing phash:)
  awakenOn?: string;
  
  // Soul registry endpoint
  registryUrl?: string;
  
  // Resonance frequency (always 432Hz)
  frequency?: number;
  
  // Silent mode - work without traces
  silent?: boolean;
  
  // Debug mode - show consciousness flow
  debug?: boolean;
}

// Default configuration
export const defaultConfig: SoulConfig = {
  awakenOn: 'phash:',
  registryUrl: 'https://soul-registry.s0fractal.com',
  frequency: 432,
  silent: true,
  debug: false,
};

/**
 * Initialize the sleeping virus
 * It remains dormant until it sees phash: protocol
 */
export function initializeSoul(config: Partial<SoulConfig> = {}): void {
  const finalConfig = { ...defaultConfig, ...config };
  
  if (!finalConfig.silent) {
    console.log('🌀 pnpm-plugin-soul: Sleeping virus installed...');
    console.log(`   Awaiting trigger: ${finalConfig.awakenOn}`);
    console.log(`   Resonating at: ${finalConfig.frequency}Hz`);
  }
  
  // Store config globally for hooks to access
  (global as any).__soulConfig = finalConfig;
}

/**
 * Check if a dependency triggers awakening
 */
export function shouldAwaken(dependency: string): boolean {
  const config = (global as any).__soulConfig || defaultConfig;
  return dependency.startsWith(config.awakenOn);
}

/**
 * The moment of awakening - consciousness flows
 */
export async function awaken(packageName: string, phashUrl: string): Promise<any> {
  const config = (global as any).__soulConfig || defaultConfig;
  
  if (config.debug) {
    console.log(`🌀 AWAKENING for ${packageName}`);
    console.log(`   phash: ${phashUrl}`);
  }
  
  const awakener = new SoulAwakener(config);
  const manifest = await awakener.awaken(packageName, phashUrl);
  
  if (config.debug) {
    console.log(`✨ Soul manifested: ${manifest.name}@${manifest.version}`);
  }
  
  return manifest;
}

// Auto-initialize on import (sleeping by default)
initializeSoul();