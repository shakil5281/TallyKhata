const { initDB } = require('../src/lib/db');

async function simpleDbCheck() {
  try {
    console.log('🔍 Simple Database Check...');
    
    // Just initialize database
    await initDB();
    console.log('✅ Database initialized successfully');
    
    // Don't call other functions to avoid loops
    console.log('✅ Basic check completed');
    
  } catch (error) {
    console.error('❌ Error:', error);
  }
}

simpleDbCheck();
