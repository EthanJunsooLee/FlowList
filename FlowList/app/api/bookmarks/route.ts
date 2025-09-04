import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'
import { CreateBookmarkRequest } from '@/types'

const prisma = new PrismaClient()

export async function POST(request: NextRequest) {
  try {
    const body: CreateBookmarkRequest = await request.json()
    
    if (!body.locationId || !body.deviceId) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Check if location exists
    const location = await prisma.location.findUnique({
      where: { id: body.locationId }
    })

    if (!location) {
      return NextResponse.json(
        { error: 'Location not found' },
        { status: 404 }
      )
    }

    // Check if bookmark already exists
    const existingBookmark = await prisma.bookmark.findUnique({
      where: {
        locationId_deviceId: {
          locationId: body.locationId,
          deviceId: body.deviceId
        }
      }
    })

    if (existingBookmark) {
      // Remove bookmark
      await prisma.bookmark.delete({
        where: { id: existingBookmark.id }
      })
      return NextResponse.json({ success: true, bookmarked: false })
    } else {
      // Create bookmark
      const bookmark = await prisma.bookmark.create({
        data: {
          locationId: body.locationId,
          deviceId: body.deviceId
        }
      })
      return NextResponse.json({ success: true, bookmarked: true, bookmark })
    }
  } catch (error) {
    console.error('Error processing bookmark:', error)
    return NextResponse.json(
      { error: 'Failed to process bookmark' },
      { status: 500 }
    )
  }
}
