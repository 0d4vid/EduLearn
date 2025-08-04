import { UnauthenticatedHeader } from '@/components/layout/unauthenticated-header'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { BookOpen, Play, FileText, Users, Award, Clock } from 'lucide-react'
import Link from 'next/link'

export default function Home() {
  const featuredCourses = [
    {
      id: '1',
      title: 'Introduction to Programming',
      description: 'Learn the fundamentals of programming with Python',
      category: 'Technology',
      duration: '8 hours',
      difficulty: 'Beginner',
      thumbnail: '/course-thumbnails/programming.jpg'
    },
    {
      id: '2',
      title: 'Data Science Fundamentals',
      description: 'Master data analysis and visualization techniques',
      category: 'Data Science',
      duration: '12 hours',
      difficulty: 'Intermediate',
      thumbnail: '/course-thumbnails/data-science.jpg'
    },
    {
      id: '3',
      title: 'Digital Marketing Strategy',
      description: 'Build effective marketing campaigns for the digital age',
      category: 'Business',
      duration: '6 hours',
      difficulty: 'Beginner',
      thumbnail: '/course-thumbnails/marketing.jpg'
    }
  ]

  const categories = [
    { name: 'Technology', icon: BookOpen, count: 45 },
    { name: 'Business', icon: Users, count: 32 },
    { name: 'Arts', icon: Award, count: 28 },
    { name: 'Science', icon: FileText, count: 19 }
  ]

  return (
    <div className="min-h-screen bg-background">
      <UnauthenticatedHeader />
      
      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-gradient-to-br from-primary/5 to-primary/10">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
            Welcome to <span className="text-primary">EduPlatform</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Discover a world of knowledge with our comprehensive e-learning platform. 
            Access expert-led courses, interactive quizzes, and valuable resources to advance your career and skills.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="/signup">Get Started</Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="/explore">Explore Courses</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Resource Overview */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Explore Our Resources</h2>
          
          {/* Categories */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {categories.map((category) => (
              <Card key={category.name} className="text-center hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader>
                  <category.icon className="h-8 w-8 mx-auto text-primary" />
                  <CardTitle className="text-lg">{category.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{category.count} courses</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Featured Courses */}
          <h3 className="text-2xl font-semibold mb-8">Featured Courses</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredCourses.map((course) => (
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
                  <CardDescription>{course.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Clock className="h-4 w-4 mr-1" />
                    <span>{course.duration}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-muted/50">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-primary mb-2">1000+</div>
              <div className="text-muted-foreground">Active Students</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">150+</div>
              <div className="text-muted-foreground">Expert Courses</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">50+</div>
              <div className="text-muted-foreground">Expert Instructors</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">95%</div>
              <div className="text-muted-foreground">Success Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Learning?</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of students who are already advancing their careers with our platform.
          </p>
          <Button size="lg" asChild>
            <Link href="/signup">Sign Up Now</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}