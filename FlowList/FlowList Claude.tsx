import React, { useState, useEffect } from 'react';
import { Search, MapPin, ThumbsUp, ThumbsDown, Star, Trophy, Badge, Plus, Filter, Clock, TrendingUp, Users, MessageCircle, Share2, Bookmark, Award, ChevronRight, X, Send } from 'lucide-react';

const FlowList = () => {
  const [activeTab, setActiveTab] = useState('discover');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [userRank, setUserRank] = useState({ level: 'Explorer', points: 247, badge: '🎯', nextLevel: 'Scout', nextLevelPoints: 500 });
  const [showAddLocation, setShowAddLocation] = useState(false);
  const [showLocationDetail, setShowLocationDetail] = useState(null);
  const [newReview, setNewReview] = useState('');

  const categories = [
    { id: 'all', name: 'All', icon: '🌟' },
    { id: 'clubs', name: 'Clubs', icon: '🎵' },
    { id: 'bars', name: 'Bars', icon: '🍺' },
    { id: 'convenience', name: 'Convenience', icon: '🏪' },
    { id: 'restaurants', name: 'Food', icon: '🍽️' },
    { id: 'coffee', name: 'Coffee', icon: '☕' },
    { id: 'retail', name: 'Shopping', icon: '🛍️' }
  ];

  const locations = [
    // Florida Locations
    {
      id: 1,
      name: "The Underground",
      category: 'clubs',
      area: 'Gainesville, FL',
      address: '123 University Ave',
      upvotes: 234,
      downvotes: 12,
      rating: 4.2,
      reviews: 89,
      trending: true,
      recentActivity: '2m ago',
      vibe: 'Electric atmosphere, great DJ sets',
      hours: 'Thu-Sat 9PM-3AM',
      recentReviews: [
        { id: 1, text: "Insane vibes last night! DJ was on fire 🔥", time: '3h ago', upvotes: 12 },
        { id: 2, text: "Long lines but worth it. Sound system is incredible", time: '1d ago', upvotes: 8 },
        { id: 3, text: "Security was chill, crowd was young and energetic", time: '2d ago', upvotes: 15 }
      ]
    },
    {
      id: 2,
      name: "Corner Store Express",
      category: 'convenience',
      area: 'Chapel Hill, NC',
      address: '456 Franklin St',
      upvotes: 156,
      downvotes: 8,
      rating: 4.5,
      reviews: 43,
      trending: false,
      recentActivity: '12m ago',
      vibe: 'Always stocked, friendly staff',
      hours: '24/7',
      recentReviews: [
        { id: 4, text: "Has everything you need for late night munchies", time: '1h ago', upvotes: 5 },
        { id: 5, text: "Staff remembers your name after a few visits", time: '6h ago', upvotes: 7 }
      ]
    },
    {
      id: 3,
      name: "Midnight Lounge",
      category: 'bars',
      area: 'Tallahassee, FL',
      address: '789 College Ave',
      upvotes: 189,
      downvotes: 23,
      rating: 3.9,
      reviews: 67,
      trending: true,
      recentActivity: '5m ago',
      vibe: 'Chill vibes, good cocktails',
      hours: 'Mon-Sat 5PM-2AM',
      recentReviews: [
        { id: 6, text: "Bartender makes the best old fashioned in town", time: '45m ago', upvotes: 9 },
        { id: 7, text: "Dark lighting, perfect for dates or casual hangs", time: '2h ago', upvotes: 6 }
      ]
    },
    {
      id: 4,
      name: "Campus Grind",
      category: 'coffee',
      area: 'Durham, NC',
      address: '321 Main St',
      upvotes: 298,
      downvotes: 15,
      rating: 4.6,
      reviews: 124,
      trending: false,
      recentActivity: '8m ago',
      vibe: 'Perfect study spot, amazing lattes',
      hours: 'Daily 6AM-11PM',
      recentReviews: [
        { id: 8, text: "WiFi is fast, plenty of outlets. Gets busy around finals", time: '20m ago', upvotes: 11 },
        { id: 9, text: "Iced vanilla latte is perfection ☕", time: '1h ago', upvotes: 14 }
      ]
    },
    // More Florida locations
    {
      id: 5,
      name: "Gator's Den",
      category: 'bars',
      area: 'Gainesville, FL',
      address: '567 SW 2nd Ave',
      upvotes: 312,
      downvotes: 28,
      rating: 4.3,
      reviews: 156,
      trending: true,
      recentActivity: '1m ago',
      vibe: 'Game day central, huge screens everywhere',
      hours: 'Daily 11AM-2AM',
      recentReviews: [
        { id: 10, text: "Best place to watch the game! So hyped during football season", time: '10m ago', upvotes: 18 }
      ]
    },
    {
      id: 6,
      name: "Neon Nights",
      category: 'clubs',
      area: 'Miami, FL',
      address: '890 Ocean Dr',
      upvotes: 567,
      downvotes: 45,
      rating: 4.4,
      reviews: 298,
      trending: true,
      recentActivity: '30s ago',
      vibe: 'South Beach energy, incredible light shows',
      hours: 'Thu-Sun 10PM-5AM',
      recentReviews: [
        { id: 11, text: "VIP was worth every penny. Best club in Miami hands down", time: '15m ago', upvotes: 23 }
      ]
    },
    {
      id: 7,
      name: "Sunshine Market",
      category: 'convenience',
      area: 'Tampa, FL',
      address: '123 Tampa Bay Blvd',
      upvotes: 89,
      downvotes: 4,
      rating: 4.7,
      reviews: 34,
      trending: false,
      recentActivity: '25m ago',
      vibe: 'Clean, well-organized, great snack selection',
      hours: '24/7',
      recentReviews: [
        { id: 12, text: "Actually has healthy options unlike most convenience stores", time: '1h ago', upvotes: 8 }
      ]
    },
    {
      id: 8,
      name: "The Rooftop",
      category: 'bars',
      area: 'Orlando, FL',
      address: '456 Universal Blvd',
      upvotes: 445,
      downvotes: 32,
      rating: 4.5,
      reviews: 203,
      trending: true,
      recentActivity: '7m ago',
      vibe: 'Amazing city views, craft cocktails',
      hours: 'Wed-Sun 6PM-2AM',
      recentReviews: [
        { id: 13, text: "Sunset views are unreal. Expensive but worth it for special occasions", time: '35m ago', upvotes: 16 }
      ]
    },
    // North Carolina locations
    {
      id: 9,
      name: "Franklin Street Deli",
      category: 'restaurants',
      area: 'Chapel Hill, NC',
      address: '789 Franklin St',
      upvotes: 234,
      downvotes: 12,
      rating: 4.4,
      reviews: 87,
      trending: false,
      recentActivity: '18m ago',
      vibe: 'Late night food done right',
      hours: 'Daily 11AM-3AM',
      recentReviews: [
        { id: 14, text: "Chicken tender sub after a night out hits different", time: '2h ago', upvotes: 19 }
      ]
    },
    {
      id: 10,
      name: "The Basement",
      category: 'clubs',
      area: 'Raleigh, NC',
      address: '321 Hillsborough St',
      upvotes: 378,
      downvotes: 29,
      rating: 4.2,
      reviews: 167,
      trending: true,
      recentActivity: '4m ago',
      vibe: 'Underground vibes, EDM and hip hop',
      hours: 'Fri-Sat 10PM-3AM',
      recentReviews: [
        { id: 15, text: "Sound system goes HARD. Bring earplugs lol", time: '1h ago', upvotes: 12 }
      ]
    },
    // Virginia locations
    {
      id: 11,
      name: "Corner Convenience",
      category: 'convenience',
      area: 'Charlottesville, VA',
      address: '456 University Ave',
      upvotes: 123,
      downvotes: 7,
      rating: 4.3,
      reviews: 45,
      trending: false,
      recentActivity: '22m ago',
      vibe: 'Student favorite, cheap prices',
      hours: '24/7',
      recentReviews: [
        { id: 16, text: "Cheapest energy drinks near campus", time: '3h ago', upvotes: 6 }
      ]
    },
    {
      id: 12,
      name: "Whiskey & Wine",
      category: 'bars',
      area: 'Richmond, VA',
      address: '789 Broad St',
      upvotes: 256,
      downvotes: 18,
      rating: 4.1,
      reviews: 94,
      trending: false,
      recentActivity: '11m ago',
      vibe: 'Upscale but not pretentious',
      hours: 'Mon-Sat 4PM-2AM',
      recentReviews: [
        { id: 17, text: "Knowledgeable bartenders, great whiskey selection", time: '4h ago', upvotes: 10 }
      ]
    },
    // South Carolina locations
    {
      id: 13,
      name: "Five Points Pub",
      category: 'bars',
      area: 'Columbia, SC',
      address: '123 Harden St',
      upvotes: 189,
      downvotes: 15,
      rating: 4.2,
      reviews: 78,
      trending: false,
      recentActivity: '16m ago',
      vibe: 'College crowd, cheap drinks',
      hours: 'Daily 5PM-2AM',
      recentReviews: [
        { id: 18, text: "$2 beer nights are legendary", time: '2h ago', upvotes: 13 }
      ]
    },
    {
      id: 14,
      name: "Coastal Beans",
      category: 'coffee',
      area: 'Charleston, SC',
      address: '456 King St',
      upvotes: 167,
      downvotes: 8,
      rating: 4.6,
      reviews: 67,
      trending: false,
      recentActivity: '29m ago',
      vibe: 'Historic charm, locally roasted',
      hours: 'Daily 6AM-9PM',
      recentReviews: [
        { id: 19, text: "Best cold brew in Charleston, hands down", time: '1h ago', upvotes: 9 }
      ]
    },
    // Georgia locations
    {
      id: 15,
      name: "The Library Bar",
      category: 'bars',
      area: 'Athens, GA',
      address: '789 Broad St',
      upvotes: 298,
      downvotes: 22,
      rating: 4.3,
      reviews: 134,
      trending: true,
      recentActivity: '6m ago',
      vibe: 'Bookish theme, craft beer paradise',
      hours: 'Daily 4PM-2AM',
      recentReviews: [
        { id: 20, text: "So many beer options, love the literary theme", time: '45m ago', upvotes: 14 }
      ]
    },
    {
      id: 16,
      name: "Midnight Oil",
      category: 'coffee',
      area: 'Atlanta, GA',
      address: '321 Peachtree St',
      upvotes: 334,
      downvotes: 19,
      rating: 4.5,
      reviews: 156,
      trending: false,
      recentActivity: '31m ago',
      vibe: '24/7 study haven, strong coffee',
      hours: '24/7',
      recentReviews: [
        { id: 21, text: "Saved my GPA multiple times. Open all night during finals", time: '2h ago', upvotes: 21 }
      ]
    },
    // More diverse locations
    {
      id: 17,
      name: "Voltage",
      category: 'clubs',
      area: 'Virginia Beach, VA',
      address: '567 Atlantic Ave',
      upvotes: 412,
      downvotes: 38,
      rating: 4.1,
      reviews: 189,
      trending: true,
      recentActivity: '3m ago',
      vibe: 'Beachside party central',
      hours: 'Thu-Sun 9PM-4AM',
      recentReviews: [
        { id: 22, text: "Spring break vibes all summer long", time: '20m ago', upvotes: 17 }
      ]
    },
    {
      id: 18,
      name: "Campus Corner Store",
      category: 'convenience',
      area: 'Blacksburg, VA',
      address: '890 University City Blvd',
      upvotes: 98,
      downvotes: 5,
      rating: 4.4,
      reviews: 38,
      trending: false,
      recentActivity: '44m ago',
      vibe: 'Hokie essentials, friendly staff',
      hours: 'Daily 7AM-12AM',
      recentReviews: [
        { id: 23, text: "They stock everything a college student needs", time: '1h ago', upvotes: 7 }
      ]
    },
    {
      id: 19,
      name: "Palmetto Eats",
      category: 'restaurants',
      area: 'Greenville, SC',
      address: '234 Main St',
      upvotes: 201,
      downvotes: 14,
      rating: 4.3,
      reviews: 89,
      trending: false,
      recentActivity: '27m ago',
      vibe: 'Southern comfort food done right',
      hours: 'Daily 11AM-10PM',
      recentReviews: [
        { id: 24, text: "Mac and cheese is heavenly, huge portions", time: '3h ago', upvotes: 11 }
      ]
    },
    {
      id: 20,
      name: "Revolution",
      category: 'clubs',
      area: 'Savannah, GA',
      address: '456 River St',
      upvotes: 356,
      downvotes: 31,
      rating: 4.2,
      reviews: 145,
      trending: true,
      recentActivity: '9m ago',
      vibe: 'Historic district nightlife',
      hours: 'Wed-Sun 10PM-3AM',
      recentReviews: [
        { id: 25, text: "Love the historic building, great atmosphere", time: '1h ago', upvotes: 13 }
      ]
    }
  ];

  const [votes, setVotes] = useState({});
  const [bookmarks, setBookmarks] = useState([]);
  
  const handleVote = (locationId, voteType) => {
    setVotes(prev => {
      const currentVote = prev[locationId];
      if (currentVote === voteType) {
        // Remove vote if clicking the same button
        const newVotes = { ...prev };
        delete newVotes[locationId];
        return newVotes;
      }
      return {
        ...prev,
        [locationId]: voteType
      };
    });
    
    // Simulate points gain
    if (votes[locationId] !== voteType) {
      setUserRank(prev => ({
        ...prev,
        points: prev.points + 2
      }));
    }
  };

  const handleBookmark = (locationId) => {
    setBookmarks(prev => 
      prev.includes(locationId) 
        ? prev.filter(id => id !== locationId)
        : [...prev, locationId]
    );
  };

  const handleSubmitReview = () => {
    if (newReview.trim()) {
      // Add review logic here
      setUserRank(prev => ({
        ...prev,
        points: prev.points + 10
      }));
      setNewReview('');
      setShowLocationDetail(null);
    }
  };

  const filteredLocations = locations.filter(location => {
    const matchesSearch = location.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         location.area.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         location.vibe.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || location.category === selectedCategory;
    return matchesSearch && matchesCategory;
  }).sort((a, b) => {
    if (activeTab === 'trending') {
      return b.upvotes - a.upvotes;
    }
    return b.trending - a.trending || b.upvotes - a.upvotes;
  });

  const trendingLocations = locations.filter(loc => loc.trending).slice(0, 5);

  const renderLocationCard = (location) => (
    <div 
      key={location.id} 
      className="bg-gray-900/60 backdrop-blur border border-gray-700/50 rounded-2xl p-5 mb-4 hover:bg-gray-800/60 transition-all duration-300 hover:border-purple-500/30 cursor-pointer"
      onClick={() => setShowLocationDetail(location)}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-white font-semibold text-lg">{location.name}</h3>
            {location.trending && (
              <div className="flex items-center gap-1 bg-gradient-to-r from-purple-600 to-pink-600 px-2 py-1 rounded-full">
                <TrendingUp className="w-3 h-3 text-white" />
                <span className="text-white text-xs font-medium">Hot</span>
              </div>
            )}
          </div>
          <div className="flex items-center gap-2 text-gray-400 text-sm mb-2">
            <MapPin className="w-4 h-4" />
            <span>{location.area}</span>
            <span className="text-gray-600">•</span>
            <span>{categories.find(c => c.id === location.category)?.icon} {categories.find(c => c.id === location.category)?.name}</span>
          </div>
          <p className="text-gray-300 text-sm mb-3 italic">"{location.vibe}"</p>
        </div>
        <div className="text-right">
          <div className="flex items-center gap-1 mb-1">
            <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
            <span className="text-white font-medium">{location.rating}</span>
          </div>
          <span className="text-gray-400 text-xs">{location.reviews} reviews</span>
        </div>
      </div>
      
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleVote(location.id, 'up');
            }}
            className={`flex items-center gap-2 px-3 py-2 rounded-xl transition-all ${
              votes[location.id] === 'up' 
                ? 'bg-green-600/30 border border-green-500/50 text-green-400' 
                : 'bg-gray-800/50 border border-gray-600/50 text-gray-300 hover:bg-green-600/20 hover:border-green-500/30'
            }`}
          >
            <ThumbsUp className="w-4 h-4" />
            <span className="font-medium">{location.upvotes + (votes[location.id] === 'up' ? 1 : 0)}</span>
          </button>
          
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleVote(location.id, 'down');
            }}
            className={`flex items-center gap-2 px-3 py-2 rounded-xl transition-all ${
              votes[location.id] === 'down' 
                ? 'bg-red-600/30 border border-red-500/50 text-red-400' 
                : 'bg-gray-800/50 border border-gray-600/50 text-gray-300 hover:bg-red-600/20 hover:border-red-500/30'
            }`}
          >
            <ThumbsDown className="w-4 h-4" />
            <span className="font-medium">{location.downvotes + (votes[location.id] === 'down' ? 1 : 0)}</span>
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              handleBookmark(location.id);
            }}
            className={`p-2 rounded-xl transition-all ${
              bookmarks.includes(location.id)
                ? 'bg-yellow-600/30 border border-yellow-500/50 text-yellow-400'
                : 'bg-gray-800/50 border border-gray-600/50 text-gray-300 hover:bg-yellow-600/20 hover:border-yellow-500/30'
            }`}
          >
            <Bookmark className="w-4 h-4" />
          </button>
        </div>
        
        <div className="flex items-center gap-2 text-gray-400 text-xs">
          <Clock className="w-3 h-3" />
          <span>{location.recentActivity}</span>
        </div>
      </div>
    </div>
  );

  const renderTrendingTab = () => (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 border border-purple-500/30 rounded-2xl p-6">
        <h2 className="text-white text-xl font-bold mb-2">🔥 What's Hot Right Now</h2>
        <p className="text-gray-300 text-sm">The most popular spots based on recent activity</p>
      </div>
      
      <div className="space-y-4">
        {trendingLocations.map((location, index) => (
          <div key={location.id} className="bg-gray-900/60 backdrop-blur border border-gray-700/50 rounded-2xl p-5 relative">
            <div className="absolute top-4 left-4 w-8 h-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
              {index + 1}
            </div>
            <div className="pl-12">
              <h3 className="text-white font-semibold text-lg mb-1">{location.name}</h3>
              <div className="flex items-center gap-2 text-gray-400 text-sm mb-2">
                <MapPin className="w-4 h-4" />
                <span>{location.area}</span>
                <span>•</span>
                <span>{location.upvotes} upvotes</span>
              </div>
              <p className="text-gray-300 text-sm italic">"{location.vibe}"</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderRanksTab = () => (
    <div className="space-y-6">
      {/* User Progress */}
      <div className="bg-gray-900/60 backdrop-blur border border-gray-700/50 rounded-2xl p-6">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-2xl">
            {userRank.badge}
          </div>
          <div className="flex-1">
            <h3 className="text-white text-xl font-bold">{userRank.level}</h3>
            <p className="text-gray-400 text-sm">Level 3 Contributor</p>
            <div className="flex items-center gap-2 mt-2">
              <div className="flex-1 bg-gray-700 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-full h-2 transition-all duration-500"
                  style={{ width: `${(userRank.points / userRank.nextLevelPoints) * 100}%` }}
                ></div>
              </div>
              <span className="text-gray-400 text-xs">{userRank.points}/{userRank.nextLevelPoints}</span>
            </div>
          </div>
        </div>
        <div className="text-center">
          <p className="text-gray-300 text-sm">
            <span className="text-purple-400 font-medium">{userRank.nextLevelPoints - userRank.points} points</span> to reach {userRank.nextLevel}
          </p>
        </div>
      </div>

      {/* Achievements */}
      <div className="bg-gray-900/60 backdrop-blur border border-gray-700/50 rounded-2xl p-6">
        <h3 className="text-white font-semibold text-lg mb-4">Recent Achievements</h3>
        <div className="space-y-3">
          <div className="flex items-center gap-3 p-3 bg-gray-800/50 rounded-xl">
            <div className="w-10 h-10 bg-green-600/20 rounded-full flex items-center justify-center">
              <Award className="w-5 h-5 text-green-400" />
            </div>
            <div className="flex-1">
              <div className="text-white font-medium text-sm">First Review</div>
              <div className="text-gray-400 text-xs">Left your first location review</div>
            </div>
            <div className="text-green-400 text-sm font-medium">+25 pts</div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-gray-800/50 rounded-xl">
            <div className="w-10 h-10 bg-purple-600/20 rounded-full flex items-center justify-center">
              <ThumbsUp className="w-5 h-5 text-purple-400" />
            </div>
            <div className="flex-1">
              <div className="text-white font-medium text-sm">Helpful Voter</div>
              <div className="text-gray-400 text-xs">Cast 50 votes on locations</div>
            </div>
            <div className="text-purple-400 text-sm font-medium">+15 pts</div>
          </div>
        </div>
      </div>

      {/* Leaderboard */}
      <div className="bg-gray-900/60 backdrop-blur border border-gray-700/50 rounded-2xl p-6">
        <h3 className="text-white font-semibold text-lg mb-4">Top Contributors This Week</h3>
        <div className="space-y-3">
          {['🏆 Anonymous Scout', '🥈 Anonymous Explorer', '🥉 Anonymous Navigator', '4. You (Anonymous Explorer)', '5. Anonymous Wanderer'].map((user, index) => (
            <div key={index} className={`flex items-center justify-between p-3 rounded-xl ${index === 3 ? 'bg-purple-600/20 border border-purple-500/30' : 'bg-gray-800/50'}`}>
              <span className="text-white text-sm">{user}</span>
              <span className="text-gray-400 text-sm">{450 - index * 50} pts</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900 pb-20">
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
              <span className="text-lg">{userRank.badge}</span>
              <div className="text-right">
                <div className="text-white text-sm font-medium">{userRank.level}</div>
                <div className="text-gray-400 text-xs">{userRank.points} pts</div>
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
              className="w-full bg-gray-800/60 border border-gray-700/50 rounded-xl pl-12 pr-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500/50 focus:bg-gray-800/80 transition-all"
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
            <div className="bg-gray-900/60 backdrop-blur border border-gray-700/50 rounded-2xl p-4 mb-6">
              <div className="flex items-center justify-around">
                <div className="text-center">
                  <div className="text-white text-xl font-bold">1.6K</div>
                  <div className="text-gray-400 text-xs">Bars & Clubs</div>
                </div>
                <div className="text-center">
                  <div className="text-white text-xl font-bold">8.4K</div>
                  <div className="text-gray-400 text-xs">Reviews</div>
                </div>
                <div className="text-center">
                  <div className="text-white text-xl font-bold">945</div>
                  <div className="text-gray-400 text-xs">Contributors</div>
                </div>
              </div>
            </div>

            {/* Locations */}
            <div className="space-y-4">
              {filteredLocations.map(renderLocationCard)}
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
      {showLocationDetail && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur z-50 flex items-end">
          <div className="w-full max-w-md mx-auto bg-gray-900 rounded-t-3xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-gray-900/95 backdrop-blur border-b border-gray-700/50 p-4">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h2 className="text-white text-xl font-bold">{showLocationDetail.name}</h2>
                  <div className="flex items-center gap-2 text-gray-400 text-sm">
                    <MapPin className="w-4 h-4" />
                    <span>{showLocationDetail.address}, {showLocationDetail.area}</span>
                  </div>
                </div>
                <button
                  onClick={() => setShowLocationDetail(null)}
                  className="p-2 bg-gray-800/50 rounded-full text-gray-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-6">
              {/* Rating & Stats */}
              <div className="bg-gray-800/50 rounded-xl p-4 mb-6">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
                    <span className="text-white text-2xl font-bold">{showLocationDetail.rating}</span>
                    <span className="text-gray-400">({showLocationDetail.reviews} reviews)</span>
                  </div>
                  <div className="text-right">
                    <div className="text-gray-400 text-sm">{showLocationDetail.hours}</div>
                  </div>
                </div>
                <p className="text-gray-300 italic">"{showLocationDetail.vibe}"</p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 mb-6">
                <button
                  onClick={() => handleVote(showLocationDetail.id, 'up')}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl transition-all ${
                    votes[showLocationDetail.id] === 'up' 
                      ? 'bg-green-600/30 border border-green-500/50 text-green-400' 
                      : 'bg-gray-800/50 border border-gray-600/50 text-gray-300'
                  }`}
                >
                  <ThumbsUp className="w-5 h-5" />
                  <span>{showLocationDetail.upvotes + (votes[showLocationDetail.id] === 'up' ? 1 : 0)}</span>
                </button>
                <button
                  onClick={() => handleVote(showLocationDetail.id, 'down')}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl transition-all ${
                    votes[showLocationDetail.id] === 'down' 
                      ? 'bg-red-600/30 border border-red-500/50 text-red-400' 
                      : 'bg-gray-800/50 border border-gray-600/50 text-gray-300'
                  }`}
                >
                  <ThumbsDown className="w-5 h-5" />
                  <span>{showLocationDetail.downvotes + (votes[showLocationDetail.id] === 'down' ? 1 : 0)}</span>
                </button>
                <button
                  onClick={() => handleBookmark(showLocationDetail.id)}
                  className={`px-4 py-3 rounded-xl transition-all ${
                    bookmarks.includes(showLocationDetail.id)
                      ? 'bg-yellow-600/30 border border-yellow-500/50 text-yellow-400'
                      : 'bg-gray-800/50 border border-gray-600/50 text-gray-300'
                  }`}
                >
                  <Bookmark className="w-5 h-5" />
                </button>
              </div>

              {/* Recent Reviews */}
              <div className="mb-6">
                <h3 className="text-white font-semibold text-lg mb-4">Recent Reviews</h3>
                <div className="space-y-3">
                  {showLocationDetail.recentReviews?.map(review => (
                    <div key={review.id} className="bg-gray-800/30 rounded-xl p-4">
                      <p className="text-gray-300 text-sm mb-2">"{review.text}"</p>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400 text-xs">Anonymous • {review.time}</span>
                        <div className="flex items-center gap-1 text-gray-400 text-xs">
                          <ThumbsUp className="w-3 h-3" />
                          <span>{review.upvotes}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Add Review */}
              <div className="bg-gray-800/30 rounded-xl p-4">
                <h4 className="text-white font-medium mb-3">Add Your Review</h4>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Share your experience..."
                    value={newReview}
                    onChange={(e) => setNewReview(e.target.value)}
                    className="flex-1 bg-gray-700/50 border border-gray-600/50 rounded-xl px-4 py-2 text-white placeholder-gray-400 text-sm focus:outline-none focus:border-purple-500/50"
                  />
                  <button
                    onClick={handleSubmitReview}
                    disabled={!newReview.trim()}
                    className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl text-white disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-gray-400 text-xs mt-2">+10 points for helpful reviews</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Location Modal */}
      {showAddLocation && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-gray-900 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-white text-xl font-bold">Add Location</h2>
              <button
                onClick={() => setShowAddLocation(false)}
                className="p-2 bg-gray-800/50 rounded-full text-gray-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Location name"
                className="w-full bg-gray-800/60 border border-gray-700/50 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500/50"
              />
              <input
                type="text"
                placeholder="Address"
                className="w-full bg-gray-800/60 border border-gray-700/50 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500/50"
              />
              <select className="w-full bg-gray-800/60 border border-gray-700/50 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-500/50">
                {categories.slice(1).map(category => (
                  <option key={category.id} value={category.id}>{category.icon} {category.name}</option>
                ))}
              </select>
              <textarea
                placeholder="Describe the vibe..."
                rows={3}
                className="w-full bg-gray-800/60 border border-gray-700/50 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500/50 resize-none"
              ></textarea>
              <button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl py-3 text-white font-semibold hover:from-purple-700 hover:to-pink-700 transition-all">
                Add Location (+25 pts)
              </button>
            </div>
          </div>
        </div>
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
  );
};

export default FlowList;