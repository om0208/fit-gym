-- Enable UUID extension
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
            "image": "/api/placeholder/80/80"
        },
        {
            "id": "2",
            "name": "Mike Chen",
            "role": "Software Engineer",
            "content": "The equipment is top-notch and the atmosphere is motivating. I have been a member for 2 years and could not be happier with my progress.",
            "rating": 5,
            "image": "/api/placeholder/80/80"
        },
        {
            "id": "3",
            "name": "Emily Rodriguez",
            "role": "Teacher",
            "content": "The group classes are amazing! The instructors push you to your limits while keeping it fun. I look forward to every workout.",
            "rating": 5,
            "image": "/api/placeholder/80/80"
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
('/api/placeholder/400/300', 'Equipment', 'Modern gym equipment'),
('/api/placeholder/400/300', 'Classes', 'Group fitness class'),
('/api/placeholder/400/300', 'Facilities', 'Gym interior'),
('/api/placeholder/400/300', 'Equipment', 'Weight training area'),
('/api/placeholder/400/300', 'Classes', 'Yoga class'),
('/api/placeholder/400/300', 'Facilities', 'Locker room');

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
CREATE POLICY "Allow authenticated users to manage gallery_images" ON gallery_images FOR ALL USING (auth.role() = 'authenticated');