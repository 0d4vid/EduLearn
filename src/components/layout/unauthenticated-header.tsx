'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { BookOpen, Search, Info } from 'lucide-react'

export function UnauthenticatedHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <BookOpen className="h-8 w-8 text-primary" />
          <span className="text-xl font-bold text-primary">EduLearn</span>
        </div>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center space-x-6">
          <Link
            href="/"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            Home
          </Link>
          <Link
            href="/explore"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            <Search className="inline-block h-4 w-4 mr-1" />
            Explore
          </Link>
          <Link
            href="/about"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            <Info className="inline-block h-4 w-4 mr-1" />
            About
          </Link>
        </nav>

        {/* Mobile Navigation */}
        <nav className="md:hidden flex items-center space-x-4">
          <Link
            href="/"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            Home
          </Link>
          <Link
            href="/explore"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            Explore
          </Link>
        </nav>

        {/* Login Button */}
        <Button asChild>
          <Link href="/login">Login</Link>
        </Button>
      </div>
    </header>
  )
}