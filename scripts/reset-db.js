const { resetDatabaseToInitialState } = require('../src/lib/db');

async function resetDatabase() {
  try {
    console.log('🔄 Resetting Database...');
    
    const success = await resetDatabaseToInitialState();
    
    if (success) {
      console.log('✅ Database reset successful');
      console.log('📱 Now restart the app - it should show First Time Setup');
    } else {
      console.log('❌ Database reset failed');
    }
    
  } catch (error) {
    console.error('❌ Error resetting database:', error);
  }
}

resetDatabase();
