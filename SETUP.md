# 🚀 EduLearn E-Learning Platform - Local Setup Guide

This guide will help you set up the EduLearn e-learning platform on your local machine.

## 📋 Prerequisites

Before you begin, make sure you have the following installed:

- **Node.js** (v18 or higher) - [Download Node.js](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn** (optional)
- **Git** - [Download Git](https://git-scm.com/)
- **VS Code** (recommended) or your preferred code editor

## 🛠️ Installation Steps

### 1. Clone the Repository

```bash
git clone <repository-url>
cd my-project
```

### 2. Install Dependencies

```bash
npm install
```

This will install all the required packages including:
- Next.js 15 with React 19
- TypeScript
- Tailwind CSS
- Prisma ORM
- NextAuth.js
- shadcn/ui components
- And many other dependencies

### 3. Set Up Environment Variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

If `.env.example` doesn't exist, create a `.env` file with the following content:

```env
# Database
DATABASE_URL="file:./db/custom.db"

# NextAuth.js
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"

# Optional: Add your own secret
# Generate a random secret: openssl rand -base64 32
```

### 4. Set Up the Database

#### Initialize Prisma

```bash
# Generate Prisma client
npm run db:generate

# Push the schema to the database
npm run db:push
```

This will:
- Create the SQLite database file at `db/custom.db`
- Generate the Prisma client
- Create all the necessary tables based on the schema

#### Verify Database Setup

You should see a `custom.db` file in the `db/` directory and a `prisma/migrations` folder.

#### Add Sample Data (Optional but Recommended)

```bash
# Seed the database with sample data
npm run db:seed
```

This will create:
- 3 sample users (student, instructor, admin)
- 4 sample courses
- Sample course materials, quizzes, and resources
- Sample enrollments and progress records

### 5. Start the Development Server

```bash
npm run dev
```

The development server will start on `http://localhost:3000`.

## 🌐 Accessing the Application

Once the server is running, you can access:

- **Main Application**: http://localhost:3000
- **API Health Check**: http://localhost:3000/api/health

## 🔐 Authentication Setup

The platform uses NextAuth.js for authentication. Currently, there are two ways to use the application:

### Option 1: Demo Mode (Recommended for Testing)

The platform includes a demo authentication endpoint that doesn't require real authentication:

```bash
# Test demo authentication
curl -X POST http://localhost:3000/api/auth/demo \
  -H "Content-Type: application/json" \
  -d '{"email": "student@example.com", "name": "Demo Student"}'
```

This will create a session and allow you to access authenticated features.

### Option 2: Full Authentication Setup

If you want to use the full authentication system, you'll need to:

1. **Install additional dependencies** (already included in package.json):
   ```bash
   npm install @next-auth/prisma-adapter bcryptjs
   ```

2. **Use the test credentials**:
   - **Student**: student@example.com / password123
   - **Instructor**: instructor@example.com / password123
   - **Admin**: admin@example.com / password123

3. **Note**: The authentication system is set up with demo credentials for testing purposes. In production, you should implement proper password hashing and security measures.

## 🗄️ Database Schema Overview

The platform uses the following main entities:

### Users
- **Students**: Main users who take courses
- **Instructors**: Users who can create courses
- **Admins**: Users with administrative privileges

### Courses
- Course information with categories and difficulty levels
- Course materials (videos, PDFs, documents, links)
- Progress tracking for enrolled students

### Quizzes & Assessments
- Quiz creation with questions and multiple-choice options
- Quiz results and scoring
- Progress tracking

### Resources
- Learning resources (PDFs, videos, documents, images)
- Categorized and searchable

## 🔧 Development Workflow

### Making Changes

1. **Code Changes**: Edit files in the `src/` directory
2. **Database Schema Changes**: 
   - Edit `prisma/schema.prisma`
   - Run `npm run db:push` to apply changes
3. **Testing**: The development server automatically restarts on changes

### Useful Commands

```bash
# Development
npm run dev          # Start development server
npm run lint         # Run ESLint

# Database
npm run db:push      # Push schema changes to database
npm run db:generate  # Generate Prisma client
npm run db:migrate   # Create and apply migrations
npm run db:reset     # Reset the database
npm run db:seed      # Seed database with sample data

# Production
npm run build        # Build for production
npm start           # Start production server
```

## 🎨 Available Features

### Authentication
- User registration and login
- Role-based access control
- Session management with NextAuth.js

### Course Management
- Course browsing and catalog
- Course enrollment
- Progress tracking
- Material access

### Quiz System
- Interactive quizzes
- Real-time scoring
- Progress tracking

### Resource Library
- Categorized learning resources
- Search functionality
- Multiple resource types

## 🐛 Troubleshooting

### Common Issues

#### 1. Database Connection Errors
```bash
# Solution: Check your .env file
DATABASE_URL="file:./db/custom.db"
```

#### 2. Prisma Client Generation Issues
```bash
# Solution: Regenerate Prisma client
npm run db:generate
```

#### 3. Authentication Issues
If you encounter NextAuth authentication errors:

```bash
# Solution 1: Use demo mode
# The platform includes demo authentication endpoints

# Solution 2: Check dependencies
npm install @next-auth/prisma-adapter bcryptjs

# Solution 3: Restart the development server
# Stop the server (Ctrl+C) and run:
npm run dev
```

#### 4. Port Already in Use
```bash
# Solution: Kill process on port 3000
lsof -ti:3000 | xargs kill -9
```

#### 5. Missing Dependencies
```bash
# Solution: Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### Development Server Logs

The development server logs are saved to `dev.log`. You can check them for debugging:

```bash
tail -f dev.log
```

## 🚀 Deployment

### Building for Production

```bash
npm run build
npm start
```

### Environment Variables for Production

Make sure to set these environment variables in your production environment:

```env
DATABASE_URL="your-production-database-url"
NEXTAUTH_URL="your-production-url"
NEXTAUTH_SECRET="your-production-secret"
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

If you encounter any issues during setup:

1. Check the troubleshooting section above
2. Review the development server logs (`dev.log`)
3. Ensure all dependencies are properly installed
4. Verify your environment variables

## 🎯 Sample Data for Testing

The database seed creates the following test data:

### Users
- **student@example.com** - Student user
- **instructor@example.com** - Instructor user  
- **admin@example.com** - Admin user

### Courses
- Introduction to Web Development (Beginner)
- Advanced React Patterns (Intermediate)
- Database Design with Prisma (Intermediate)
- Machine Learning Fundamentals (Advanced)

### Test Credentials
For testing authentication, use:
- **Email**: student@example.com
- **Password**: password123

## 📱 Testing the Application

### Main Pages to Test
- **Landing Page**: http://localhost:3000
- **Login**: http://localhost:3000/login
- **Signup**: http://localhost:3000/signup
- **Dashboard**: http://localhost:3000/dashboard (requires authentication)
- **Course Catalog**: http://localhost:3000/explore
- **Resource Library**: http://localhost:3000/library
- **Account**: http://localhost:3000/account (requires authentication)

### API Endpoints to Test
- **Health Check**: http://localhost:3000/api/health
- **Courses API**: http://localhost:3000/api/courses
- **Resources API**: http://localhost:3000/api/resources
- **Demo Auth**: http://localhost:3000/api/auth/demo

## 🎯 Next Steps

Once you have the platform running locally:

1. **Explore the Features**: Navigate through different pages and test functionality
2. **Test Authentication**: Try the demo authentication or use test credentials
3. **Browse Courses**: Check out the course catalog and individual course pages
4. **Take Quizzes**: Test the quiz functionality
5. **View Resources**: Explore the resource library
6. **Customize the UI**: Modify the components to match your branding
7. **Extend Functionality**: Add new features based on your requirements

---

Happy coding! 🎉