'use client'

import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { v4 as uuidv4 } from 'uuid'

interface Device {
  id: string
  deviceId: string
  ageVerified: boolean
  agreementSigned: boolean
  totalVotes: number
  totalReviews: number
  points: number
  level: string
}

interface DeviceContextType {
  device: Device | null
  updateDevice: (updates: Partial<Device>) => void
  addPoints: (points: number) => void
  levelUp: () => void
}

const DeviceContext = createContext<DeviceContextType | undefined>(undefined)

const LEVELS = [
  { name: 'Explorer', points: 0 },
  { name: 'Scout', points: 100 },
  { name: 'Navigator', points: 300 },
  { name: 'Guide', points: 600 },
  { name: 'Expert', points: 1000 },
  { name: 'Master', points: 1500 },
  { name: 'Legend', points: 2500 },
]

export function DeviceProvider({ children }: { children: ReactNode }) {
  const [device, setDevice] = useState<Device | null>(null)

  useEffect(() => {
    // Get or create device ID
    let deviceId = localStorage.getItem('flowlist-device-id')
    if (!deviceId) {
      deviceId = uuidv4()
      localStorage.setItem('flowlist-device-id', deviceId)
    }

    // Get device data from localStorage
    const deviceData = localStorage.getItem('flowlist-device-data')
    if (deviceData) {
      setDevice(JSON.parse(deviceData))
    } else {
      // Create new device
      const newDevice: Device = {
        id: uuidv4(),
        deviceId,
        ageVerified: true,
        agreementSigned: true,
        totalVotes: 0,
        totalReviews: 0,
        points: 0,
        level: 'Explorer',
      }
      setDevice(newDevice)
      localStorage.setItem('flowlist-device-data', JSON.stringify(newDevice))
    }
  }, [])

  const updateDevice = (updates: Partial<Device>) => {
    if (device) {
      const updatedDevice = { ...device, ...updates }
      setDevice(updatedDevice)
      localStorage.setItem('flowlist-device-data', JSON.stringify(updatedDevice))
    }
  }

  const addPoints = (points: number) => {
    if (device) {
      const newPoints = device.points + points
      const newLevel = getLevelFromPoints(newPoints)
      
      updateDevice({
        points: newPoints,
        level: newLevel,
      })

      // Check for level up
      if (newLevel !== device.level) {
        levelUp()
      }
    }
  }

  const levelUp = () => {
    // Could add level up animation or notification here
    console.log('Level up!')
  }

  const getLevelFromPoints = (points: number): string => {
    for (let i = LEVELS.length - 1; i >= 0; i--) {
      if (points >= LEVELS[i].points) {
        return LEVELS[i].name
      }
    }
    return 'Explorer'
  }

  const value: DeviceContextType = {
    device,
    updateDevice,
    addPoints,
    levelUp,
  }

  return (
    <DeviceContext.Provider value={value}>
      {children}
    </DeviceContext.Provider>
  )
}

export function useDevice() {
  const context = useContext(DeviceContext)
  if (context === undefined) {
    throw new Error('useDevice must be used within a DeviceProvider')
  }
  return context
}
