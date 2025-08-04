'use client'

import { useState } from 'react'
import { AuthenticatedHeader } from '@/components/layout/authenticated-header'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination'
import {
  Search,
  Play,
  Clock,
  Star,
  Users,
  BookOpen,
  Filter,
  Grid,
  List,
} from 'lucide-react'
import Link from 'next/link'

export default function ExplorePage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedDifficulty, setSelectedDifficulty] = useState('all')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [currentPage, setCurrentPage] = useState(1)

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'technology', label: 'Technology' },
    { value: 'business', label: 'Business' },
    { value: 'arts', label: 'Arts' },
    { value: 'science', label: 'Science' },
    { value: 'data-science', label: 'Data Science' },
    { value: 'marketing', label: 'Marketing' },
  ]

  const difficulties = [
    { value: 'all', label: 'All Levels' },
    { value: 'beginner', label: 'Beginner' },
    { value: 'intermediate', label: 'Intermediate' },
    { value: 'advanced', label: 'Advanced' },
  ]

  const courses = [
    {
      id: '1',
      title: 'Introduction to Programming',
      description: 'Learn the fundamentals of programming with Python. Perfect for beginners who want to start their coding journey.',
      category: 'Technology',
      difficulty: 'Beginner',
      duration: '8 hours',
      rating: 4.8,
      students: 1250,
      instructor: 'John Smith',
      thumbnail: '/course-thumbnails/programming.jpg',
      price: 49.99
    },
    {
      id: '2',
      title: 'Data Science Fundamentals',
      description: 'Master data analysis, visualization, and machine learning basics with hands-on projects.',
      category: 'Data Science',
      difficulty: 'Intermediate',
      duration: '12 hours',
      rating: 4.6,
      students: 890,
      instructor: 'Sarah Johnson',
      thumbnail: '/course-thumbnails/data-science.jpg',
      price: 79.99
    },
    {
      id: '3',
      title: 'Digital Marketing Strategy',
      description: 'Build effective marketing campaigns for the digital age. Learn SEO, social media, and content marketing.',
      category: 'Business',
      difficulty: 'Beginner',
      duration: '6 hours',
      rating: 4.7,
      students: 2100,
      instructor: 'Mike Davis',
      thumbnail: '/course-thumbnails/marketing.jpg',
      price: 39.99
    },
    {
      id: '4',
      title: 'Advanced JavaScript',
      description: 'Deep dive into advanced JavaScript concepts, ES6+, and modern development practices.',
      category: 'Technology',
      difficulty: 'Advanced',
      duration: '10 hours',
      rating: 4.9,
      students: 680,
      instructor: 'Emily Brown',
      thumbnail: '/course-thumbnails/javascript.jpg',
      price: 89.99
    },
    {
      id: '5',
      title: 'Machine Learning Basics',
      description: 'Introduction to machine learning algorithms, Python libraries, and practical applications.',
      category: 'Data Science',
      difficulty: 'Intermediate',
      duration: '15 hours',
      rating: 4.5,
      students: 1100,
      instructor: 'Dr. Alex Chen',
      thumbnail: '/course-thumbnails/ml.jpg',
      price: 99.99
    },
    {
      id: '6',
      title: 'Business Analytics',
      description: 'Learn to analyze business data and make data-driven decisions using modern analytics tools.',
      category: 'Business',
      difficulty: 'Intermediate',
      duration: '8 hours',
      rating: 4.4,
      students: 750,
      instructor: 'Lisa Wang',
      thumbnail: '/course-thumbnails/analytics.jpg',
      price: 69.99
    },
    {
      id: '7',
      title: 'Graphic Design Fundamentals',
      description: 'Master the principles of design, color theory, and typography with practical projects.',
      category: 'Arts',
      difficulty: 'Beginner',
      duration: '12 hours',
      rating: 4.7,
      students: 1450,
      instructor: 'David Martinez',
      thumbnail: '/course-thumbnails/design.jpg',
      price: 59.99
    },
    {
      id: '8',
      title: 'Physics for Beginners',
      description: 'Explore the fundamental concepts of physics with engaging examples and experiments.',
      category: 'Science',
      difficulty: 'Beginner',
      duration: '10 hours',
      rating: 4.6,
      students: 920,
      instructor: 'Dr. Rachel Green',
      thumbnail: '/course-thumbnails/physics.jpg',
      price: 49.99
    },
  ]

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || course.category.toLowerCase() === selectedCategory
    const matchesDifficulty = selectedDifficulty === 'all' || course.difficulty.toLowerCase() === selectedDifficulty
    
    return matchesSearch && matchesCategory && matchesDifficulty
  })

  const coursesPerPage = 6
  const totalPages = Math.ceil(filteredCourses.length / coursesPerPage)
  const startIndex = (currentPage - 1) * coursesPerPage
  const currentCourses = filteredCourses.slice(startIndex, startIndex + coursesPerPage)

  return (
    <div className="min-h-screen bg-background">
      <AuthenticatedHeader />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Explore Courses</h1>
          <p className="text-muted-foreground">
            Discover our comprehensive library of courses and start learning today
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          {/* Search Bar */}
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search courses, instructors, or topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-4 items-center">
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4" />
              <span className="text-sm font-medium">Filters:</span>
            </div>
            
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category.value} value={category.value}>
                    {category.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Select difficulty" />
              </SelectTrigger>
              <SelectContent>
                {difficulties.map((difficulty) => (
                  <SelectItem key={difficulty.value} value={difficulty.value}>
                    {difficulty.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <div className="flex items-center gap-2 ml-auto">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('grid')}
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('list')}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Results Info */}
          <div className="text-sm text-muted-foreground">
            Showing {filteredCourses.length} of {courses.length} courses
          </div>
        </div>

        {/* Course Grid/List */}
        {viewMode === 'grid' ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentCourses.map((course) => (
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
                  <CardTitle className="text-lg line-clamp-2">{course.title}</CardTitle>
                  <CardDescription className="line-clamp-2">{course.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        <span>{course.duration}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span>{course.rating}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        <span>{course.students} students</span>
                      </div>
                      <div className="font-semibold text-primary">${course.price}</div>
                    </div>
                    <Button className="w-full" asChild>
                      <Link href={`/courses/${course.id}`}>Enroll Now</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {currentCourses.map((course) => (
              <Card key={course.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex gap-6">
                    <div className="flex-shrink-0">
                      <div className="w-32 h-20 bg-muted rounded-lg flex items-center justify-center">
                        <Play className="h-8 w-8 text-muted-foreground" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <Badge variant="secondary">{course.category}</Badge>
                            <Badge variant={course.difficulty === 'Beginner' ? 'default' : course.difficulty === 'Intermediate' ? 'secondary' : 'destructive'}>
                              {course.difficulty}
                            </Badge>
                          </div>
                          <h3 className="text-lg font-semibold">{course.title}</h3>
                          <p className="text-muted-foreground mt-1">{course.description}</p>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold text-primary">${course.price}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-6 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          <span>{course.duration}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          <span>{course.rating}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Users className="h-4 w-4" />
                          <span>{course.students} students</span>
                        </div>
                        <div>Instructor: {course.instructor}</div>
                      </div>
                    </div>
                    <div className="flex-shrink-0">
                      <Button asChild>
                        <Link href={`/courses/${course.id}`}>Enroll Now</Link>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-8">
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious 
                    onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                    className={currentPage === 1 ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
                  />
                </PaginationItem>
                
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <PaginationItem key={page}>
                    <PaginationLink
                      onClick={() => setCurrentPage(page)}
                      isActive={currentPage === page}
                      className="cursor-pointer"
                    >
                      {page}
                    </PaginationLink>
                  </PaginationItem>
                ))}
                
                <PaginationItem>
                  <PaginationNext 
                    onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                    className={currentPage === totalPages ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </div>
        )}
      </div>
    </div>
  )
}