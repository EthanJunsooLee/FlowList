'use client'

import { MapPin, ThumbsUp, ThumbsDown, Star, Clock, Bookmark } from 'lucide-react'
import { Location } from '@/types'

interface LocationCardProps {
  location: Location
  onVote: (locationId: string, voteType: 'up' | 'down') => void
  onBookmark: (locationId: string) => void
  onClick: () => void
}

export default function LocationCard({ location, onVote, onBookmark, onClick }: LocationCardProps) {
  const getCategoryIcon = (category: string) => {
    const icons: { [key: string]: string } = {
      'BAR': '🍺',
      'CLUB': '🎵',
      'LOUNGE': '🥃',
      'BREWERY': '🍺',
      'SPORTS_BAR': '🏈',
      'ROOFTOP_BAR': '🏙️',
      'SPEAKEASY': '🥂',
      'NIGHTCLUB': '🎭',
      'WINE_BAR': '🍷',
      'DIVE_BAR': '🍻',
      'COCKTAIL_BAR': '🍸',
      'KARAOKE_BAR': '🎤',
      'BEER_HALL': '🍺',
      'WINERY': '🍇',
      'OTHER': '🏪'
    }
    return icons[category] || '🏪'
  }

  const getCategoryName = (category: string) => {
    return category.replace(/_/g, ' ').toLowerCase().replace(/\b\w/g, l => l.toUpperCase())
  }

  return (
    <div 
      className="card hover:border-purple-500/30 cursor-pointer transition-all duration-300"
      onClick={onClick}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-white font-semibold text-lg">{location.name}</h3>
            {location.isVerified && (
              <div className="flex items-center gap-1 bg-green-600/30 px-2 py-1 rounded-full">
                <span className="text-green-400 text-xs font-medium">✓ Verified</span>
              </div>
            )}
          </div>
          <div className="flex items-center gap-2 text-gray-400 text-sm mb-2">
            <MapPin className="w-4 h-4" />
            <span>{location.city}, {location.state}</span>
            <span className="text-gray-600">•</span>
            <span>{getCategoryIcon(location.category)} {getCategoryName(location.category)}</span>
          </div>
          {location.description && (
            <p className="text-gray-300 text-sm mb-3 italic">"{location.description}"</p>
          )}
        </div>
        <div className="text-right">
          <div className="flex items-center gap-1 mb-1">
            <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
            <span className="text-white font-medium">{location.averageRating.toFixed(1)}</span>
          </div>
          <span className="text-gray-400 text-xs">{location.totalReviews} reviews</span>
        </div>
      </div>
      
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={(e) => {
              e.stopPropagation()
              onVote(location.id, 'up')
            }}
            className={`vote-button ${
              location.userVote === 'up' 
                ? 'vote-button-up' 
                : 'vote-button-neutral'
            }`}
          >
            <ThumbsUp className="w-4 h-4" />
            <span>{location.upvotes}</span>
          </button>
          
          <button
            onClick={(e) => {
              e.stopPropagation()
              onVote(location.id, 'down')
            }}
            className={`vote-button ${
              location.userVote === 'down' 
                ? 'vote-button-down' 
                : 'vote-button-neutral'
            }`}
          >
            <ThumbsDown className="w-4 h-4" />
            <span>{location.downvotes}</span>
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation()
              onBookmark(location.id)
            }}
            className={`p-2 rounded-xl transition-all ${
              location.isBookmarked
                ? 'bg-yellow-600/30 border border-yellow-500/50 text-yellow-400'
                : 'bg-gray-800/50 border border-gray-600/50 text-gray-300 hover:bg-yellow-600/20 hover:border-yellow-500/30'
            }`}
          >
            <Bookmark className="w-4 h-4" />
          </button>
        </div>
        
        {location.hours && (
          <div className="flex items-center gap-2 text-gray-400 text-xs">
            <Clock className="w-3 h-3" />
            <span>{location.hours}</span>
          </div>
        )}
      </div>
    </div>
  )
}
