require('dotenv').config();
const mysql = require('mysql2/promise');
const fs = require('fs').promises;
const path = require('path');

async function runMigration() {
  let connection;
  
  try {
    console.log('🔄 Starting database migration...');
    
    // Create connection
    connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      port: process.env.DB_PORT,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      multipleStatements: true
    });
    
    console.log('✅ Connected to database');
    
    // Read schema file
    const schemaPath = path.join(__dirname, '../database/schema.sql');
    const schema = await fs.readFile(schemaPath, 'utf8');
    
    console.log('📄 Executing schema...');
    
    // Execute schema
    await connection.query(schema);
    
    console.log('✅ Migration completed successfully');
    console.log('\nCreated tables:');
    console.log('  - contact_submissions');
    console.log('  - admissions_enquiries');
    console.log('  - sms_log');
    console.log('  - api_access_log');
    console.log('  - news_articles');
    console.log('  - system_settings');
    
  } catch (error) {
    console.error('❌ Migration failed:', error.message);
    process.exit(1);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

// Run migration
runMigration();
