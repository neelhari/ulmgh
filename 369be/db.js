const path = require('path');
const { Pool } = require('pg');
require('dotenv').config({ path: path.join(__dirname, '.env') });
require('dotenv').config({ path: path.join(__dirname, '.env.newdb') });

const connectionString = process.env.NEW_DATABASE_URL || process.env.DATABASE_URL;

const pool = new Pool({
  connectionString,
  ssl: { rejectUnauthorized: true },
  max: 5,
  connectionTimeoutMillis: 30000,
});

pool.connect()
  .then(async (client) => {
    console.log('✅ Neon DB connected');
    try {
      await client.query(`
        ALTER TABLE users ADD COLUMN IF NOT EXISTS apple_id VARCHAR(255);
        ALTER TABLE users ADD COLUMN IF NOT EXISTS google_id VARCHAR(255);
        ALTER TABLE users ADD COLUMN IF NOT EXISTS is_deleted BOOLEAN DEFAULT FALSE;
        ALTER TABLE vendors ADD COLUMN IF NOT EXISTS business_type VARCHAR(120);
        ALTER TABLE vendors ADD COLUMN IF NOT EXISTS business_categories JSONB DEFAULT '[]'::jsonb;
        ALTER TABLE vendors ADD COLUMN IF NOT EXISTS other_business_category VARCHAR(255);
        ALTER TABLE vendors ADD COLUMN IF NOT EXISTS pan_number VARCHAR(20);
        ALTER TABLE vendors ADD COLUMN IF NOT EXISTS aadhaar_doc_url TEXT;
        ALTER TABLE vendors ADD COLUMN IF NOT EXISTS business_doc_urls JSONB DEFAULT '[]'::jsonb;
        CREATE TABLE IF NOT EXISTS wellbeing_videos (
          id SERIAL PRIMARY KEY,
          title VARCHAR(255) NOT NULL,
          duration VARCHAR(80) NOT NULL DEFAULT '10 Min',
          description TEXT NOT NULL DEFAULT '',
          video_url TEXT NOT NULL,
          display_order INT NOT NULL DEFAULT 0,
          is_active BOOLEAN NOT NULL DEFAULT TRUE,
          created_at TIMESTAMP DEFAULT NOW(),
          updated_at TIMESTAMP DEFAULT NOW()
        );
      `);
    } catch (migErr) {
      console.warn('Startup migration note:', migErr.message);
    }
    client.release();
  })
  .catch(err => console.error('❌ DB error:', err.message));

pool.on('error', (err, client) => {
  console.error('Unexpected error on idle client', err);
});

module.exports = pool;
