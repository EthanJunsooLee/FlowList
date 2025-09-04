export interface Location {
  id: string
  name: string
  address: string
  city: string
  state: string
  zipCode?: string
  latitude?: number
  longitude?: number
  category: LocationCategory
  description?: string
  hours?: string
  phone?: string
  website?: string
  
  // Stats
  totalVotes: number
  upvotes: number
  downvotes: number
  averageRating: number
  totalReviews: number
  
  // Status
  isActive: boolean
  isVerified: boolean
  createdAt: string
  updatedAt: string
  
  // Relations
  reviews?: Review[]
  userVote?: 'up' | 'down' | null
  isBookmarked?: boolean
}

export interface Review {
  id: string
  locationId: string
  deviceId: string
  text: string
  rating: number
  isHelpful: number
  createdAt: string
  updatedAt: string
}

export interface Vote {
  id: string
  locationId: string
  deviceId: string
  voteType: 'up' | 'down'
  createdAt: string
}

export interface Bookmark {
  id: string
  locationId: string
  deviceId: string
  createdAt: string
}

export interface Device {
  id: string
  deviceId: string
  ageVerified: boolean
  agreementSigned: boolean
  totalVotes: number
  totalReviews: number
  points: number
  level: string
  createdAt: string
  updatedAt: string
}

export enum LocationCategory {
  BAR = 'BAR',
  CLUB = 'CLUB',
  LOUNGE = 'LOUNGE',
  BREWERY = 'BREWERY',
  WINERY = 'WINERY',
  SPORTS_BAR = 'SPORTS_BAR',
  DIVE_BAR = 'DIVE_BAR',
  COCKTAIL_BAR = 'COCKTAIL_BAR',
  KARAOKE_BAR = 'KARAOKE_BAR',
  WINE_BAR = 'WINE_BAR',
  BEER_HALL = 'BEER_HALL',
  NIGHTCLUB = 'NIGHTCLUB',
  ROOFTOP_BAR = 'ROOFTOP_BAR',
  SPEAKEASY = 'SPEAKEASY',
  OTHER = 'OTHER'
}

export interface ApiResponse<T> {
  success: boolean
  data?: T
  message?: string
  error?: string
}

export interface CreateLocationRequest {
  name: string
  address: string
  city: string
  state: string
  zipCode?: string
  category: LocationCategory
  description?: string
  hours?: string
  phone?: string
  website?: string
}

export interface CreateReviewRequest {
  locationId: string
  text: string
  rating: number
  deviceId: string
}

export interface CreateVoteRequest {
  locationId: string
  voteType: 'up' | 'down'
  deviceId: string
}

export interface CreateBookmarkRequest {
  locationId: string
  deviceId: string
}
