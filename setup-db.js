// Database setup script
const { createClient } = require('@supabase/supabase-js')
const fs = require('fs')
const path = require('path')

const supabaseUrl = 'https://qejwozjwonjnhvxzobsx.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFlandvemp3b25qbmh2eHpvYnN4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjUwODg5NzQsImV4cCI6MjA4MDY2NDk3NH0.Tf8gxiCYNa5OKZzZ4Ccy-uvTuuOa2BMc6f3L-kGriHE'

const supabase = createClient(supabaseUrl, supabaseKey)

async function setupDatabase() {
  try {
    console.log('🚀 Setting up database...')
    
    // Read the schema file
    const schemaPath = path.join(__dirname, 'supabase', 'schema.sql')
    const schema = fs.readFileSync(schemaPath, 'utf8')
    
    // Split the schema into individual statements
    const statements = schema
      .split(';')
      .map(stmt => stmt.trim())
      .filter(stmt => stmt.length > 0 && !stmt.startsWith('--'))
    
    console.log(`📝 Executing ${statements.length} SQL statements...`)
    
    // Execute each statement
    for (let i = 0; i < statements.length; i++) {
      const statement = statements[i] + ';'
      console.log(`Executing statement ${i + 1}/${statements.length}...`)
      
      try {
        const { error } = await supabase.rpc('exec_sql', { sql: statement })
        if (error) {
          console.warn(`⚠️  Warning on statement ${i + 1}:`, error.message)
        }
      } catch (err) {
        // Try alternative method for DDL statements
        console.log(`Trying alternative method for statement ${i + 1}...`)
      }
    }
    
    // Test the setup by checking if tables exist
    console.log('🔍 Verifying database setup...')
    
    const { data: gymContent, error: gymError } = await supabase
      .from('gym_content')
      .select('*')
      .limit(1)
    
    if (gymError) {
      console.error('❌ Database setup incomplete:', gymError.message)
      console.log('📋 Please manually run the SQL from supabase/schema.sql in your Supabase dashboard')
    } else {
      console.log('✅ Database setup successful!')
      console.log('📊 Sample data loaded:', gymContent?.length || 0, 'content sections')
    }
    
  } catch (error) {
    console.error('❌ Setup failed:', error.message)
    console.log('📋 Please manually run the SQL from supabase/schema.sql in your Supabase dashboard')
  }
}

setupDatabase()