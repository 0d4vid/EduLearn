import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const course = await db.course.findUnique({
      where: { id: params.id },
      include: {
        materials: {
          orderBy: { order: 'asc' }
        },
        quizzes: {
          include: {
            questions: {
              include: {
                options: {
                  orderBy: { order: 'asc' }
                }
              }
            }
          }
        },
        resources: true
      }
    })

    if (!course) {
      return NextResponse.json(
        { error: 'Course not found' },
        { status: 404 }
      )
    }

    return NextResponse.json(course)
  } catch (error) {
    console.error('Course fetch error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch course' },
      { status: 500 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json()
    const { title, description, category, duration, difficulty, thumbnail, isActive } = body

    const course = await db.course.update({
      where: { id: params.id },
      data: {
        ...(title && { title }),
        ...(description && { description }),
        ...(category && { category }),
        ...(duration && { duration: parseInt(duration) }),
        ...(difficulty && { difficulty }),
        ...(thumbnail !== undefined && { thumbnail }),
        ...(isActive !== undefined && { isActive })
      },
      include: {
        materials: {
          orderBy: { order: 'asc' }
        },
        quizzes: {
          include: {
            questions: {
              include: {
                options: {
                  orderBy: { order: 'asc' }
                }
              }
            }
          }
        },
        resources: true
      }
    })

    return NextResponse.json(course)
  } catch (error) {
    console.error('Course update error:', error)
    return NextResponse.json(
      { error: 'Failed to update course' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await db.course.delete({
      where: { id: params.id }
    })

    return NextResponse.json({ message: 'Course deleted successfully' })
  } catch (error) {
    console.error('Course deletion error:', error)
    return NextResponse.json(
      { error: 'Failed to delete course' },
      { status: 500 }
    )
  }
}