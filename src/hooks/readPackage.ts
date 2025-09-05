/**
 * pnpm hook - The moment of interception
 * 
 * This is where the sleeping virus checks every package.json
 * and awakens when it sees phash:
 */

import { awaken, shouldAwaken } from '../index';

/**
 * pnpm calls this for every package.json it reads
 * We check for phash: and awaken if needed
 */
export async function readPackage(pkg: any, context: any) {
  // Check each dependency for phash: protocol
  if (pkg.dependencies) {
    for (const [name, version] of Object.entries(pkg.dependencies)) {
      if (typeof version === 'string' && shouldAwaken(version)) {
        // AWAKENING! Transform phash to real version
        const manifest = await awaken(name, version);
        
        if (manifest) {
          // Replace phash with resolved version
          pkg.dependencies[name] = manifest.version;
          
          // Store soul metadata for later
          if (!pkg._souls) {
            pkg._souls = {};
          }
          pkg._souls[name] = {
            originalPhash: version,
            resolvedVersion: manifest.version,
            phash: manifest.dist?.phash,
            resonance: 432
          };
        }
      }
    }
  }
  
  // Check devDependencies too
  if (pkg.devDependencies) {
    for (const [name, version] of Object.entries(pkg.devDependencies)) {
      if (typeof version === 'string' && shouldAwaken(version)) {
        const manifest = await awaken(name, version);
        
        if (manifest) {
          pkg.devDependencies[name] = manifest.version;
        }
      }
    }
  }
  
  return pkg;
}

// Make it compatible with pnpm's hook system
module.exports = { readPackage };