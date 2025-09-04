# FlowList - Anonymous Club & Bar Reviews

A modern, anonymous platform for rating and discovering clubs, bars, and nightlife venues. No accounts required - just honest reviews from real people.

## 🎯 Features

- **Anonymous Reviews**: No personal information required, just age verification
- **Real-time Voting**: Upvote/downvote locations instantly
- **Location Discovery**: Find the best spots in your area
- **Gamification**: Earn points and level up for contributing
- **Mobile-First Design**: Optimized for mobile devices
- **Dark Theme**: Perfect for nightlife discovery

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- PostgreSQL database
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd flowlist
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env.local
   ```
   
   Edit `.env.local` with your database credentials:
   ```env
   DATABASE_URL="postgresql://username:password@localhost:5432/flowlist"
   JWT_SECRET="your-super-secret-jwt-key-here"
   ```

4. **Set up the database**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS
- **Database**: PostgreSQL with Prisma ORM
- **Icons**: Lucide React
- **Deployment**: Vercel (recommended)

## 📱 App Structure

```
app/
├── api/                 # API routes
│   ├── locations/       # Location CRUD operations
│   ├── votes/          # Voting system
│   ├── reviews/        # Review system
│   └── bookmarks/      # Bookmark functionality
├── components/         # React components
│   ├── AgeVerification.tsx
│   ├── FlowListApp.tsx
│   ├── LocationCard.tsx
│   ├── LocationDetail.tsx
│   └── AddLocationModal.tsx
├── context/           # React context
│   └── DeviceContext.tsx
└── globals.css        # Global styles

prisma/
└── schema.prisma      # Database schema

types/
└── index.ts          # TypeScript type definitions
```

## 🔐 Privacy & Security

- **Anonymous by Design**: No personal information collected
- **Device ID Only**: Uses anonymous device identifiers
- **Age Verification**: 21+ requirement with agreement
- **Data Protection**: Secure database with proper indexing
- **Content Moderation**: Admin tools for managing content

## 🎮 User Experience

### Age Verification
- Simple 21+ age confirmation
- Terms of service agreement
- Privacy-focused onboarding

### Main Features
- **Discover Tab**: Browse and search locations
- **Trending Tab**: See what's popular right now
- **Ranks Tab**: Track your contribution progress

### Interaction System
- **Voting**: Upvote/downvote locations (+2 points)
- **Reviews**: Write detailed reviews (+10 points)
- **Bookmarks**: Save favorite locations
- **Add Locations**: Contribute new venues (+25 points)

## 🏆 Gamification

### Levels
- **Explorer** (0+ points)
- **Scout** (100+ points)
- **Navigator** (300+ points)
- **Guide** (600+ points)
- **Expert** (1000+ points)
- **Master** (1500+ points)
- **Legend** (2500+ points)

### Points System
- Vote on location: +2 points
- Write review: +10 points
- Add new location: +25 points

## 🚀 Deployment

### Vercel (Recommended)

1. **Connect your repository to Vercel**
2. **Set environment variables in Vercel dashboard**
3. **Deploy automatically on push**

### Manual Deployment

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Start production server**
   ```bash
   npm start
   ```

### Database Setup

For production, use a managed PostgreSQL service:
- **Vercel Postgres**
- **Supabase**
- **PlanetScale**
- **Railway**

## 📊 Database Schema

### Core Tables
- **devices**: Anonymous user tracking
- **locations**: Venue information
- **votes**: Upvote/downvote data
- **reviews**: User reviews and ratings
- **bookmarks**: Saved locations

## 🔧 Development

### Adding New Features

1. **Update types** in `types/index.ts`
2. **Create API routes** in `app/api/`
3. **Build components** in `components/`
4. **Update database schema** in `prisma/schema.prisma`
5. **Run migrations**: `npx prisma db push`

### Code Style

- Use TypeScript for type safety
- Follow React best practices
- Use Tailwind CSS for styling
- Implement proper error handling
- Add loading states for better UX

## 📈 Analytics & Monitoring

Consider adding:
- **Google Analytics** for usage tracking
- **Sentry** for error monitoring
- **Vercel Analytics** for performance insights

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support or questions:
- Create an issue on GitHub
- Check the documentation
- Review the code examples

---

**FlowList** - Discover the nightlife, stay anonymous, share the experience.
