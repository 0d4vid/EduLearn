import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    // Check if demo user exists
    let demoUser = await db.user.findUnique({
      where: { email: 'demo@example.com' }
    })

    // Create demo user if it doesn't exist
    if (!demoUser) {
      demoUser = await db.user.create({
        data: {
          name: 'Demo User',
          email: 'demo@example.com',
          // In production, you should hash the password
        }
      })
    }

    return NextResponse.json({
      message: 'Demo user ready',
      user: {
        id: demoUser.id,
        name: demoUser.name,
        email: demoUser.email
      }
    })
  } catch (error) {
    console.error('Demo user setup error:', error)
    return NextResponse.json(
      { error: 'Failed to setup demo user' },
      { status: 500 }
    )
  }
}