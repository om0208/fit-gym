# Gym Website with Admin Panel

A modern, responsive gym website built with Next.js 14, TypeScript, TailwindCSS, and Supabase. Features a dynamic content management system through a secure admin panel.

## Features

### Public Website
- **Hero Section**: Eye-catching landing with customizable content
- **Services**: Training, Diet, and Membership information
- **Testimonials**: Customer reviews and ratings
- **Pricing**: Dynamic membership plans with features
- **Gallery**: Categorized image gallery
- **Contact**: Contact form with submission tracking
- **Responsive Design**: Mobile-first, dark theme

### Admin Panel
- **Content Management**: Edit all homepage sections
- **Membership Plans**: Create, edit, and delete plans
- **Contact Management**: View and manage form submissions
- **Gallery Management**: Upload and organize images via Cloudinary
- **Authentication**: Secure email-based login

## Tech Stack

- **Frontend**: Next.js 14 (App Router), TypeScript, TailwindCSS
- **Backend**: Supabase (PostgreSQL, Auth, Real-time)
- **UI Components**: Custom components with Lucide React icons
- **Image Management**: Cloudinary integration
- **Styling**: Design tokens system for consistent theming

## Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Supabase account
- Cloudinary account (optional, for image uploads)

### 1. Clone and Install
```bash
git clone <repository-url>
cd gym-website
npm install
```

### 2. Environment Setup
Copy `.env.local.example` to `.env.local` and fill in your credentials:

```bash
cp .env.local.example .env.local
```

Required environment variables:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

### 3. Database Setup
1. Create a new Supabase project
2. Run the SQL schema from `supabase/schema.sql` in your Supabase SQL editor
3. This will create all necessary tables, policies, and sample data

### 4. Admin User Setup
Create an admin user in your Supabase Auth dashboard:
1. Go to Authentication > Users in your Supabase dashboard
2. Click "Add user"
3. Enter email and password
4. Use these credentials to log into the admin panel

### 5. Run Development Server
```bash
npm run dev
```

Visit:
- **Public site**: http://localhost:3000
- **Admin panel**: http://localhost:3000/admin

## Project Structure

```
gym-website/
├── src/
│   ├── app/
│   │   ├── admin/           # Admin panel pages
│   │   ├── globals.css      # Global styles
│   │   └── page.tsx         # Homepage
│   └── components/
│       ├── admin/           # Admin panel components
│       ├── layout/          # Header, Footer
│       ├── sections/        # Homepage sections
│       └── ui/              # Reusable UI components
├── lib/
│   ├── design-tokens.ts     # Design system tokens
│   ├── utils.ts             # Utility functions
│   └── supabase/            # Supabase configuration
├── supabase/
│   └── schema.sql           # Database schema
└── public/                  # Static assets
```

## Database Schema

### Tables
- **gym_content**: Dynamic content for homepage sections (JSON)
- **membership_plans**: Pricing plans with features
- **contact_submissions**: Contact form submissions with status tracking
- **gallery_images**: Image gallery with Cloudinary URLs and categories

### Security
- Row Level Security (RLS) enabled on all tables
- Public read access for content display
- Authenticated access required for admin operations
- Public insert allowed for contact form submissions

## Admin Panel Features

### Content Editor
- Edit hero section (title, subtitle, description, buttons)
- Manage services content
- Update testimonials

### Membership Manager
- Create/edit/delete membership plans
- Set pricing and features
- Mark plans as "popular"

### Contact Manager
- View all contact submissions
- Update submission status (pending/reviewed/responded)
- Contact details and message viewing

### Gallery Manager
- Upload images via Cloudinary URLs
- Organize by categories
- Add alt text for accessibility

## Customization

### Design Tokens
Modify `lib/design-tokens.ts` to customize:
- Color palette
- Typography
- Spacing
- Shadows and effects

### Adding New Sections
1. Create component in `components/sections/`
2. Add to homepage in `src/app/page.tsx`
3. Add content management in admin panel if needed

### Styling
- Uses TailwindCSS with custom design tokens
- Dark theme by default
- Responsive design with mobile-first approach

## Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Connect repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Other Platforms
The app can be deployed to any platform supporting Next.js:
- Netlify
- Railway
- DigitalOcean App Platform

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL | Yes |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous key | Yes |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name | Optional |
| `CLOUDINARY_API_KEY` | Cloudinary API key | Optional |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret | Optional |

## Security Considerations

- Admin routes protected by Supabase Auth
- Row Level Security policies implemented
- Environment variables for sensitive data
- Input validation on forms
- HTTPS required for production

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details

## Support

For issues and questions:
1. Check the documentation
2. Search existing issues
3. Create a new issue with detailed information

---

Built with ❤️ using Next.js, Supabase, and TailwindCSS