import { PrismaClient, LocationCategory } from '@prisma/client'

const prisma = new PrismaClient()

const sampleLocations = [
  // Florida Locations
  {
    name: "The Underground",
    address: "123 University Ave",
    city: "Gainesville",
    state: "FL",
    zipCode: "32601",
    category: LocationCategory.CLUB,
    description: "Electric atmosphere, great DJ sets",
    hours: "Thu-Sat 9PM-3AM",
    phone: "(352) 555-0123",
    website: "https://theunderground.com",
    upvotes: 234,
    downvotes: 12,
    totalVotes: 246,
    averageRating: 4.2,
    totalReviews: 89,
    isVerified: true
  },
  {
    name: "Gator's Den",
    address: "567 SW 2nd Ave",
    city: "Gainesville",
    state: "FL",
    zipCode: "32601",
    category: LocationCategory.SPORTS_BAR,
    description: "Game day central, huge screens everywhere",
    hours: "Daily 11AM-2AM",
    phone: "(352) 555-0456",
    upvotes: 312,
    downvotes: 28,
    totalVotes: 340,
    averageRating: 4.3,
    totalReviews: 156,
    isVerified: true
  },
  {
    name: "Neon Nights",
    address: "890 Ocean Dr",
    city: "Miami",
    state: "FL",
    zipCode: "33139",
    category: LocationCategory.NIGHTCLUB,
    description: "South Beach energy, incredible light shows",
    hours: "Thu-Sun 10PM-5AM",
    phone: "(305) 555-0789",
    website: "https://neonnights.com",
    upvotes: 567,
    downvotes: 45,
    totalVotes: 612,
    averageRating: 4.4,
    totalReviews: 298,
    isVerified: true
  },
  {
    name: "The Rooftop",
    address: "456 Universal Blvd",
    city: "Orlando",
    state: "FL",
    zipCode: "32819",
    category: LocationCategory.ROOFTOP_BAR,
    description: "Amazing city views, craft cocktails",
    hours: "Wed-Sun 6PM-2AM",
    phone: "(407) 555-0321",
    upvotes: 445,
    downvotes: 32,
    totalVotes: 477,
    averageRating: 4.5,
    totalReviews: 203,
    isVerified: true
  },
  {
    name: "Sunshine Market",
    address: "123 Tampa Bay Blvd",
    city: "Tampa",
    state: "FL",
    zipCode: "33602",
    category: LocationCategory.BAR,
    description: "Clean, well-organized, great snack selection",
    hours: "24/7",
    phone: "(813) 555-0654",
    upvotes: 89,
    downvotes: 4,
    totalVotes: 93,
    averageRating: 4.7,
    totalReviews: 34,
    isVerified: true
  },
  // North Carolina Locations
  {
    name: "Franklin Street Deli",
    address: "789 Franklin St",
    city: "Chapel Hill",
    state: "NC",
    zipCode: "27514",
    category: LocationCategory.BAR,
    description: "Late night food done right",
    hours: "Daily 11AM-3AM",
    phone: "(919) 555-0987",
    upvotes: 234,
    downvotes: 12,
    totalVotes: 246,
    averageRating: 4.4,
    totalReviews: 87,
    isVerified: true
  },
  {
    name: "The Basement",
    address: "321 Hillsborough St",
    city: "Raleigh",
    state: "NC",
    zipCode: "27603",
    category: LocationCategory.CLUB,
    description: "Underground vibes, EDM and hip hop",
    hours: "Fri-Sat 10PM-3AM",
    phone: "(919) 555-1357",
    upvotes: 378,
    downvotes: 29,
    totalVotes: 407,
    averageRating: 4.2,
    totalReviews: 167,
    isVerified: true
  },
  // Virginia Locations
  {
    name: "Whiskey & Wine",
    address: "789 Broad St",
    city: "Richmond",
    state: "VA",
    zipCode: "23219",
    category: LocationCategory.WINE_BAR,
    description: "Upscale but not pretentious",
    hours: "Mon-Sat 4PM-2AM",
    phone: "(804) 555-2468",
    upvotes: 256,
    downvotes: 18,
    totalVotes: 274,
    averageRating: 4.1,
    totalReviews: 94,
    isVerified: true
  },
  {
    name: "Voltage",
    address: "567 Atlantic Ave",
    city: "Virginia Beach",
    state: "VA",
    zipCode: "23451",
    category: LocationCategory.CLUB,
    description: "Beachside party central",
    hours: "Thu-Sun 9PM-4AM",
    phone: "(757) 555-3691",
    upvotes: 412,
    downvotes: 38,
    totalVotes: 450,
    averageRating: 4.1,
    totalReviews: 189,
    isVerified: true
  },
  // South Carolina Locations
  {
    name: "Five Points Pub",
    address: "123 Harden St",
    city: "Columbia",
    state: "SC",
    zipCode: "29201",
    category: LocationCategory.BAR,
    description: "College crowd, cheap drinks",
    hours: "Daily 5PM-2AM",
    phone: "(803) 555-4826",
    upvotes: 189,
    downvotes: 15,
    totalVotes: 204,
    averageRating: 4.2,
    totalReviews: 78,
    isVerified: true
  },
  {
    name: "Coastal Beans",
    address: "456 King St",
    city: "Charleston",
    state: "SC",
    zipCode: "29403",
    category: LocationCategory.BAR,
    description: "Historic charm, locally roasted",
    hours: "Daily 6AM-9PM",
    phone: "(843) 555-5937",
    upvotes: 167,
    downvotes: 8,
    totalVotes: 175,
    averageRating: 4.6,
    totalReviews: 67,
    isVerified: true
  },
  // Georgia Locations
  {
    name: "The Library Bar",
    address: "789 Broad St",
    city: "Athens",
    state: "GA",
    zipCode: "30601",
    category: LocationCategory.BAR,
    description: "Bookish theme, craft beer paradise",
    hours: "Daily 4PM-2AM",
    phone: "(706) 555-6048",
    upvotes: 298,
    downvotes: 22,
    totalVotes: 320,
    averageRating: 4.3,
    totalReviews: 134,
    isVerified: true
  },
  {
    name: "Revolution",
    address: "456 River St",
    city: "Savannah",
    state: "GA",
    zipCode: "31401",
    category: LocationCategory.CLUB,
    description: "Historic district nightlife",
    hours: "Wed-Sun 10PM-3AM",
    phone: "(912) 555-7159",
    upvotes: 356,
    downvotes: 31,
    totalVotes: 387,
    averageRating: 4.2,
    totalReviews: 145,
    isVerified: true
  }
]

async function main() {
  console.log('🌱 Seeding database...')

  // Clear existing data
  await prisma.bookmark.deleteMany()
  await prisma.review.deleteMany()
  await prisma.vote.deleteMany()
  await prisma.location.deleteMany()
  await prisma.device.deleteMany()

  // Create sample locations
  for (const locationData of sampleLocations) {
    await prisma.location.create({
      data: locationData
    })
  }

  console.log(`✅ Created ${sampleLocations.length} sample locations`)
  console.log('🎉 Database seeded successfully!')
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
