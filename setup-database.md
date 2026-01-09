# Database Setup Instructions

## Step 1: Access Supabase SQL Editor
1. Go to your Supabase project dashboard: https://supabase.com/dashboard/project/qejwozjwonjnhvxzobsx
2. Click on "SQL Editor" in the left sidebar
3. Click "New Query"

## Step 2: Run the Database Schema
Copy and paste the entire content from `supabase/schema.sql` into the SQL editor and click "Run".

This will create:
- All necessary tables (gym_content, membership_plans, contact_submissions, gallery_images)
- Sample data for testing
- Row Level Security policies
- Proper indexes for performance

## Step 3: Create Admin User
1. Go to "Authentication" > "Users" in your Supabase dashboard
2. Click "Add user"
3. Enter:
   - Email: admin@gym.com (or your preferred email)
   - Password: Choose a secure password
   - Email Confirm: true
4. Click "Create user"

## Step 4: Test the Application
1. Visit http://localhost:3000 - Should show the gym website with sample data
2. Visit http://localhost:3000/admin/login - Use the admin credentials you just created
3. After login, you'll access the admin panel to manage content

## Troubleshooting
If you encounter any errors:
1. Check that your Supabase URL and key are correct in `.env.local`
2. Ensure the database schema was run successfully
3. Verify the admin user was created properly
4. Check the browser console for any JavaScript errors

## Quick Test
Try visiting http://localhost:3000 now - you should see the gym website loading with placeholder data until the database is set up.