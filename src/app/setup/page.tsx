'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Copy, ExternalLink, CheckCircle } from 'lucide-react'

export default function SetupPage() {
  const [copied, setCopied] = useState(false)
  
  const sqlSchema = `-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create gym_content table for dynamic content management
CREATE TABLE gym_content (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    section VARCHAR(50) NOT NULL UNIQUE,
    content JSONB NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create membership_plans table
CREATE TABLE membership_plans (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    features TEXT[] NOT NULL,
    duration VARCHAR(20) NOT NULL DEFAULT 'month',
    popular BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create contact_submissions table
CREATE TABLE contact_submissions (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    message TEXT NOT NULL,
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'reviewed', 'responded')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create gallery_images table
CREATE TABLE gallery_images (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    cloudinary_url TEXT NOT NULL,
    category VARCHAR(50) NOT NULL,
    alt_text TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX idx_gym_content_section ON gym_content(section);
CREATE INDEX idx_membership_plans_popular ON membership_plans(popular);
CREATE INDEX idx_contact_submissions_status ON contact_submissions(status);
CREATE INDEX idx_contact_submissions_created_at ON contact_submissions(created_at DESC);
CREATE INDEX idx_gallery_images_category ON gallery_images(category);
CREATE INDEX idx_gallery_images_created_at ON gallery_images(created_at DESC);

-- Insert default content
INSERT INTO gym_content (section, content) VALUES 
('hero', '{
    "title": "Transform Your Body",
    "subtitle": "Achieve Your Fitness Goals",
    "description": "Join our premium gym and experience world-class equipment, expert trainers, and a supportive community that will help you reach your fitness potential.",
    "primaryButtonText": "Start Your Journey",
    "secondaryButtonText": "View Plans",
    "backgroundImage": ""
}'),
('services', '{
    "title": "Our Services",
    "subtitle": "Everything you need to achieve your fitness goals",
    "services": [
        {
            "id": "training",
            "title": "Personal Training",
            "description": "One-on-one sessions with certified trainers tailored to your specific goals and fitness level.",
            "icon": "dumbbell",
            "features": ["Customized workout plans", "Progress tracking", "Nutrition guidance", "24/7 support"]
        },
        {
            "id": "diet",
            "title": "Nutrition Plans",
            "description": "Personalized meal plans and nutritional guidance to complement your fitness journey.",
            "icon": "apple",
            "features": ["Custom meal plans", "Macro tracking", "Supplement advice", "Regular check-ins"]
        },
        {
            "id": "group",
            "title": "Group Classes",
            "description": "High-energy group fitness classes led by experienced instructors in a motivating environment.",
            "icon": "users",
            "features": ["HIIT classes", "Yoga sessions", "Strength training", "Cardio workouts"]
        }
    ]
}'),
('testimonials', '{
    "title": "What Our Members Say",
    "subtitle": "Real stories from real people who transformed their lives",
    "testimonials": [
        {
            "id": "1",
            "name": "Sarah Johnson",
            "role": "Marketing Manager",
            "content": "This gym completely changed my life. The trainers are incredibly knowledgeable and supportive. I have lost 30 pounds and gained so much confidence!",
            "rating": 5,
            "image": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face"
        },
        {
            "id": "2",
            "name": "Mike Chen",
            "role": "Software Engineer",
            "content": "The equipment is top-notch and the atmosphere is motivating. I have been a member for 2 years and could not be happier with my progress.",
            "rating": 5,
            "image": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face"
        },
        {
            "id": "3",
            "name": "Emily Rodriguez",
            "role": "Teacher",
            "content": "The group classes are amazing! The instructors push you to your limits while keeping it fun. I look forward to every workout.",
            "rating": 5,
            "image": "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face"
        }
    ]
}');

-- Insert default membership plans
INSERT INTO membership_plans (name, price, features, duration, popular) VALUES 
('Basic', 29.00, ARRAY['Access to gym equipment', 'Locker room access', 'Basic fitness assessment', 'Mobile app access'], 'month', false),
('Premium', 59.00, ARRAY['Everything in Basic', 'Unlimited group classes', 'Personal trainer consultation', 'Nutrition guidance', 'Priority booking', 'Guest passes (2/month)'], 'month', true),
('Elite', 99.00, ARRAY['Everything in Premium', 'Unlimited personal training', 'Custom meal plans', 'Recovery services', 'VIP locker room', 'Unlimited guest passes'], 'month', false);

-- Insert sample gallery images
INSERT INTO gallery_images (cloudinary_url, category, alt_text) VALUES 
('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=600&fit=crop', 'Equipment', 'Modern gym with dumbbells and weight equipment'),
('https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&h=600&fit=crop', 'Classes', 'Group fitness class in action'),
('https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&h=600&fit=crop', 'Facilities', 'Modern gym interior with natural lighting'),
('https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop', 'Equipment', 'Weight training area with barbells and plates'),
('https://images.unsplash.com/photo-1506629905607-d405b7a82d42?w=800&h=600&fit=crop', 'Classes', 'Yoga class with multiple participants'),
('https://images.unsplash.com/photo-1593079831268-3381b0db4a77?w=800&h=600&fit=crop', 'Facilities', 'Spacious gym floor with equipment layout'),
('https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=800&h=600&fit=crop', 'Cardio', 'Cardio machines and treadmills'),
('https://images.unsplash.com/photo-1594737625785-a6cbdabd333c?w=800&h=600&fit=crop', 'Strength', 'Barbell and powerlifting section'),
('https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=800&h=600&fit=crop', 'Training', 'Personal training session with trainer and client'),
('https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=800&h=600&fit=crop', 'Equipment', 'Cable machine and functional training equipment'),
('https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&h=600&fit=crop', 'Classes', 'Pilates and stretching class'),
('https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop', 'Facilities', 'Relaxation and recovery area');

-- Enable Row Level Security (RLS)
ALTER TABLE gym_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE membership_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery_images ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access
CREATE POLICY "Allow public read access to gym_content" ON gym_content FOR SELECT USING (true);
CREATE POLICY "Allow public read access to membership_plans" ON membership_plans FOR SELECT USING (true);
CREATE POLICY "Allow public read access to gallery_images" ON gallery_images FOR SELECT USING (true);

-- Create policy for public insert on contact_submissions
CREATE POLICY "Allow public insert to contact_submissions" ON contact_submissions FOR INSERT WITH CHECK (true);

-- Create policies for authenticated admin access
CREATE POLICY "Allow authenticated users to manage gym_content" ON gym_content FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated users to manage membership_plans" ON membership_plans FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated users to manage contact_submissions" ON contact_submissions FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated users to manage gallery_images" ON gallery_images FOR ALL USING (auth.role() = 'authenticated');`

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(sqlSchema)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  return (
    <div className="min-h-screen bg-gray-900 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-gray-800 rounded-lg p-8 border border-gray-700">
          <h1 className="text-3xl font-bold text-white mb-6">Database Setup Required</h1>
          
          <div className="space-y-6">
            <div className="bg-yellow-900/20 border border-yellow-600 rounded-lg p-4">
              <h2 className="text-yellow-400 font-semibold mb-2">⚠️ Setup Required</h2>
              <p className="text-yellow-200">
                Your Supabase database needs to be set up before the application can work properly.
                Follow the steps below to complete the setup.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-white">Step 1: Open Supabase SQL Editor</h2>
              <div className="flex items-center space-x-4">
                <Button
                  onClick={() => window.open('https://supabase.com/dashboard/project/qejwozjwonjnhvxzobsx/sql', '_blank')}
                  className="flex items-center space-x-2"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>Open Supabase SQL Editor</span>
                </Button>
                <span className="text-gray-400">Click to open your project&apos;s SQL editor</span>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-white">Step 2: Copy and Run SQL Schema</h2>
              <div className="relative">
                <Textarea
                  value={sqlSchema}
                  readOnly
                  className="h-64 font-mono text-sm"
                  placeholder="SQL Schema will appear here..."
                />
                <Button
                  onClick={copyToClipboard}
                  className="absolute top-2 right-2"
                  size="sm"
                  variant="outline"
                >
                  {copied ? (
                    <>
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 mr-2" />
                      Copy SQL
                    </>
                  )}
                </Button>
              </div>
              <p className="text-gray-400 text-sm">
                Copy this SQL code and paste it into the Supabase SQL editor, then click "Run" to create all tables and sample data.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-white">Step 3: Create Admin User</h2>
              <div className="bg-gray-700 rounded-lg p-4">
                <ol className="list-decimal list-inside space-y-2 text-gray-300">
                  <li>Go to Authentication → Users in your Supabase dashboard</li>
                  <li>Click &quot;Add user&quot;</li>
                  <li>Enter email: <code className="bg-gray-600 px-2 py-1 rounded">admin@gym.com</code></li>
                  <li>Enter a secure password</li>
                  <li>Set &quot;Email Confirm&quot; to true</li>
                  <li>Click &quot;Create user&quot;</li>
                </ol>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-white">Step 4: Import Real Images</h2>
              <div className="bg-gray-700 rounded-lg p-4">
                <p className="text-gray-300 mb-3">
                  After setting up the database, enhance your website with professional gym photos:
                </p>
                <Button
                  onClick={() => window.location.href = '/import-images'}
                  variant="outline"
                  className="w-full md:w-auto"
                >
                  Import Real Gym Images
                </Button>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-white">Step 5: Test the Application</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Button
                  onClick={() => window.location.href = '/'}
                  variant="outline"
                  className="w-full"
                >
                  View Public Website
                </Button>
                <Button
                  onClick={() => window.location.href = '/admin/login'}
                  variant="outline"
                  className="w-full"
                >
                  Access Admin Panel
                </Button>
              </div>
            </div>

            <div className="bg-green-900/20 border border-green-600 rounded-lg p-4">
              <h3 className="text-green-400 font-semibold mb-2">✅ After Setup</h3>
              <p className="text-green-200">
                Once you complete these steps, your gym website will be fully functional with:
              </p>
              <ul className="list-disc list-inside mt-2 text-green-200 space-y-1">
                <li>Dynamic content management</li>
                <li>Working contact forms</li>
                <li>Admin panel access</li>
                <li>Membership plan management</li>
                <li>Gallery management</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}