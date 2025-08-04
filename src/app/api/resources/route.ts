import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const type = searchParams.get('type')
    const category = searchParams.get('category')
    const courseId = searchParams.get('courseId')

    const where: any = {}

    if (type && type !== 'all') {
      where.type = type.toUpperCase()
    }

    if (category && category !== 'all') {
      where.category = category
    }

    if (courseId) {
      where.courseId = courseId
    }

    const resources = await db.resource.findMany({
      where,
      include: {
        course: {
          select: {
            id: true,
            title: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    return NextResponse.json(resources)
  } catch (error) {
    console.error('Resources fetch error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch resources' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { title, type, url, category, duration, size, courseId } = body

    if (!title || !type || !url) {
      return NextResponse.json(
        { error: 'Title, type, and URL are required' },
        { status: 400 }
      )
    }

    const resource = await db.resource.create({
      data: {
        title,
        type: type.toUpperCase(),
        url,
        category,
        duration: duration ? parseInt(duration) : null,
        size: size ? parseInt(size) : null,
        courseId
      },
      include: {
        course: {
          select: {
            id: true,
            title: true
          }
        }
      }
    })

    return NextResponse.json(resource)
  } catch (error) {
    console.error('Resource creation error:', error)
    return NextResponse.json(
      { error: 'Failed to create resource' },
      { status: 500 }
    )
  }
}