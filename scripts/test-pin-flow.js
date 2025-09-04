const { resetDatabaseToInitialState } = require('../src/lib/db');

async function testPinFlow() {
  try {
    console.log('🧪 Testing PIN Setup Flow...');
    
    // Reset database to initial state
    const success = await resetDatabaseToInitialState();
    
    if (success) {
      console.log('✅ Database reset successful');
      console.log('📱 Now restart the app to test the flow:');
      console.log('   1. App should show First Time Setup (profile + photo)');
      console.log('   2. After setup, should show PIN Setup');
      console.log('   3. After PIN setup, should show Home screen');
      console.log('   4. On next app open, should show PIN Login');
      console.log('');
      console.log('🔄 To test page reload flow:');
      console.log('   1. Complete profile setup and PIN setup');
      console.log('   2. Use forcePinLogin() in app to clear session');
      console.log('   3. App should show PIN Login (not First Time Setup)');
    } else {
      console.log('❌ Database reset failed');
    }
  } catch (error) {
    console.error('❌ Test failed:', error);
  }
}

testPinFlow();
