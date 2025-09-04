import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'
import { CreateReviewRequest } from '@/types'

const prisma = new PrismaClient()

export async function POST(request: NextRequest) {
  try {
    const body: CreateReviewRequest = await request.json()
    
    if (!body.locationId || !body.deviceId || !body.text || !body.rating) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    if (body.rating < 1 || body.rating > 5) {
      return NextResponse.json(
        { error: 'Rating must be between 1 and 5' },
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

    // Create review
    const review = await prisma.review.create({
      data: {
        locationId: body.locationId,
        deviceId: body.deviceId,
        text: body.text,
        rating: body.rating
      }
    })

    // Update location stats
    const updatedLocation = await prisma.location.update({
      where: { id: body.locationId },
      data: {
        totalReviews: { increment: 1 }
      }
    })

    // Recalculate average rating
    const allReviews = await prisma.review.findMany({
      where: { locationId: body.locationId },
      select: { rating: true }
    })

    const averageRating = allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length

    await prisma.location.update({
      where: { id: body.locationId },
      data: {
        averageRating: Math.round(averageRating * 10) / 10 // Round to 1 decimal place
      }
    })

    // Update device stats
    await prisma.device.upsert({
      where: { deviceId: body.deviceId },
      update: {
        totalReviews: { increment: 1 }
      },
      create: {
        deviceId: body.deviceId,
        ageVerified: true,
        agreementSigned: true,
        totalReviews: 1
      }
    })

    return NextResponse.json({ success: true, review }, { status: 201 })
  } catch (error) {
    console.error('Error creating review:', error)
    return NextResponse.json(
      { error: 'Failed to create review' },
      { status: 500 }
    )
  }
}
