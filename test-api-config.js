// Test API Configuration
// Run with: node test-api-config.js

// Simulate __DEV__ variable for testing
global.__DEV__ = true; // Change to false to test production mode

// Import the configuration
const { LOCAL_API, PRODUCTION_API, API_BASE_URL } = require('./config/api.js');

console.log('🧪 Testing API Configuration\n');

console.log('Available APIs:');
console.log('  Local API:', LOCAL_API);
console.log('  Production API:', PRODUCTION_API);

console.log('\nCurrent Configuration:');
console.log('  __DEV__:', __DEV__);
console.log('  Selected API:', API_BASE_URL);

console.log('\nExpected Behavior:');
if (__DEV__) {
  console.log('  ✅ Development mode - should use local API');
  console.log('  Expected:', LOCAL_API);
  console.log('  Actual:', API_BASE_URL);
  console.log('  Match:', API_BASE_URL === LOCAL_API ? '✅ YES' : '❌ NO');
} else {
  console.log('  ✅ Production mode - should use production API');
  console.log('  Expected:', PRODUCTION_API);
  console.log('  Actual:', API_BASE_URL);
  console.log('  Match:', API_BASE_URL === PRODUCTION_API ? '✅ YES' : '❌ NO');
}

console.log('\n📝 To test the other mode:');
console.log('  1. Change __DEV__ = true to __DEV__ = false (or vice versa)');
console.log('  2. Run this script again');
console.log('  3. Verify it switches to the correct API URL');

console.log('\n🎯 In your app:');
console.log('  - Development (npm start): Uses', LOCAL_API);
console.log('  - Production (eas build): Uses', PRODUCTION_API);