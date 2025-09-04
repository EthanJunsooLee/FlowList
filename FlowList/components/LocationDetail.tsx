'use client'

import { useState } from 'react'
import { MapPin, ThumbsUp, ThumbsDown, Star, Clock, Bookmark, X, Send, Phone, Globe } from 'lucide-react'
import { Location } from '@/types'

interface LocationDetailProps {
  location: Location
  onClose: () => void
  onVote: (locationId: string, voteType: 'up' | 'down') => void
  onBookmark: (locationId: string) => void
  onAddReview: (locationId: string, text: string, rating: number) => void
}

export default function LocationDetail({ 
  location, 
  onClose, 
  onVote, 
  onBookmark, 
  onAddReview 
}: LocationDetailProps) {
  const [newReview, setNewReview] = useState('')
  const [newRating, setNewRating] = useState(5)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmitReview = async () => {
    if (newReview.trim() && newRating > 0) {
      setIsSubmitting(true)
      try {
        await onAddReview(location.id, newReview.trim(), newRating)
        setNewReview('')
        setNewRating(5)
      } finally {
        setIsSubmitting(false)
      }
    }
  }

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
    <div className="fixed inset-0 bg-black/80 backdrop-blur z-50 flex items-end">
      <div className="w-full max-w-md mx-auto bg-gray-900 rounded-t-3xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-gray-900/95 backdrop-blur border-b border-gray-700/50 p-4">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <h2 className="text-white text-xl font-bold">{location.name}</h2>
              <div className="flex items-center gap-2 text-gray-400 text-sm">
                <MapPin className="w-4 h-4" />
                <span>{location.address}, {location.city}, {location.state}</span>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 bg-gray-800/50 rounded-full text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6">
          {/* Rating & Stats */}
          <div className="card mb-6">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
                <span className="text-white text-2xl font-bold">{location.averageRating.toFixed(1)}</span>
                <span className="text-gray-400">({location.totalReviews} reviews)</span>
              </div>
              <div className="text-right">
                <div className="text-gray-400 text-sm">{getCategoryIcon(location.category)} {getCategoryName(location.category)}</div>
                {location.hours && (
                  <div className="text-gray-400 text-sm flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {location.hours}
                  </div>
                )}
              </div>
            </div>
            {location.description && (
              <p className="text-gray-300 italic">"{location.description}"</p>
            )}
          </div>

          {/* Contact Info */}
          {(location.phone || location.website) && (
            <div className="card mb-6">
              <h3 className="text-white font-semibold mb-3">Contact Information</h3>
              <div className="space-y-2">
                {location.phone && (
                  <div className="flex items-center gap-2 text-gray-300">
                    <Phone className="w-4 h-4" />
                    <span>{location.phone}</span>
                  </div>
                )}
                {location.website && (
                  <div className="flex items-center gap-2 text-gray-300">
                    <Globe className="w-4 h-4" />
                    <a 
                      href={location.website} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-purple-400 hover:text-purple-300 underline"
                    >
                      Visit Website
                    </a>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3 mb-6">
            <button
              onClick={() => onVote(location.id, 'up')}
              className={`flex-1 vote-button ${
                location.userVote === 'up' 
                  ? 'vote-button-up' 
                  : 'vote-button-neutral'
              }`}
            >
              <ThumbsUp className="w-5 h-5" />
              <span>{location.upvotes}</span>
            </button>
            <button
              onClick={() => onVote(location.id, 'down')}
              className={`flex-1 vote-button ${
                location.userVote === 'down' 
                  ? 'vote-button-down' 
                  : 'vote-button-neutral'
              }`}
            >
              <ThumbsDown className="w-5 h-5" />
              <span>{location.downvotes}</span>
            </button>
            <button
              onClick={() => onBookmark(location.id)}
              className={`px-4 py-3 rounded-xl transition-all ${
                location.isBookmarked
                  ? 'bg-yellow-600/30 border border-yellow-500/50 text-yellow-400'
                  : 'bg-gray-800/50 border border-gray-600/50 text-gray-300'
              }`}
            >
              <Bookmark className="w-5 h-5" />
            </button>
          </div>

          {/* Recent Reviews */}
          {location.reviews && location.reviews.length > 0 && (
            <div className="mb-6">
              <h3 className="text-white font-semibold text-lg mb-4">Recent Reviews</h3>
              <div className="space-y-3">
                {location.reviews.slice(0, 5).map(review => (
                  <div key={review.id} className="bg-gray-800/30 rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < review.rating 
                              ? 'text-yellow-400 fill-yellow-400' 
                              : 'text-gray-600'
                          }`}
                        />
                      ))}
                    </div>
                    <p className="text-gray-300 text-sm mb-2">"{review.text}"</p>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400 text-xs">Anonymous • {new Date(review.createdAt).toLocaleDateString()}</span>
                      <div className="flex items-center gap-1 text-gray-400 text-xs">
                        <ThumbsUp className="w-3 h-3" />
                        <span>{review.isHelpful}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Add Review */}
          <div className="bg-gray-800/30 rounded-xl p-4">
            <h4 className="text-white font-medium mb-3">Add Your Review</h4>
            
            {/* Rating */}
            <div className="mb-3">
              <label className="text-gray-300 text-sm mb-2 block">Rating</label>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((rating) => (
                  <button
                    key={rating}
                    onClick={() => setNewRating(rating)}
                    className="transition-colors"
                  >
                    <Star
                      className={`w-6 h-6 ${
                        rating <= newRating 
                          ? 'text-yellow-400 fill-yellow-400' 
                          : 'text-gray-600 hover:text-yellow-300'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Review Text */}
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Share your experience..."
                value={newReview}
                onChange={(e) => setNewReview(e.target.value)}
                className="flex-1 input-field"
                maxLength={500}
              />
              <button
                onClick={handleSubmitReview}
                disabled={!newReview.trim() || isSubmitting}
                className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl text-white disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
            <p className="text-gray-400 text-xs mt-2">+10 points for helpful reviews</p>
          </div>
        </div>
      </div>
    </div>
  )
}
