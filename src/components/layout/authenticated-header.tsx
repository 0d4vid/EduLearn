'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Badge } from '@/components/ui/badge'
import {
  BookOpen,
  Home,
  Search,
  Library,
  Bell,
  User,
  Settings,
  LogOut,
  BookMarked,
} from 'lucide-react'

export function AuthenticatedHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <BookOpen className="h-8 w-8 text-primary" />
          <span className="text-xl font-bold text-primary">LearnHub</span>
        </div>

        {/* Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-6">
          <Link
            href="/dashboard"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary flex items-center gap-1"
          >
            <Home className="h-4 w-4" />
            Dashboard
          </Link>
          <Link
            href="/my-courses"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary flex items-center gap-1"
          >
            <BookMarked className="h-4 w-4" />
            My Courses
          </Link>
          <Link
            href="/explore"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary flex items-center gap-1"
          >
            <Search className="h-4 w-4" />
            Explore
          </Link>
          <Link
            href="/library"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary flex items-center gap-1"
          >
            <Library className="h-4 w-4" />
            Library
          </Link>
        </nav>

        {/* Global Search Bar */}
        <div className="hidden md:flex flex-1 max-w-sm mx-8">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search courses, videos, PDFs..."
              className="pl-10 pr-4"
            />
          </div>
        </div>

        {/* Right Side Actions */}
        <div className="flex items-center space-x-4">
          {/* Notifications */}
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="h-5 w-5" />
            <Badge variant="destructive" className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 text-xs">
              3
            </Badge>
            <span className="sr-only">Notifications</span>
          </Button>

          {/* User Profile Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                <Avatar className="h-8 w-8">
                  <AvatarImage src="/avatars/01.png" alt="User" />
                  <AvatarFallback>SJ</AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end" forceMount>
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium leading-none">Sarah Johnson</p>
                  <p className="text-xs leading-none text-muted-foreground">
                    sarah.johnson@example.com
                  </p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/profile">
                  <User className="mr-2 h-4 w-4" />
                  <span>Profile</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/settings">
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Settings</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/account">
                  <span>Account</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <LogOut className="mr-2 h-4 w-4" />
                <span>Log out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="md:hidden border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container px-4 py-2">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search courses..."
              className="pl-10 pr-4"
            />
          </div>
        </div>
        <nav className="flex items-center justify-around py-2">
          <Link
            href="/dashboard"
            className="flex flex-col items-center space-y-1 text-xs text-muted-foreground hover:text-primary"
          >
            <Home className="h-5 w-5" />
            <span>Home</span>
          </Link>
          <Link
            href="/my-courses"
            className="flex flex-col items-center space-y-1 text-xs text-muted-foreground hover:text-primary"
          >
            <BookMarked className="h-5 w-5" />
            <span>Courses</span>
          </Link>
          <Link
            href="/explore"
            className="flex flex-col items-center space-y-1 text-xs text-muted-foreground hover:text-primary"
          >
            <Search className="h-5 w-5" />
            <span>Explore</span>
          </Link>
          <Link
            href="/library"
            className="flex flex-col items-center space-y-1 text-xs text-muted-foreground hover:text-primary"
          >
            <Library className="h-5 w-5" />
            <span>Library</span>
          </Link>
        </nav>
      </div>
    </header>
  )
}