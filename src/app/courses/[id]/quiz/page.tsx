'use client'

import { useState } from 'react'
import { AuthenticatedHeader } from '@/components/layout/authenticated-header'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Label } from '@/components/ui/label'
import { Alert, AlertDescription } from '@/components/ui/alert'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import {
  Brain,
  Clock,
  CheckCircle,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import Link from 'next/link'

export default function QuizPage({ params }: { params: { id: string } }) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [quizSubmitted, setQuizSubmitted] = useState(false)
  const [timeLeft, setTimeLeft] = useState(1800) // 30 minutes in seconds

  const quizData = {
    id: '1',
    title: 'Understanding the Basics of Programming',
    description: 'Test your knowledge of fundamental programming concepts',
    courseId: params.id,
    timeLimit: 30, // minutes
    questions: [
      {
        id: '1',
        question: 'What is a variable in programming?',
        options: [
          'A fixed value that cannot be changed',
          'A named storage location in memory that holds a value',
          'A type of programming language',
          'A function that performs calculations'
        ],
        correctAnswer: 1
      },
      {
        id: '2',
        question: 'Which of the following is NOT a programming paradigm?',
        options: [
          'Object-Oriented Programming',
          'Functional Programming',
          'Procedural Programming',
          'Linear Programming'
        ],
        correctAnswer: 3
      },
      {
        id: '3',
        question: 'What does IDE stand for?',
        options: [
          'Integrated Development Environment',
          'Interactive Design Editor',
          'Internet Development Engine',
          'Integrated Debugging Environment'
        ],
        correctAnswer: 0
      },
      {
        id: '4',
        question: 'What is the purpose of a loop in programming?',
        options: [
          'To store data',
          'To repeat a block of code multiple times',
          'To define functions',
          'To handle errors'
        ],
        correctAnswer: 1
      },
      {
        id: '5',
        question: 'Which data structure follows LIFO (Last In, First Out) principle?',
        options: [
          'Queue',
          'Array',
          'Stack',
          'Linked List'
        ],
        correctAnswer: 2
      }
    ]
  }

  const handleAnswerSelect = (questionIndex: number, optionIndex: string) => {
    setAnswers(prev => ({
      ...prev,
      [questionIndex]: optionIndex
    }))
  }

  const handleNextQuestion = () => {
    if (currentQuestion < quizData.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    }
  }

  const handlePreviousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const handleSubmitQuiz = () => {
    setQuizSubmitted(true)
    // Calculate score
    let correctAnswers = 0
    Object.entries(answers).forEach(([questionIndex, answerIndex]) => {
      const question = quizData.questions[parseInt(questionIndex)]
      if (question && parseInt(answerIndex) === question.correctAnswer) {
        correctAnswers++
      }
    })
    const score = (correctAnswers / quizData.questions.length) * 100
    console.log(`Quiz submitted! Score: ${score}%`)
  }

  const calculateScore = () => {
    let correctAnswers = 0
    Object.entries(answers).forEach(([questionIndex, answerIndex]) => {
      const question = quizData.questions[parseInt(questionIndex)]
      if (question && parseInt(answerIndex) === question.correctAnswer) {
        correctAnswers++
      }
    })
    return Math.round((correctAnswers / quizData.questions.length) * 100)
  }

  const answeredQuestions = Object.keys(answers).length
  const progress = (answeredQuestions / quizData.questions.length) * 100

  // Format time left
  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`
  }

  if (quizSubmitted) {
    const score = calculateScore()
    const passed = score >= 70

    return (
      <div className="min-h-screen bg-background">
        <AuthenticatedHeader />
        
        <div className="container mx-auto px-4 py-8">
          <Breadcrumb className="mb-6">
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/dashboard">Dashboard</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink href={`/courses/${params.id}`}>Course</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Quiz Results</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <div className="max-w-2xl mx-auto">
            <Card>
              <CardHeader className="text-center">
                <div className={`mx-auto w-16 h-16 rounded-full flex items-center justify-center ${
                  passed ? 'bg-green-100' : 'bg-red-100'
                }`}>
                  {passed ? (
                    <CheckCircle className="h-8 w-8 text-green-600" />
                  ) : (
                    <AlertCircle className="h-8 w-8 text-red-600" />
                  )}
                </div>
                <CardTitle className="text-2xl">
                  {passed ? 'Congratulations!' : 'Quiz Completed'}
                </CardTitle>
                <CardDescription>
                  {passed 
                    ? 'You have successfully passed the quiz!' 
                    : 'You did not pass this time. Review the material and try again.'
                  }
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center">
                  <div className={`text-4xl font-bold ${
                    passed ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {score}%
                  </div>
                  <div className="text-muted-foreground">
                    Your Score
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between text-sm">
                    <span>Questions Answered:</span>
                    <span>{answeredQuestions}/{quizData.questions.length}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Correct Answers:</span>
                    <span>{Math.round((score / 100) * quizData.questions.length)}/{quizData.questions.length}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Passing Score:</span>
                    <span>70%</span>
                  </div>
                </div>

                <Alert className={passed ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'}>
                  <AlertDescription>
                    {passed 
                      ? 'Excellent work! You have demonstrated a strong understanding of the course material.'
                      : 'Don\'t worry! Review the course material and try the quiz again. You can do it!'
                    }
                  </AlertDescription>
                </Alert>

                <div className="flex gap-4">
                  <Button className="flex-1" asChild>
                    <Link href={`/courses/${params.id}`}>
                      Back to Course
                    </Link>
                  </Button>
                  {!passed && (
                    <Button variant="outline" className="flex-1" onClick={() => {
                      setQuizSubmitted(false)
                      setAnswers({})
                      setCurrentQuestion(0)
                    }}>
                      Retake Quiz
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <AuthenticatedHeader />
      
      <div className="container mx-auto px-4 py-8">
        <Breadcrumb className="mb-6">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/dashboard">Dashboard</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href={`/courses/${params.id}`}>Course</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Quiz</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <div className="max-w-4xl mx-auto">
          {/* Quiz Header */}
          <Card className="mb-6">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Brain className="h-5 w-5" />
                    {quizData.title}
                  </CardTitle>
                  <CardDescription>{quizData.description}</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  <span className="font-mono">{formatTime(timeLeft)}</span>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span>Progress</span>
                  <span>{answeredQuestions}/{quizData.questions.length} questions answered</span>
                </div>
                <Progress value={progress} className="h-2" />
              </div>
            </CardContent>
          </Card>

          {/* Current Question */}
          <Card className="mb-6">
            <CardHeader>
              <div className="flex items-center justify-between">
                <Badge variant="outline">
                  Question {currentQuestion + 1} of {quizData.questions.length}
                </Badge>
                {answers[currentQuestion] !== undefined && (
                  <Badge variant="secondary">
                    <CheckCircle className="h-3 w-3 mr-1" />
                    Answered
                  </Badge>
                )}
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <h3 className="text-lg font-medium">
                  {quizData.questions[currentQuestion].question}
                </h3>
                
                <RadioGroup
                  value={answers[currentQuestion] || ''}
                  onValueChange={(value) => handleAnswerSelect(currentQuestion, value)}
                  className="space-y-3"
                >
                  {quizData.questions[currentQuestion].options.map((option, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                      <Label htmlFor={`option-${index}`} className="cursor-pointer">
                        {option}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>
            </CardContent>
          </Card>

          {/* Navigation */}
          <div className="flex items-center justify-between">
            <Button
              variant="outline"
              onClick={handlePreviousQuestion}
              disabled={currentQuestion === 0}
            >
              <ChevronLeft className="h-4 w-4 mr-2" />
              Previous
            </Button>

            <div className="flex items-center gap-2">
              {quizData.questions.map((_, index) => (
                <Button
                  key={index}
                  variant={answers[index] !== undefined ? "default" : "outline"}
                  size="sm"
                  className={`w-10 h-10 ${
                    index === currentQuestion ? 'ring-2 ring-primary' : ''
                  }`}
                  onClick={() => setCurrentQuestion(index)}
                >
                  {index + 1}
                </Button>
              ))}
            </div>

            {currentQuestion === quizData.questions.length - 1 ? (
              <Button
                onClick={handleSubmitQuiz}
                disabled={answeredQuestions < quizData.questions.length}
              >
                Submit Quiz
              </Button>
            ) : (
              <Button onClick={handleNextQuestion}>
                Next
                <ChevronRight className="h-4 w-4 ml-2" />
              </Button>
            )}
          </div>

          {/* Question Overview */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="text-lg">Question Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-5 md:grid-cols-10 gap-2">
                {quizData.questions.map((_, index) => (
                  <Button
                    key={index}
                    variant={answers[index] !== undefined ? "default" : "outline"}
                    size="sm"
                    className={`aspect-square ${
                      index === currentQuestion ? 'ring-2 ring-primary' : ''
                    }`}
                    onClick={() => setCurrentQuestion(index)}
                  >
                    {index + 1}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}