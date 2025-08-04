'use client'

import { useState } from 'react'
import { AuthenticatedHeader } from '@/components/layout/authenticated-header'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  Settings,
  Clock,
  Star,
  Users,
  BookOpen,
  FileText,
  Download,
  Brain,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import Link from 'next/link'

export default function CoursePage({ params }: { params: { id: string } }) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [currentVideo, setCurrentVideo] = useState(0)
  const [progress] = useState(45) // 45% progress

  const courseData = {
    id: params.id,
    title: 'Introduction to Data Science',
    description: 'Comprehensive introduction to data science fundamentals, including data analysis, visualization, and machine learning basics. This course covers essential tools and techniques used by data scientists in the industry.',
    category: 'Data Science',
    difficulty: 'Intermediate',
    duration: '12 hours',
    rating: 4.6,
    students: 890,
    instructor: 'Sarah Johnson',
    enrolledAt: '2024-01-15',
    progress: 45,
    objectives: [
      'Understand fundamental data science concepts and terminology',
      'Master data analysis and visualization techniques',
      'Learn to use Python libraries for data science',
      'Apply machine learning algorithms to real-world problems',
      'Build a portfolio of data science projects'
    ],
    videos: [
      {
        id: '1',
        title: 'Introduction to Data Science',
        duration: '15:30',
        description: 'Overview of data science and its applications'
      },
      {
        id: '2',
        title: 'Data Collection and Cleaning',
        duration: '22:45',
        description: 'Techniques for gathering and preparing data'
      },
      {
        id: '3',
        title: 'Exploratory Data Analysis',
        duration: '28:15',
        description: 'Understanding and visualizing data patterns'
      },
      {
        id: '4',
        title: 'Statistical Analysis',
        duration: '25:20',
        description: 'Statistical methods for data analysis'
      },
      {
        id: '5',
        title: 'Machine Learning Basics',
        duration: '35:40',
        description: 'Introduction to machine learning concepts'
      }
    ],
    materials: [
      {
        id: '1',
        title: 'Course Syllabus',
        type: 'PDF',
        size: '245 KB',
        url: '/materials/syllabus.pdf'
      },
      {
        id: '2',
        title: 'Lecture Notes - Week 1',
        type: 'PDF',
        size: '1.2 MB',
        url: '/materials/week1-notes.pdf'
      },
      {
        id: '3',
        title: 'Python Cheat Sheet',
        type: 'PDF',
        size: '890 KB',
        url: '/materials/python-cheatsheet.pdf'
      },
      {
        id: '4',
        title: 'Dataset Examples',
        type: 'ZIP',
        size: '5.4 MB',
        url: '/materials/datasets.zip'
      },
      {
        id: '5',
        title: 'Additional Resources',
        type: 'PDF',
        size: '2.1 MB',
        url: '/materials/resources.pdf'
      }
    ]
  }

  const handleVideoSelect = (index: number) => {
    setCurrentVideo(index)
    setIsPlaying(true)
  }

  const handlePreviousVideo = () => {
    if (currentVideo > 0) {
      setCurrentVideo(currentVideo - 1)
      setIsPlaying(true)
    }
  }

  const handleNextVideo = () => {
    if (currentVideo < courseData.videos.length - 1) {
      setCurrentVideo(currentVideo + 1)
      setIsPlaying(true)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <AuthenticatedHeader />
      
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb Navigation */}
        <Breadcrumb className="mb-6">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/dashboard">Dashboard</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/my-courses">My Courses</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{courseData.title}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Video Player */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-xl">{courseData.videos[currentVideo].title}</CardTitle>
                    <CardDescription>{courseData.videos[currentVideo].description}</CardDescription>
                  </div>
                  <Badge variant={courseData.difficulty === 'Beginner' ? 'default' : courseData.difficulty === 'Intermediate' ? 'secondary' : 'destructive'}>
                    {courseData.difficulty}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                {/* Video Player Placeholder */}
                <div className="relative aspect-video bg-black rounded-lg overflow-hidden mb-4">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center text-white">
                      <Play className="h-16 w-16 mx-auto mb-2" />
                      <p className="text-lg font-medium">Video Player</p>
                      <p className="text-sm opacity-75">{courseData.videos[currentVideo].title}</p>
                    </div>
                  </div>
                  
                  {/* Video Controls */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                    <div className="flex items-center justify-between text-white">
                      <div className="flex items-center gap-4">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setIsPlaying(!isPlaying)}
                          className="text-white hover:text-white hover:bg-white/20"
                        >
                          {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setIsMuted(!isMuted)}
                          className="text-white hover:text-white hover:bg-white/20"
                        >
                          {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                        </Button>
                        <span className="text-sm">{courseData.videos[currentVideo].duration}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-white hover:text-white hover:bg-white/20"
                        >
                          <Settings className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-white hover:text-white hover:bg-white/20"
                        >
                          <Maximize className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    <Progress value={progress} className="h-1 mt-2" />
                  </div>
                </div>

                {/* Video Navigation */}
                <div className="flex items-center justify-between">
                  <Button
                    variant="outline"
                    onClick={handlePreviousVideo}
                    disabled={currentVideo === 0}
                  >
                    <ChevronLeft className="h-4 w-4 mr-2" />
                    Previous
                  </Button>
                  <span className="text-sm text-muted-foreground">
                    {currentVideo + 1} of {courseData.videos.length}
                  </span>
                  <Button
                    variant="outline"
                    onClick={handleNextVideo}
                    disabled={currentVideo === courseData.videos.length - 1}
                  >
                    Next
                    <ChevronRight className="h-4 w-4 ml-2" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Course Content */}
            <Card>
              <CardHeader>
                <CardTitle>Course Content</CardTitle>
                <CardDescription>
                  {courseData.videos.length} videos • {courseData.duration} total duration
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {courseData.videos.map((video, index) => (
                    <div
                      key={video.id}
                      className={`flex items-center justify-between p-3 rounded-lg border cursor-pointer transition-colors ${
                        index === currentVideo ? 'bg-primary/10 border-primary' : 'hover:bg-muted/50'
                      }`}
                      onClick={() => handleVideoSelect(index)}
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex-shrink-0">
                          {index === currentVideo ? (
                            <Play className="h-4 w-4 text-primary" />
                          ) : (
                            <div className="h-4 w-4 border border-muted-foreground rounded" />
                          )}
                        </div>
                        <div>
                          <div className="font-medium">{video.title}</div>
                          <div className="text-sm text-muted-foreground">{video.description}</div>
                        </div>
                      </div>
                      <div className="text-sm text-muted-foreground">{video.duration}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Course Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Course Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Instructor</span>
                  <span className="font-medium">{courseData.instructor}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Duration</span>
                  <span className="font-medium">{courseData.duration}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Students</span>
                  <span className="font-medium">{courseData.students}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Rating</span>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">{courseData.rating}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Progress</span>
                  <span className="font-medium">{courseData.progress}%</span>
                </div>
                <Progress value={courseData.progress} className="h-2" />
              </CardContent>
            </Card>

            {/* Course Materials */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Course Materials</CardTitle>
                <CardDescription>
                  Downloadable resources for this course
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {courseData.materials.map((material) => (
                    <div key={material.id} className="flex items-center justify-between p-2 rounded-lg border">
                      <div className="flex items-center gap-3">
                        <FileText className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <div className="font-medium text-sm">{material.title}</div>
                          <div className="text-xs text-muted-foreground">{material.type} • {material.size}</div>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm">
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Course Description */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Course Description</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  {courseData.description}
                </p>
                <div>
                  <h4 className="font-medium mb-2">Learning Objectives:</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    {courseData.objectives.map((objective, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="text-primary">•</span>
                        <span>{objective}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Take Quiz Button */}
            <Button className="w-full" size="lg" asChild>
              <Link href={`/courses/${courseData.id}/quiz`}>
                <Brain className="h-4 w-4 mr-2" />
                Take Quiz
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}