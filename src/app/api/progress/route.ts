import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth/config'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { searchParams } = new URL(request.url)
    const courseId = searchParams.get('courseId')

    const where: any = { userId: session.user.id }
    
    if (courseId) {
      where.courseId = courseId
    }

    const progress = await db.progress.findMany({
      where,
      include: {
        course: {
          select: {
            id: true,
            title: true,
            category: true,
            thumbnail: true
          }
        }
      }
    })

    return NextResponse.json(progress)
  } catch (error) {
    console.error('Progress fetch error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch progress' },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { courseId, progress: progressValue, completed } = await request.json()

    if (!courseId) {
      return NextResponse.json(
        { error: 'Course ID is required' },
        { status: 400 }
      )
    }

    const updatedProgress = await db.progress.updateMany({
      where: {
        userId: session.user.id,
        courseId
      },
      data: {
        ...(progressValue !== undefined && { progress: progressValue }),
        ...(completed !== undefined && { completed }),
        lastAccessed: new Date()
      }
    })

    // If course is completed, update enrollment
    if (completed) {
      await db.enrollment.updateMany({
        where: {
          userId: session.user.id,
          courseId
        },
        data: {
          completedAt: new Date()
        }
      })
    }

    return NextResponse.json({ message: 'Progress updated successfully' })
  } catch (error) {
    console.error('Progress update error:', error)
    return NextResponse.json(
      { error: 'Failed to update progress' },
      { status: 500 }
    )
  }
}