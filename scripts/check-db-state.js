const { initDB, isProfileComplete, checkPinExists } = require('../src/lib/db');

async function checkDatabaseState() {
  try {
    console.log('🔍 Checking Database State...');
    
    // Initialize database
    await initDB();
    console.log('✅ Database initialized');
    
    // Check profile completeness
    const profileComplete = await isProfileComplete();
    console.log('🔍 Profile Complete:', profileComplete);
    
    // Check PIN existence
    const pinExists = await checkPinExists();
    console.log('🔍 PIN Exists:', pinExists);
    
    console.log('');
    console.log('📱 Expected App Behavior:');
    if (!profileComplete) {
      console.log('   → Show First Time Setup Screen');
    } else if (!pinExists) {
      console.log('   → Show PIN Setup Screen');
    } else {
      console.log('   → Show PIN Login Screen');
    }
    
  } catch (error) {
    console.error('❌ Error checking database state:', error);
  }
}

checkDatabaseState();
