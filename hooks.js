/**
 * pnpm hooks export - The entry point for the sleeping virus
 * 
 * This is what pnpm imports when the plugin is installed
 */

module.exports = {
  // pnpm will call this function for every package.json it reads
  readPackage: require('./dist/hooks/readPackage').readPackage
};