'use client'

import { useState, useEffect } from 'react'
import { Search, MapPin, ThumbsUp, ThumbsDown, Star, Trophy, Plus, Filter, Clock, TrendingUp, Bookmark, ChevronRight, X, Send, Award } from 'lucide-react'
import { useDevice } from '@/context/DeviceContext'
import LocationCard from './LocationCard'
import LocationDetail from './LocationDetail'
import AddLocationModal from './AddLocationModal'
import { Location, Review } from '@/types'

export default function FlowListApp() {
  const { device, addPoints } = useDevice()
  const [activeTab, setActiveTab] = useState('discover')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [locations, setLocations] = useState<Location[]>([])
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null)
  const [showAddLocation, setShowAddLocation] = useState(false)
  const [loading, setLoading] = useState(true)

  const categories = [
    { id: 'all', name: 'All', icon: '🌟' },
    { id: 'BAR', name: 'Bars', icon: '🍺' },
    { id: 'CLUB', name: 'Clubs', icon: '🎵' },
    { id: 'LOUNGE', name: 'Lounges', icon: '🥃' },
    { id: 'BREWERY', name: 'Breweries', icon: '🍺' },
    { id: 'SPORTS_BAR', name: 'Sports Bars', icon: '🏈' },
    { id: 'ROOFTOP_BAR', name: 'Rooftop', icon: '🏙️' },
    { id: 'SPEAKEASY', name: 'Speakeasies', icon: '🥂' },
  ]

  useEffect(() => {
    fetchLocations()
  }, [])

  const fetchLocations = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/locations')
      if (response.ok) {
        const data = await response.json()
        setLocations(data)
      }
    } catch (error) {
      console.error('Error fetching locations:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleVote = async (locationId: string, voteType: 'up' | 'down') => {
    try {
      const response = await fetch('/api/votes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          locationId,
          voteType,
          deviceId: device?.deviceId,
        }),
      })

      if (response.ok) {
        addPoints(2) // Award points for voting
        fetchLocations() // Refresh locations to update vote counts
      }
    } catch (error) {
      console.error('Error voting:', error)
    }
  }

  const handleBookmark = async (locationId: string) => {
    try {
      const response = await fetch('/api/bookmarks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          locationId,
          deviceId: device?.deviceId,
        }),
      })

      if (response.ok) {
        fetchLocations() // Refresh to update bookmark status
      }
    } catch (error) {
      console.error('Error bookmarking:', error)
    }
  }

  const handleAddReview = async (locationId: string, text: string, rating: number) => {
    try {
      const response = await fetch('/api/reviews', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          locationId,
          text,
          rating,
          deviceId: device?.deviceId,
        }),
      })

      if (response.ok) {
        addPoints(10) // Award points for reviews
        fetchLocations() // Refresh locations
        setSelectedLocation(null) // Close detail modal
      }
    } catch (error) {
      console.error('Error adding review:', error)
    }
  }

  const filteredLocations = locations.filter(location => {
    const matchesSearch = location.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         location.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         location.address.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || location.category === selectedCategory
    return matchesSearch && matchesCategory
  }).sort((a, b) => {
    if (activeTab === 'trending') {
      return b.upvotes - a.upvotes
    }
    return b.totalVotes - a.totalVotes
  })

  const trendingLocations = locations
    .filter(loc => loc.upvotes > loc.downvotes)
    .sort((a, b) => b.upvotes - a.upvotes)
    .slice(0, 5)

  const renderTrendingTab = () => (
    <div className="space-y-6">
      <div className="card">
        <h2 className="text-white text-xl font-bold mb-2 flex items-center gap-2">
          <TrendingUp className="w-6 h-6 text-purple-400" />
          What's Hot Right Now
        </h2>
        <p className="text-gray-300 text-sm">The most popular spots based on recent activity</p>
      </div>
      
      <div className="space-y-4">
        {trendingLocations.map((location, index) => (
          <div key={location.id} className="card relative">
            <div className="absolute top-4 left-4 w-8 h-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
              {index + 1}
            </div>
            <div className="pl-12">
              <h3 className="text-white font-semibold text-lg mb-1">{location.name}</h3>
              <div className="flex items-center gap-2 text-gray-400 text-sm mb-2">
                <MapPin className="w-4 h-4" />
                <span>{location.city}</span>
                <span>•</span>
                <span>{location.upvotes} upvotes</span>
              </div>
              <p className="text-gray-300 text-sm italic">"{location.description}"</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  const renderRanksTab = () => (
    <div className="space-y-6">
      {/* User Progress */}
      <div className="card">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-2xl">
            🎯
          </div>
          <div className="flex-1">
            <h3 className="text-white text-xl font-bold">{device?.level}</h3>
            <p className="text-gray-400 text-sm">Anonymous Contributor</p>
            <div className="flex items-center gap-2 mt-2">
              <div className="flex-1 bg-gray-700 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-full h-2 transition-all duration-500"
                  style={{ width: `${Math.min((device?.points || 0) / 100 * 100, 100)}%` }}
                ></div>
              </div>
              <span className="text-gray-400 text-xs">{device?.points || 0} pts</span>
            </div>
          </div>
        </div>
        <div className="text-center">
          <p className="text-gray-300 text-sm">
            <span className="text-purple-400 font-medium">{Math.max(100 - (device?.points || 0), 0)} points</span> to reach next level
          </p>
        </div>
      </div>

      {/* Achievements */}
      <div className="card">
        <h3 className="text-white font-semibold text-lg mb-4">Your Stats</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-gray-800/50 rounded-xl">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-600/20 rounded-full flex items-center justify-center">
                <ThumbsUp className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <div className="text-white font-medium text-sm">Total Votes</div>
                <div className="text-gray-400 text-xs">Votes cast on locations</div>
              </div>
            </div>
            <div className="text-green-400 text-sm font-medium">{device?.totalVotes || 0}</div>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-800/50 rounded-xl">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-600/20 rounded-full flex items-center justify-center">
                <Award className="w-5 h-5 text-purple-400" />
              </div>
              <div>
                <div className="text-white font-medium text-sm">Reviews Written</div>
                <div className="text-gray-400 text-xs">Helpful reviews shared</div>
              </div>
            </div>
            <div className="text-purple-400 text-sm font-medium">{device?.totalReviews || 0}</div>
          </div>
        </div>
      </div>
    </div>
  )

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-white font-bold text-2xl">F</span>
          </div>
          <div className="text-white text-xl font-semibold">Loading locations...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <div className="bg-black/40 backdrop-blur border-b border-gray-700/50 sticky top-0 z-50">
        <div className="max-w-md mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">F</span>
              </div>
              <h1 className="text-white text-xl font-bold">FlowList</h1>
            </div>
            <div className="flex items-center gap-2 bg-gray-800/60 px-3 py-2 rounded-xl border border-gray-700/50">
              <span className="text-lg">🎯</span>
              <div className="text-right">
                <div className="text-white text-sm font-medium">{device?.level}</div>
                <div className="text-gray-400 text-xs">{device?.points} pts</div>
              </div>
            </div>
          </div>

          {/* Search */}
          <div className="relative mb-4">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search locations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-field pl-12"
            />
          </div>

          {/* Category Filter */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl whitespace-nowrap transition-all ${
                  selectedCategory === category.id
                    ? 'bg-purple-600/30 border border-purple-500/50 text-purple-300'
                    : 'bg-gray-800/50 border border-gray-700/50 text-gray-300 hover:bg-gray-700/50'
                }`}
              >
                <span>{category.icon}</span>
                <span className="text-sm font-medium">{category.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-md mx-auto px-4 py-6">
        {activeTab === 'discover' && (
          <>
            {/* Stats Bar */}
            <div className="card mb-6">
              <div className="flex items-center justify-around">
                <div className="text-center">
                  <div className="text-white text-xl font-bold">{locations.length}</div>
                  <div className="text-gray-400 text-xs">Locations</div>
                </div>
                <div className="text-center">
                  <div className="text-white text-xl font-bold">
                    {locations.reduce((sum, loc) => sum + loc.totalReviews, 0)}
                  </div>
                  <div className="text-gray-400 text-xs">Reviews</div>
                </div>
                <div className="text-center">
                  <div className="text-white text-xl font-bold">
                    {locations.reduce((sum, loc) => sum + loc.totalVotes, 0)}
                  </div>
                  <div className="text-gray-400 text-xs">Votes</div>
                </div>
              </div>
            </div>

            {/* Locations */}
            <div className="space-y-4">
              {filteredLocations.map(location => (
                <LocationCard
                  key={location.id}
                  location={location}
                  onVote={handleVote}
                  onBookmark={handleBookmark}
                  onClick={() => setSelectedLocation(location)}
                />
              ))}
            </div>

            {filteredLocations.length === 0 && (
              <div className="text-center py-12">
                <div className="text-gray-400 mb-2">No locations found</div>
                <div className="text-gray-500 text-sm">Try adjusting your search or filters</div>
              </div>
            )}
          </>
        )}

        {activeTab === 'trending' && renderTrendingTab()}
        {activeTab === 'ranks' && renderRanksTab()}
      </div>

      {/* Location Detail Modal */}
      {selectedLocation && (
        <LocationDetail
          location={selectedLocation}
          onClose={() => setSelectedLocation(null)}
          onVote={handleVote}
          onBookmark={handleBookmark}
          onAddReview={handleAddReview}
        />
      )}

      {/* Add Location Modal */}
      {showAddLocation && (
        <AddLocationModal
          onClose={() => setShowAddLocation(false)}
          onLocationAdded={() => {
            setShowAddLocation(false)
            fetchLocations()
          }}
        />
      )}

      {/* Add Location FAB */}
      <button 
        onClick={() => setShowAddLocation(true)}
        className="fixed bottom-24 right-6 w-14 h-14 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform z-40"
      >
        <Plus className="w-6 h-6 text-white" />
      </button>

      {/* Bottom Tab Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-black/60 backdrop-blur border-t border-gray-700/50 z-30">
        <div className="max-w-md mx-auto px-4 py-3">
          <div className="flex items-center justify-around">
            <button
              onClick={() => setActiveTab('discover')}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all ${
                activeTab === 'discover' ? 'text-purple-400' : 'text-gray-400'
              }`}
            >
              <MapPin className="w-5 h-5" />
              <span className="text-xs font-medium">Discover</span>
            </button>
            <button
              onClick={() => setActiveTab('trending')}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all ${
                activeTab === 'trending' ? 'text-purple-400' : 'text-gray-400'
              }`}
            >
              <TrendingUp className="w-5 h-5" />
              <span className="text-xs font-medium">Trending</span>
            </button>
            <button
              onClick={() => setActiveTab('ranks')}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all ${
                activeTab === 'ranks' ? 'text-purple-400' : 'text-gray-400'
              }`}
            >
              <Trophy className="w-5 h-5" />
              <span className="text-xs font-medium">Ranks</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
