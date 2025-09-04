import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'
import { CreateVoteRequest } from '@/types'

const prisma = new PrismaClient()

export async function POST(request: NextRequest) {
  try {
    const body: CreateVoteRequest = await request.json()
    
    if (!body.locationId || !body.deviceId || !body.voteType) {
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

    // Check if user already voted
    const existingVote = await prisma.vote.findUnique({
      where: {
        locationId_deviceId: {
          locationId: body.locationId,
          deviceId: body.deviceId
        }
      }
    })

    let vote
    let locationUpdate

    if (existingVote) {
      if (existingVote.voteType === body.voteType) {
        // Remove vote if clicking the same button
        await prisma.vote.delete({
          where: { id: existingVote.id }
        })

        // Update location stats
        const voteChange = body.voteType === 'up' ? -1 : 1
        locationUpdate = await prisma.location.update({
          where: { id: body.locationId },
          data: {
            totalVotes: { decrement: 1 },
            upvotes: body.voteType === 'up' ? { decrement: 1 } : undefined,
            downvotes: body.voteType === 'down' ? { decrement: 1 } : undefined,
          }
        })
      } else {
        // Change vote
        vote = await prisma.vote.update({
          where: { id: existingVote.id },
          data: { voteType: body.voteType }
        })

        // Update location stats
        const upvoteChange = body.voteType === 'up' ? 1 : -1
        const downvoteChange = body.voteType === 'down' ? 1 : -1
        
        locationUpdate = await prisma.location.update({
          where: { id: body.locationId },
          data: {
            upvotes: { increment: upvoteChange },
            downvotes: { increment: downvoteChange },
          }
        })
      }
    } else {
      // Create new vote
      vote = await prisma.vote.create({
        data: {
          locationId: body.locationId,
          deviceId: body.deviceId,
          voteType: body.voteType
        }
      })

      // Update location stats
      locationUpdate = await prisma.location.update({
        where: { id: body.locationId },
        data: {
          totalVotes: { increment: 1 },
          upvotes: body.voteType === 'up' ? { increment: 1 } : undefined,
          downvotes: body.voteType === 'down' ? { increment: 1 } : undefined,
        }
      })
    }

    // Update device stats
    await prisma.device.upsert({
      where: { deviceId: body.deviceId },
      update: {
        totalVotes: { increment: 1 }
      },
      create: {
        deviceId: body.deviceId,
        ageVerified: true,
        agreementSigned: true,
        totalVotes: 1
      }
    })

    return NextResponse.json({ success: true, vote, location: locationUpdate })
  } catch (error) {
    console.error('Error processing vote:', error)
    return NextResponse.json(
      { error: 'Failed to process vote' },
      { status: 500 }
    )
  }
}
