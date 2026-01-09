# Deploying Gym Website to Vercel

This guide will walk you through deploying your Next.js gym website to Vercel, including database setup, environment configuration, and domain management.

## Prerequisites

Before deploying, ensure you have:
- ✅ A GitHub account
- ✅ A Vercel account (free tier available)
- ✅ A Supabase project with database configured
- ✅ Your gym website code ready

## Step 1: Prepare Your Repository

### 1.1 Push to GitHub

If you haven't already, push your code to GitHub:

```bash
# Initialize git repository (if not already done)
git init

# Add all files
git add .

# Commit your changes
git commit -m "Initial commit: Complete gym website with admin panel"

# Add your GitHub repository as origin
git remote add origin https://github.com/YOUR_USERNAME/gym-website.git

# Push to GitHub
git push -u origin main
```

### 1.2 Verify Required Files

Ensure these files are in your repository:
- ✅ `package.json` - Dependencies and scripts
- ✅ `next.config.js` - Next.js configuration
- ✅ `.env.local.example` - Environment variables template
- ✅ `supabase/schema.sql` - Database schema
- ✅ `README.md` - Project documentation

## Step 2: Set Up Supabase (Production Database)

### 2.1 Create Production Database

1. Go to [Supabase Dashboard](https://supabase.com/dashboard)
2. Click "New Project"
3. Choose your organization
4. Fill in project details:
   - **Name**: `gym-website-prod`
   - **Database Password**: Generate a strong password
   - **Region**: Choose closest to your users
5. Click "Create new project"

### 2.2 Configure Database Schema

1. Wait for project to be ready (2-3 minutes)
2. Go to **SQL Editor** in your Supabase dashboard
3. Copy the contents of `supabase/schema.sql`
4. Paste into the SQL editor
5. Click **Run** to create all tables and sample data

### 2.3 Get Production Credentials

1. Go to **Settings** → **API**
2. Copy these values:
   - **Project URL** (starts with `https://`)
   - **anon public** key (starts with `eyJ`)

## Step 3: Deploy to Vercel

### 3.1 Connect GitHub Repository

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click **"New Project"**
3. Import your GitHub repository:
   - Search for `gym-website`
   - Click **Import**

### 3.2 Configure Project Settings

**Framework Preset**: Next.js (auto-detected)
**Root Directory**: `./` (leave default)
**Build Command**: `npm run build` (auto-detected)
**Output Directory**: `.next` (auto-detected)

### 3.3 Add Environment Variables

In the **Environment Variables** section, add:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

**Important**: Use your **production** Supabase credentials, not development ones.

### 3.4 Deploy

1. Click **Deploy**
2. Wait for deployment (usually 2-3 minutes)
3. Your site will be available at `https://your-project-name.vercel.app`

## Step 4: Post-Deployment Setup

### 4.1 Create Admin User

1. Go to your Supabase dashboard → **Authentication** → **Users**
2. Click **Add user**
3. Enter admin credentials:
   - **Email**: `admin@yourgym.com`
   - **Password**: Create a strong password
   - **Email Confirm**: ✅ Checked
4. Click **Create user**

### 4.2 Test Your Deployment

Visit your deployed site and test:
- ✅ Homepage loads correctly
- ✅ All sections display properly
- ✅ Gallery images load
- ✅ Contact form works
- ✅ Admin login functions
- ✅ Admin panel accessible

### 4.3 Import Real Images (Optional)

1. Visit `https://your-site.vercel.app/import-images`
2. Click **Import Images** to populate gallery with real photos
3. Verify images display correctly

## Step 5: Custom Domain (Optional)

### 5.1 Add Custom Domain

1. In Vercel dashboard, go to your project
2. Click **Settings** → **Domains**
3. Add your domain (e.g., `yourgym.com`)
4. Follow DNS configuration instructions

### 5.2 Configure DNS

Add these records to your domain provider:

**For root domain (yourgym.com):**
```
Type: A
Name: @
Value: 76.76.19.61
```

**For www subdomain:**
```
Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

## Step 6: Environment Management

### 6.1 Environment Variables by Environment

**Development** (`.env.local`):
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-dev-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-dev-anon-key
```

**Production** (Vercel Dashboard):
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-prod-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-prod-anon-key
```

### 6.2 Update Environment Variables

To update production environment variables:
1. Go to Vercel Dashboard → Your Project → **Settings** → **Environment Variables**
2. Edit existing variables or add new ones
3. **Redeploy** your application for changes to take effect

## Step 7: Continuous Deployment

### 7.1 Automatic Deployments

Vercel automatically deploys when you push to your main branch:

```bash
# Make changes to your code
git add .
git commit -m "Update: Added new features"
git push origin main
```

Your site will automatically redeploy in 2-3 minutes.

### 7.2 Preview Deployments

- **Feature branches** get preview URLs
- **Pull requests** get preview deployments
- Test changes before merging to main

## Step 8: Monitoring & Analytics

### 8.1 Vercel Analytics

1. Go to your project dashboard
2. Click **Analytics** tab
3. Enable **Web Analytics** for visitor insights

### 8.2 Performance Monitoring

Monitor your site's performance:
- **Core Web Vitals**
- **Page load times**
- **Error tracking**
- **User engagement**

## Troubleshooting

### Common Issues

**Build Fails:**
```bash
# Check build locally first
npm run build

# Fix any TypeScript or build errors
npm run lint
```

**Environment Variables Not Working:**
- Ensure variables start with `NEXT_PUBLIC_` for client-side access
- Redeploy after adding/changing environment variables
- Check variable names match exactly

**Database Connection Issues:**
- Verify Supabase URL and key are correct
- Check Supabase project is active
- Ensure RLS policies allow public access where needed

**Images Not Loading:**
- Check image URLs are accessible
- Verify Unsplash URLs are not blocked
- Test image import functionality

### Getting Help

**Vercel Support:**
- [Vercel Documentation](https://vercel.com/docs)
- [Vercel Community](https://github.com/vercel/vercel/discussions)

**Supabase Support:**
- [Supabase Documentation](https://supabase.com/docs)
- [Supabase Community](https://github.com/supabase/supabase/discussions)

## Security Checklist

Before going live, ensure:
- ✅ Strong admin passwords
- ✅ Supabase RLS policies configured
- ✅ Environment variables secured
- ✅ No sensitive data in repository
- ✅ HTTPS enabled (automatic with Vercel)
- ✅ Regular backups configured

## Performance Optimization

### 8.1 Image Optimization

Images are automatically optimized by Next.js and Vercel:
- **WebP format** for modern browsers
- **Responsive images** for different screen sizes
- **Lazy loading** for better performance

### 8.2 Caching

Vercel provides automatic caching:
- **Static assets** cached at edge
- **API routes** can be cached
- **ISR (Incremental Static Regeneration)** for dynamic content

## Backup Strategy

### 8.1 Database Backups

Supabase provides automatic backups:
- **Daily backups** for 7 days (free tier)
- **Point-in-time recovery** (paid plans)

### 8.2 Code Backups

Your code is backed up in:
- **GitHub repository**
- **Vercel deployment history**
- **Local development environment**

## Scaling Considerations

As your gym grows, consider:
- **Supabase Pro** for more database resources
- **Vercel Pro** for advanced features
- **CDN optimization** for global users
- **Database optimization** for better performance

---

## Quick Deployment Checklist

- [ ] Code pushed to GitHub
- [ ] Supabase production database created
- [ ] Database schema imported
- [ ] Vercel project created and connected
- [ ] Environment variables configured
- [ ] First deployment successful
- [ ] Admin user created
- [ ] All features tested
- [ ] Custom domain configured (optional)
- [ ] Analytics enabled

## Support

For deployment issues or questions:
1. Check this guide first
2. Review Vercel and Supabase documentation
3. Check GitHub issues in your repository
4. Contact support if needed

---

**Congratulations!** 🎉 Your gym website is now live and ready to help grow your fitness business!

**Live Site**: `https://your-project-name.vercel.app`
**Admin Panel**: `https://your-project-name.vercel.app/admin`