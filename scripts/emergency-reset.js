const { initDB } = require('../src/lib/db');

async function emergencyReset() {
  try {
    console.log('🚨 Emergency Database Reset...');
    
    // Initialize database
    await initDB();
    console.log('✅ Database initialized');
    
    // Get database instance
    const db = require('../src/lib/db');
    
    // Clear all data
    await db.db.runAsync('DELETE FROM user_profile');
    await db.db.runAsync('DELETE FROM user_pin');
    await db.db.runAsync('DELETE FROM app_settings');
    
    console.log('✅ All data cleared');
    
    // Recreate basic structure
    await db.db.runAsync(`
      INSERT INTO user_profile (id, name, currency, business_name, profile_image) 
      VALUES (1, 'TallyKhata User', '৳', NULL, NULL)
    `);
    
    await db.db.runAsync(`
      INSERT INTO app_settings (id, app_version, language, theme_color) 
      VALUES (1, '1.0.0', 'en', '#fe4c24')
    `);
    
    console.log('✅ Basic structure recreated');
    console.log('📱 Now restart the app - it should work!');
    
  } catch (error) {
    console.error('❌ Emergency reset failed:', error);
  }
}

emergencyReset();
