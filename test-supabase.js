// Simple test to check Supabase connection
// Run with: node test-supabase.js

const { createClient } = require('@supabase/supabase-js')

const supabaseUrl = 'https://qejwozjwonjnhvxzobsx.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFlandvemp3b25qbmh2eHpvYnN4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjUwODg5NzQsImV4cCI6MjA4MDY2NDk3NH0.Tf8gxiCYNa5OKZzZ4Ccy-uvTuuOa2BMc6f3L-kGriHE'

const supabase = createClient(supabaseUrl, supabaseKey)

async function testConnection() {
  try {
    console.log('Testing Supabase connection...')
    
    // Test basic connection
    const { data, error } = await supabase
      .from('gym_content')
      .select('*')
      .limit(1)
    
    if (error) {
      console.error('❌ Connection failed:', error.message)
      if (error.message.includes('relation "gym_content" does not exist')) {
        console.log('📝 Database tables not created yet. Please run the schema from supabase/schema.sql')
      }
    } else {
      console.log('✅ Supabase connection successful!')
      console.log('📊 Sample data:', data)
    }
  } catch (err) {
    console.error('❌ Error:', err.message)
  }
}

testConnection()