'use client'

import { AuthenticatedHeader } from '@/components/layout/authenticated-header'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  BookOpen,
  Brain,
  Download,
  Clock,
  Star,
  TrendingUp,
  Award,
  Play,
  FileText,
  Video,
  BookMarked,
} from 'lucide-react'
import Link from 'next/link'

export default function DashboardPage() {
  // Mock data for demonstration
  const userProgress = {
    overallProgress: 65,
    coursesCompleted: 3,
    totalCourses: 5,
    timeSpent: '24h 30m',
    averageScore: 85
  }

  const recentlyViewed = [
    {
      id: '1',
      title: 'Introduction to Programming',
      category: 'Technology',
      progress: 75,
      thumbnail: '/course-thumbnails/programming.jpg',
      lastAccessed: '2 hours ago'
    },
    {
      id: '2',
      title: 'Data Science Fundamentals',
      category: 'Data Science',
      progress: 45,
      thumbnail: '/course-thumbnails/data-science.jpg',
      lastAccessed: '1 day ago'
    },
    {
      id: '3',
      title: 'Digital Marketing Strategy',
      category: 'Business',
      progress: 90,
      thumbnail: '/course-thumbnails/marketing.jpg',
      lastAccessed: '3 days ago'
    }
  ]

  const recommendedCourses = [
    {
      id: '4',
      title: 'Advanced JavaScript',
      category: 'Technology',
      difficulty: 'Advanced',
      rating: 4.8,
      duration: '10 hours',
      thumbnail: '/course-thumbnails/javascript.jpg'
    },
    {
      id: '5',
      title: 'Machine Learning Basics',
      category: 'Data Science',
      difficulty: 'Intermediate',
      rating: 4.6,
      duration: '15 hours',
      thumbnail: '/course-thumbnails/ml.jpg'
    },
    {
      id: '6',
      title: 'Business Analytics',
      category: 'Business',
      difficulty: 'Intermediate',
      rating: 4.7,
      duration: '8 hours',
      thumbnail: '/course-thumbnails/analytics.jpg'
    }
  ]

  const quickAccessCards = [
    {
      title: 'My Courses',
      description: 'View all your enrolled courses',
      icon: BookMarked,
      color: 'bg-blue-500',
      link: '/my-courses'
    },
    {
      title: 'Quizzes',
      description: 'Take quizzes and test your knowledge',
      icon: Brain,
      color: 'bg-green-500',
      link: '/quizzes'
    },
    {
      title: 'Downloads',
      description: 'Access your downloaded resources',
      icon: Download,
      color: 'bg-purple-500',
      link: '/downloads'
    }
  ]

  return (
    <div className="min-h-screen bg-background">
      <AuthenticatedHeader />
      
      <div className="container mx-auto px-4 py-8">
        {/* Welcome Message */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Welcome, Sarah Johnson!</h1>
          <p className="text-muted-foreground mt-2">
            Continue your learning journey and explore new opportunities
          </p>
        </div>

        {/* Overall Progress */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Overall Progress
            </CardTitle>
            <CardDescription>
              Your learning progress across all enrolled courses
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Course Completion</span>
                <span className="text-sm text-muted-foreground">
                  {userProgress.coursesCompleted}/{userProgress.totalCourses} courses
                </span>
              </div>
              <Progress value={userProgress.overallProgress} className="h-2" />
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">{userProgress.overallProgress}%</div>
                  <div className="text-sm text-muted-foreground">Progress</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">{userProgress.coursesCompleted}</div>
                  <div className="text-sm text-muted-foreground">Completed</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{userProgress.timeSpent}</div>
                  <div className="text-sm text-muted-foreground">Time Spent</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">{userProgress.averageScore}%</div>
                  <div className="text-sm text-muted-foreground">Avg Score</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Recently Viewed */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Recently Viewed
                </CardTitle>
                <CardDescription>
                  Continue learning from where you left off
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentlyViewed.map((course) => (
                    <div key={course.id} className="flex items-center space-x-4 p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="flex-shrink-0">
                        <div className="w-16 h-16 bg-muted rounded-lg flex items-center justify-center">
                          <Play className="h-8 w-8 text-muted-foreground" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium">{course.title}</h3>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="secondary">{course.category}</Badge>
                          <span className="text-sm text-muted-foreground">{course.lastAccessed}</span>
                        </div>
                        <div className="mt-2">
                          <div className="flex items-center justify-between text-sm">
                            <span>Progress</span>
                            <span>{course.progress}%</span>
                          </div>
                          <Progress value={course.progress} className="h-1 mt-1" />
                        </div>
                      </div>
                      <Button size="sm" asChild>
                        <Link href={`/courses/${course.id}`}>Continue</Link>
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Access */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Quick Access</CardTitle>
                <CardDescription>
                  Navigate to key sections quickly
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {quickAccessCards.map((card) => (
                  <Link key={card.title} href={card.link}>
                    <Card className="hover:shadow-md transition-shadow cursor-pointer">
                      <CardContent className="p-4">
                        <div className="flex items-center space-x-3">
                          <div className={`p-2 rounded-lg ${card.color}`}>
                            <card.icon className="h-5 w-5 text-white" />
                          </div>
                          <div>
                            <h3 className="font-medium">{card.title}</h3>
                            <p className="text-sm text-muted-foreground">{card.description}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Recommended for You */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Star className="h-5 w-5" />
              Recommended for You
            </CardTitle>
            <CardDescription>
              Based on your learning history and preferences
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recommendedCourses.map((course) => (
                <Card key={course.id} className="hover:shadow-lg transition-shadow">
                  <div className="aspect-video bg-muted rounded-t-lg flex items-center justify-center">
                    <Play className="h-12 w-12 text-muted-foreground" />
                  </div>
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="secondary">{course.category}</Badge>
                      <Badge variant={course.difficulty === 'Beginner' ? 'default' : course.difficulty === 'Intermediate' ? 'secondary' : 'destructive'}>
                        {course.difficulty}
                      </Badge>
                    </div>
                    <CardTitle className="text-lg">{course.title}</CardTitle>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span>{course.rating}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        <span>{course.duration}</span>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Button className="w-full" asChild>
                      <Link href={`/courses/${course.id}`}>Enroll Now</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}