import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth/config'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const courseId = searchParams.get('courseId')

    const where: any = { isActive: true }
    
    if (courseId) {
      where.courseId = courseId
    }

    const quizzes = await db.quiz.findMany({
      where,
      include: {
        course: {
          select: {
            id: true,
            title: true
          }
        },
        questions: {
          include: {
            options: {
              orderBy: { order: 'asc' }
            }
          },
          orderBy: { order: 'asc' }
        },
        _count: {
          select: {
            questions: true,
            results: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    return NextResponse.json(quizzes)
  } catch (error) {
    console.error('Quizzes fetch error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch quizzes' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { quizId, answers } = await request.json()

    if (!quizId || !answers) {
      return NextResponse.json(
        { error: 'Quiz ID and answers are required' },
        { status: 400 }
      )
    }

    // Get quiz with questions and correct answers
    const quiz = await db.quiz.findUnique({
      where: { id: quizId },
      include: {
        questions: {
          include: {
            options: {
              orderBy: { order: 'asc' }
          }
        },
        orderBy: { order: 'asc' }
      }
    }
    })

    if (!quiz) {
      return NextResponse.json(
        { error: 'Quiz not found' },
        { status: 404 }
      )
    }

    // Calculate score
    let correctAnswers = 0
    const totalQuestions = quiz.questions.length

    quiz.questions.forEach((question, questionIndex) => {
      const userAnswer = answers[questionIndex]
      const correctOption = question.options.find(option => option.isCorrect)
      
      if (userAnswer && correctOption && userAnswer === correctOption.id) {
        correctAnswers++
      }
    })

    const score = Math.round((correctAnswers / totalQuestions) * 100)

    // Check if quiz result already exists
    const existingResult = await db.quizResult.findUnique({
      where: {
        userId_quizId: {
          userId: session.user.id,
          quizId
        }
      }
    })

    let quizResult

    if (existingResult) {
      // Update existing result
      quizResult = await db.quizResult.update({
        where: { id: existingResult.id },
        data: {
          score,
          completed: true,
          completedAt: new Date()
        }
      })

      // Delete old answers
      await db.answer.deleteMany({
        where: { quizResultId: existingResult.id }
      })
    } else {
      // Create new result
      quizResult = await db.quizResult.create({
        data: {
          userId: session.user.id,
          quizId,
          score,
          completed: true,
          completedAt: new Date()
        }
      })
    }

    // Save answers
    for (const [questionIndex, optionId] of Object.entries(answers)) {
      if (optionId) {
        await db.answer.create({
          data: {
            quizResultId: quizResult.id,
            optionId: optionId as string
          }
        })
      }
    }

    return NextResponse.json({
      quizResult: {
        id: quizResult.id,
        score,
        completed: quizResult.completed,
        correctAnswers,
        totalQuestions
      }
    })
  } catch (error) {
    console.error('Quiz submission error:', error)
    return NextResponse.json(
      { error: 'Failed to submit quiz' },
      { status: 500 }
    )
  }
}