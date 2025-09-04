'use client'

import { useState } from 'react'
import { X, MapPin, Phone, Globe, Clock, FileText } from 'lucide-react'
import { LocationCategory } from '@/types'

interface AddLocationModalProps {
  onClose: () => void
  onLocationAdded: () => void
}

export default function AddLocationModal({ onClose, onLocationAdded }: AddLocationModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    category: LocationCategory.BAR,
    description: '',
    hours: '',
    phone: '',
    website: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const categories = [
    { value: LocationCategory.BAR, label: '🍺 Bar', icon: '🍺' },
    { value: LocationCategory.CLUB, label: '🎵 Club', icon: '🎵' },
    { value: LocationCategory.LOUNGE, label: '🥃 Lounge', icon: '🥃' },
    { value: LocationCategory.BREWERY, label: '🍺 Brewery', icon: '🍺' },
    { value: LocationCategory.SPORTS_BAR, label: '🏈 Sports Bar', icon: '🏈' },
    { value: LocationCategory.ROOFTOP_BAR, label: '🏙️ Rooftop Bar', icon: '🏙️' },
    { value: LocationCategory.SPEAKEASY, label: '🥂 Speakeasy', icon: '🥂' },
    { value: LocationCategory.NIGHTCLUB, label: '🎭 Nightclub', icon: '🎭' },
    { value: LocationCategory.WINE_BAR, label: '🍷 Wine Bar', icon: '🍷' },
    { value: LocationCategory.DIVE_BAR, label: '🍻 Dive Bar', icon: '🍻' },
    { value: LocationCategory.COCKTAIL_BAR, label: '🍸 Cocktail Bar', icon: '🍸' },
    { value: LocationCategory.KARAOKE_BAR, label: '🎤 Karaoke Bar', icon: '🎤' },
    { value: LocationCategory.BEER_HALL, label: '🍺 Beer Hall', icon: '🍺' },
    { value: LocationCategory.WINERY, label: '🍇 Winery', icon: '🍇' },
    { value: LocationCategory.OTHER, label: '🏪 Other', icon: '🏪' }
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.name || !formData.address || !formData.city || !formData.state) {
      alert('Please fill in all required fields')
      return
    }

    setIsSubmitting(true)
    try {
      const response = await fetch('/api/locations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        onLocationAdded()
      } else {
        const error = await response.json()
        alert(error.message || 'Failed to add location')
      }
    } catch (error) {
      console.error('Error adding location:', error)
      alert('Failed to add location')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur z-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-gray-900 rounded-2xl p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-white text-xl font-bold">Add New Location</h2>
          <button
            onClick={onClose}
            className="p-2 bg-gray-800/50 rounded-full text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name */}
          <div>
            <label className="text-white text-sm font-medium mb-2 block">
              <FileText className="w-4 h-4 inline mr-2" />
              Location Name *
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              placeholder="Enter location name"
              className="input-field"
              required
            />
          </div>

          {/* Address */}
          <div>
            <label className="text-white text-sm font-medium mb-2 block">
              <MapPin className="w-4 h-4 inline mr-2" />
              Address *
            </label>
            <input
              type="text"
              value={formData.address}
              onChange={(e) => handleInputChange('address', e.target.value)}
              placeholder="Street address"
              className="input-field"
              required
            />
          </div>

          {/* City & State */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-white text-sm font-medium mb-2 block">City *</label>
              <input
                type="text"
                value={formData.city}
                onChange={(e) => handleInputChange('city', e.target.value)}
                placeholder="City"
                className="input-field"
                required
              />
            </div>
            <div>
              <label className="text-white text-sm font-medium mb-2 block">State *</label>
              <input
                type="text"
                value={formData.state}
                onChange={(e) => handleInputChange('state', e.target.value)}
                placeholder="State"
                className="input-field"
                required
              />
            </div>
          </div>

          {/* Zip Code */}
          <div>
            <label className="text-white text-sm font-medium mb-2 block">Zip Code</label>
            <input
              type="text"
              value={formData.zipCode}
              onChange={(e) => handleInputChange('zipCode', e.target.value)}
              placeholder="Zip code (optional)"
              className="input-field"
            />
          </div>

          {/* Category */}
          <div>
            <label className="text-white text-sm font-medium mb-2 block">Category</label>
            <select
              value={formData.category}
              onChange={(e) => handleInputChange('category', e.target.value)}
              className="input-field"
            >
              {categories.map(category => (
                <option key={category.value} value={category.value}>
                  {category.label}
                </option>
              ))}
            </select>
          </div>

          {/* Description */}
          <div>
            <label className="text-white text-sm font-medium mb-2 block">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              placeholder="Describe the vibe, atmosphere, or what makes this place special..."
              rows={3}
              className="input-field resize-none"
              maxLength={500}
            />
          </div>

          {/* Hours */}
          <div>
            <label className="text-white text-sm font-medium mb-2 block">
              <Clock className="w-4 h-4 inline mr-2" />
              Hours
            </label>
            <input
              type="text"
              value={formData.hours}
              onChange={(e) => handleInputChange('hours', e.target.value)}
              placeholder="e.g., Mon-Sat 5PM-2AM, Sun 6PM-12AM"
              className="input-field"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="text-white text-sm font-medium mb-2 block">
              <Phone className="w-4 h-4 inline mr-2" />
              Phone
            </label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => handleInputChange('phone', e.target.value)}
              placeholder="Phone number"
              className="input-field"
            />
          </div>

          {/* Website */}
          <div>
            <label className="text-white text-sm font-medium mb-2 block">
              <Globe className="w-4 h-4 inline mr-2" />
              Website
            </label>
            <input
              type="url"
              value={formData.website}
              onChange={(e) => handleInputChange('website', e.target.value)}
              placeholder="https://example.com"
              className="input-field"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'Adding Location...' : 'Add Location (+25 pts)'}
          </button>
        </form>

        <p className="text-gray-400 text-xs mt-4 text-center">
          All locations are reviewed before being published. Thank you for contributing!
        </p>
      </div>
    </div>
  )
}
