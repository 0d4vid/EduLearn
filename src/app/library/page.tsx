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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Search,
  Download,
  Play,
  FileText,
  Video,
  Clock,
  Filter,
  BookOpen,
  ExternalLink,
} from 'lucide-react'

export default function LibraryPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedCourse, setSelectedCourse] = useState('all')

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'technology', label: 'Technology' },
    { value: 'business', label: 'Business' },
    { value: 'arts', label: 'Arts' },
    { value: 'science', label: 'Science' },
    { value: 'data-science', label: 'Data Science' },
    { value: 'mathematics', label: 'Mathematics' },
  ]

  const courses = [
    { value: 'all', label: 'All Courses' },
    { value: 'programming', label: 'Introduction to Programming' },
    { value: 'data-science', label: 'Data Science Fundamentals' },
    { value: 'marketing', label: 'Digital Marketing Strategy' },
    { value: 'javascript', label: 'Advanced JavaScript' },
  ]

  const pdfResources = [
    {
      id: '1',
      title: 'Complete Python Programming Guide',
      course: 'Introduction to Programming',
      category: 'Technology',
      size: '2.4 MB',
      uploadDate: '2024-01-15',
      downloads: 1250,
      url: '/resources/python-guide.pdf'
    },
    {
      id: '2',
      title: 'Data Science Cheat Sheet',
      course: 'Data Science Fundamentals',
      category: 'Data Science',
      size: '890 KB',
      uploadDate: '2024-01-20',
      downloads: 890,
      url: '/resources/data-science-cheatsheet.pdf'
    },
    {
      id: '3',
      title: 'Marketing Strategy Template',
      course: 'Digital Marketing Strategy',
      category: 'Business',
      size: '1.2 MB',
      uploadDate: '2024-01-25',
      downloads: 650,
      url: '/resources/marketing-template.pdf'
    },
    {
      id: '4',
      title: 'JavaScript ES6+ Reference',
      course: 'Advanced JavaScript',
      category: 'Technology',
      size: '3.1 MB',
      uploadDate: '2024-02-01',
      downloads: 1100,
      url: '/resources/javascript-reference.pdf'
    },
    {
      id: '5',
      title: 'Statistical Analysis Handbook',
      course: 'Data Science Fundamentals',
      category: 'Data Science',
      size: '4.5 MB',
      uploadDate: '2024-02-05',
      downloads: 750,
      url: '/resources/statistics-handbook.pdf'
    },
    {
      id: '6',
      title: 'Business Case Studies',
      course: 'Digital Marketing Strategy',
      category: 'Business',
      size: '5.2 MB',
      uploadDate: '2024-02-10',
      downloads: 420,
      url: '/resources/case-studies.pdf'
    },
  ]

  const videoResources = [
    {
      id: '1',
      title: 'Python Basics Tutorial',
      course: 'Introduction to Programming',
      category: 'Technology',
      duration: '15:30',
      uploadDate: '2024-01-15',
      views: 3200,
      url: '/resources/python-basics.mp4'
    },
    {
      id: '2',
      title: 'Data Visualization Techniques',
      course: 'Data Science Fundamentals',
      category: 'Data Science',
      duration: '22:45',
      uploadDate: '2024-01-20',
      views: 2100,
      url: '/resources/data-visualization.mp4'
    },
    {
      id: '3',
      title: 'Social Media Marketing Tips',
      course: 'Digital Marketing Strategy',
      category: 'Business',
      duration: '18:20',
      uploadDate: '2024-01-25',
      views: 1800,
      url: '/resources/social-media-tips.mp4'
    },
    {
      id: '4',
      title: 'Advanced JavaScript Concepts',
      course: 'Advanced JavaScript',
      category: 'Technology',
      duration: '28:15',
      uploadDate: '2024-02-01',
      views: 2800,
      url: '/resources/advanced-js.mp4'
    },
    {
      id: '5',
      title: 'Machine Learning Introduction',
      course: 'Data Science Fundamentals',
      category: 'Data Science',
      duration: '35:40',
      uploadDate: '2024-02-05',
      views: 3500,
      url: '/resources/ml-intro.mp4'
    },
    {
      id: '6',
      title: 'Mathematics for Data Science',
      course: 'Data Science Fundamentals',
      category: 'Mathematics',
      duration: '42:10',
      uploadDate: '2024-02-10',
      views: 1500,
      url: '/resources/math-for-ds.mp4'
    },
  ]

  const filterResources = (resources: any[]) => {
    return resources.filter(resource => {
      const matchesSearch = resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           resource.course.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesCategory = selectedCategory === 'all' || resource.category.toLowerCase() === selectedCategory
      const matchesCourse = selectedCourse === 'all' || resource.course.toLowerCase().includes(selectedCourse)
      
      return matchesSearch && matchesCategory && matchesCourse
    })
  }

  const filteredPdfResources = filterResources(pdfResources)
  const filteredVideoResources = filterResources(videoResources)

  const handleDownload = (url: string, title: string) => {
    // In a real application, this would trigger an actual download
    console.log(`Downloading ${title} from ${url}`)
    // window.open(url, '_blank')
  }

  const handlePlay = (url: string, title: string) => {
    // In a real application, this would open a video player
    console.log(`Playing ${title} from ${url}`)
    // window.open(url, '_blank')
  }

  return (
    <div className="min-h-screen bg-background">
      <AuthenticatedHeader />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Resource Library</h1>
          <p className="text-muted-foreground">
            Access all your learning materials in one place
          </p>
        </div>

        {/* Search and Filters */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Filter className="h-5 w-5" />
              Search & Filter
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search resources..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger>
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

              <Select value={selectedCourse} onValueChange={setSelectedCourse}>
                <SelectTrigger>
                  <SelectValue placeholder="Select course" />
                </SelectTrigger>
                <SelectContent>
                  {courses.map((course) => (
                    <SelectItem key={course.value} value={course.value}>
                      {course.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>{filteredPdfResources.length + filteredVideoResources.length} resources found</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Resource Tabs */}
        <Tabs defaultValue="pdfs" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="pdfs" className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              PDF Library ({filteredPdfResources.length})
            </TabsTrigger>
            <TabsTrigger value="videos" className="flex items-center gap-2">
              <Video className="h-4 w-4" />
              Video Library ({filteredVideoResources.length})
            </TabsTrigger>
          </TabsList>

          {/* PDF Library */}
          <TabsContent value="pdfs">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  PDF Documents
                </CardTitle>
                <CardDescription>
                  Downloadable PDF resources and documents
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Document Name</TableHead>
                        <TableHead>Associated Course</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead>Size</TableHead>
                        <TableHead>Downloads</TableHead>
                        <TableHead>Upload Date</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredPdfResources.map((pdf) => (
                        <TableRow key={pdf.id}>
                          <TableCell className="font-medium">{pdf.title}</TableCell>
                          <TableCell>{pdf.course}</TableCell>
                          <TableCell>
                            <Badge variant="secondary">{pdf.category}</Badge>
                          </TableCell>
                          <TableCell>{pdf.size}</TableCell>
                          <TableCell>{pdf.downloads.toLocaleString()}</TableCell>
                          <TableCell>{pdf.uploadDate}</TableCell>
                          <TableCell className="text-right">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleDownload(pdf.url, pdf.title)}
                            >
                              <Download className="h-4 w-4 mr-2" />
                              Download
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
                
                {filteredPdfResources.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>No PDF documents found matching your criteria.</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Video Library */}
          <TabsContent value="videos">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Video className="h-5 w-5" />
                  Video Resources
                </CardTitle>
                <CardDescription>
                  Educational videos and tutorials
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Title</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead>Associated Course</TableHead>
                        <TableHead>Duration</TableHead>
                        <TableHead>Views</TableHead>
                        <TableHead>Upload Date</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredVideoResources.map((video) => (
                        <TableRow key={video.id}>
                          <TableCell className="font-medium">{video.title}</TableCell>
                          <TableCell>
                            <Badge variant="secondary">{video.category}</Badge>
                          </TableCell>
                          <TableCell>{video.course}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              <span>{video.duration}</span>
                            </div>
                          </TableCell>
                          <TableCell>{video.views.toLocaleString()}</TableCell>
                          <TableCell>{video.uploadDate}</TableCell>
                          <TableCell className="text-right">
                            <div className="flex gap-2 justify-end">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handlePlay(video.url, video.title)}
                              >
                                <Play className="h-4 w-4 mr-2" />
                                Play
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleDownload(video.url, video.title)}
                              >
                                <Download className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
                
                {filteredVideoResources.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    <Video className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>No video resources found matching your criteria.</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Quick Stats */}
        <div className="grid md:grid-cols-4 gap-4 mt-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-blue-600" />
                <span className="text-2xl font-bold">{pdfResources.length}</span>
              </div>
              <p className="text-sm text-muted-foreground">Total PDFs</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-2">
                <Video className="h-4 w-4 text-green-600" />
                <span className="text-2xl font-bold">{videoResources.length}</span>
              </div>
              <p className="text-sm text-muted-foreground">Total Videos</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-2">
                <Download className="h-4 w-4 text-purple-600" />
                <span className="text-2xl font-bold">
                  {pdfResources.reduce((sum, pdf) => sum + pdf.downloads, 0).toLocaleString()}
                </span>
              </div>
              <p className="text-sm text-muted-foreground">Total Downloads</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-2">
                <Play className="h-4 w-4 text-orange-600" />
                <span className="text-2xl font-bold">
                  {videoResources.reduce((sum, video) => sum + video.views, 0).toLocaleString()}
                </span>
              </div>
              <p className="text-sm text-muted-foreground">Total Views</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}