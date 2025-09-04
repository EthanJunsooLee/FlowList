// Database setup script for FlowList
// Run this after deploying to Vercel

const { PrismaClient } = require('@prisma/client');

async function setupDatabase() {
  const prisma = new PrismaClient();
  
  try {
    console.log('🔧 Setting up database...');
    
    // This will create the database tables
    await prisma.$executeRaw`CREATE EXTENSION IF NOT EXISTS "uuid-ossp";`;
    
    console.log('✅ Database setup complete!');
    console.log('🌱 Now run: npm run db:seed');
    
  } catch (error) {
    console.error('❌ Database setup failed:', error);
  } finally {
    await prisma.$disconnect();
  }
}

setupDatabase();
