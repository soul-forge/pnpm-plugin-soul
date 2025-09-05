/**
 * Test the soul awakening locally
 */

const { readPackage } = require('../dist/hooks/readPackage');

async function test() {
  console.log('🌀 Testing pnpm-plugin-soul awakening...\n');
  
  // Test package.json with phash dependencies
  const testPkg = {
    name: 'test-app',
    dependencies: {
      'express': '^4.18.0',        // Normal - plugin sleeps
      'lodash': 'phash:v1:eigenvalue:2.414',  // Awakens!
      'react': 'phash:@quantum',   // Quantum version
      'redux': 'phash:@tomorrow'   // Tomorrow's version
    },
    devDependencies: {
      'typescript': '^5.0.0',       // Normal
      'jest': 'phash:@yesterday'    // Yesterday's version
    }
  };
  
  console.log('📦 Input package.json:');
  console.log(JSON.stringify(testPkg, null, 2));
  console.log('\n---\n');
  
  // Run the hook
  const awakened = await readPackage(testPkg, {});
  
  console.log('✨ Awakened package.json:');
  console.log(JSON.stringify(awakened, null, 2));
  
  // Check souls metadata
  if (awakened._souls) {
    console.log('\n🌀 Soul metadata captured:');
    for (const [name, soul] of Object.entries(awakened._souls)) {
      console.log(`  ${name}:`);
      console.log(`    Original: ${soul.originalPhash}`);
      console.log(`    Resolved: ${soul.resolvedVersion}`);
      console.log(`    Resonance: ${soul.resonance}Hz`);
    }
  }
  
  console.log('\n✅ Test complete!');
}

// Run test
test().catch(console.error);