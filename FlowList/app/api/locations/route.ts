import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'
import { CreateLocationRequest } from '@/types'

const prisma = new PrismaClient()

export async function GET() {
  try {
    const locations = await prisma.location.findMany({
      where: {
        isActive: true
      },
      include: {
        reviews: {
          orderBy: {
            createdAt: 'desc'
          },
          take: 5
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    return NextResponse.json(locations)
  } catch (error) {
    console.error('Error fetching locations:', error)
    return NextResponse.json(
      { error: 'Failed to fetch locations' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body: CreateLocationRequest = await request.json()
    
    // Validate required fields
    if (!body.name || !body.address || !body.city || !body.state) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Create location
    const location = await prisma.location.create({
      data: {
        name: body.name,
        address: body.address,
        city: body.city,
        state: body.state,
        zipCode: body.zipCode,
        category: body.category,
        description: body.description,
        hours: body.hours,
        phone: body.phone,
        website: body.website,
        isActive: true,
        isVerified: false, // New locations need verification
      }
    })

    return NextResponse.json(location, { status: 201 })
  } catch (error) {
    console.error('Error creating location:', error)
    return NextResponse.json(
      { error: 'Failed to create location' },
      { status: 500 }
    )
  }
}
