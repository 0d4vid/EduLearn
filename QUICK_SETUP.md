# 🚀 Quick Setup Guide

## Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Set up environment**
   ```bash
   # .env file is already created with:
   # DATABASE_URL="file:./db/custom.db"
   # NEXTAUTH_URL="http://localhost:3000"
   # NEXTAUTH_SECRET="edulearn-secret-key-123456789"
   ```

3. **Set up database**
   ```bash
   npm run db:generate
   npm run db:push
   npm run db:seed
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

## Access the Application

- **Main App**: http://localhost:3000
- **API Health**: http://localhost:3000/api/health

## Test Authentication

### Demo Mode (Recommended)
```bash
curl -X POST http://localhost:3000/api/auth/demo \
  -H "Content-Type: application/json" \
  -d '{"email": "student@example.com", "name": "Demo Student"}'
```

### Test Credentials
- **Email**: student@example.com
- **Password**: password123

## Key Features to Test

1. **Landing Page** - http://localhost:3000
2. **Course Catalog** - http://localhost:3000/explore
3. **Resource Library** - http://localhost:3000/library
4. **Dashboard** - http://localhost:3000/dashboard (requires auth)
5. **Login/Signup** - http://localhost:3000/login, http://localhost:3000/signup

## Sample Data

The database includes:
- 3 users (student, instructor, admin)
- 4 courses with materials
- 2 quizzes with questions
- 5 resources
- Enrollments and progress records

## Troubleshooting

- **Server not starting**: Check `dev.log` for errors
- **Authentication issues**: Try demo mode first
- **Database errors**: Run `npm run db:push` again

## Next Steps

1. Browse the platform features
2. Test authentication with demo mode
3. Explore course catalog and individual courses
4. Check out the resource library
5. Customize the UI as needed

---

**Note**: The platform is ready for development and testing! 🎉