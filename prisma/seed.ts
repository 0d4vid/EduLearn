import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create sample users
  const student = await prisma.user.create({
    data: {
      email: 'student@example.com',
      name: 'John Student',
      role: 'STUDENT',
    },
  });

  const instructor = await prisma.user.create({
    data: {
      email: 'instructor@example.com',
      name: 'Jane Instructor',
      role: 'INSTRUCTOR',
    },
  });

  const admin = await prisma.user.create({
    data: {
      email: 'admin@example.com',
      name: 'Admin User',
      role: 'ADMIN',
    },
  });

  console.log('✅ Users created');

  // Create sample courses
  const courses = await Promise.all([
    prisma.course.create({
      data: {
        title: 'Introduction to Web Development',
        description: 'Learn the fundamentals of HTML, CSS, and JavaScript to build modern web applications.',
        category: 'Web Development',
        duration: 480, // 8 hours
        difficulty: 'BEGINNER',
        thumbnail: '/course-thumbnails/web-dev.jpg',
      },
    }),
    prisma.course.create({
      data: {
        title: 'Advanced React Patterns',
        description: 'Master advanced React concepts including hooks, context, and performance optimization.',
        category: 'Frontend',
        duration: 360, // 6 hours
        difficulty: 'INTERMEDIATE',
        thumbnail: '/course-thumbnails/react-advanced.jpg',
      },
    }),
    prisma.course.create({
      data: {
        title: 'Database Design with Prisma',
        description: 'Learn how to design and implement efficient databases using Prisma ORM.',
        category: 'Backend',
        duration: 300, // 5 hours
        difficulty: 'INTERMEDIATE',
        thumbnail: '/course-thumbnails/prisma-db.jpg',
      },
    }),
    prisma.course.create({
      data: {
        title: 'Machine Learning Fundamentals',
        description: 'Introduction to machine learning concepts and practical implementations.',
        category: 'Data Science',
        duration: 600, // 10 hours
        difficulty: 'ADVANCED',
        thumbnail: '/course-thumbnails/ml-fundamentals.jpg',
      },
    }),
  ]);

  console.log('✅ Courses created');

  // Create sample course materials
  const materials = await Promise.all([
    // Materials for Web Development course
    prisma.courseMaterial.create({
      data: {
        courseId: courses[0].id,
        title: 'HTML Basics',
        type: 'VIDEO',
        url: '/materials/html-basics.mp4',
        order: 1,
      },
    }),
    prisma.courseMaterial.create({
      data: {
        courseId: courses[0].id,
        title: 'CSS Styling Guide',
        type: 'PDF',
        url: '/materials/css-guide.pdf',
        order: 2,
      },
    }),
    prisma.courseMaterial.create({
      data: {
        courseId: courses[0].id,
        title: 'JavaScript Fundamentals',
        type: 'VIDEO',
        url: '/materials/js-fundamentals.mp4',
        order: 3,
      },
    }),

    // Materials for React course
    prisma.courseMaterial.create({
      data: {
        courseId: courses[1].id,
        title: 'React Hooks Deep Dive',
        type: 'VIDEO',
        url: '/materials/react-hooks.mp4',
        order: 1,
      },
    }),
    prisma.courseMaterial.create({
      data: {
        courseId: courses[1].id,
        title: 'State Management Patterns',
        type: 'DOCUMENT',
        url: '/materials/state-management.md',
        order: 2,
      },
    }),
  ]);

  console.log('✅ Course materials created');

  // Create sample quizzes
  const quizzes = await Promise.all([
    prisma.quiz.create({
      data: {
        title: 'Web Development Basics Quiz',
        description: 'Test your knowledge of HTML, CSS, and JavaScript fundamentals.',
        courseId: courses[0].id,
        timeLimit: 30, // 30 minutes
      },
    }),
    prisma.quiz.create({
      data: {
        title: 'React Concepts Quiz',
        description: 'Assess your understanding of React patterns and best practices.',
        courseId: courses[1].id,
        timeLimit: 45, // 45 minutes
      },
    }),
  ]);

  console.log('✅ Quizzes created');

  // Create sample questions and options
  const questions = await Promise.all([
    // Questions for Web Development quiz
    prisma.question.create({
      data: {
        quizId: quizzes[0].id,
        text: 'What does HTML stand for?',
        order: 1,
        options: {
          create: [
            { text: 'Hyper Text Markup Language', isCorrect: true, order: 1 },
            { text: 'High Tech Modern Language', isCorrect: false, order: 2 },
            { text: 'Home Tool Markup Language', isCorrect: false, order: 3 },
            { text: 'Hyperlink and Text Markup Language', isCorrect: false, order: 4 },
          ],
        },
      },
    }),
    prisma.question.create({
      data: {
        quizId: quizzes[0].id,
        text: 'Which CSS property is used to change the text color?',
        order: 2,
        options: {
          create: [
            { text: 'font-color', isCorrect: false, order: 1 },
            { text: 'text-color', isCorrect: false, order: 2 },
            { text: 'color', isCorrect: true, order: 3 },
            { text: 'text-style', isCorrect: false, order: 4 },
          ],
        },
      },
    }),

    // Questions for React quiz
    prisma.question.create({
      data: {
        quizId: quizzes[1].id,
        text: 'What is a React Hook?',
        order: 1,
        options: {
          create: [
            { text: 'A function that lets you use state and other React features', isCorrect: true, order: 1 },
            { text: 'A component lifecycle method', isCorrect: false, order: 2 },
            { text: 'A routing mechanism', isCorrect: false, order: 3 },
            { text: 'A state management library', isCorrect: false, order: 4 },
          ],
        },
      },
    }),
  ]);

  console.log('✅ Questions and options created');

  // Create sample resources
  const resources = await Promise.all([
    prisma.resource.create({
      data: {
        title: 'Web Development Roadmap',
        type: 'PDF',
        url: '/resources/web-dev-roadmap.pdf',
        category: 'Roadmaps',
        size: 2048576, // 2MB
      },
    }),
    prisma.resource.create({
      data: {
        title: 'JavaScript Best Practices',
        type: 'VIDEO',
        url: '/resources/js-best-practices.mp4',
        category: 'Tutorials',
        duration: 45, // 45 minutes
      },
    }),
    prisma.resource.create({
      data: {
        title: 'React Cheatsheet',
        type: 'PDF',
        url: '/resources/react-cheatsheet.pdf',
        category: 'Reference',
        size: 1048576, // 1MB
      },
    }),
    prisma.resource.create({
      data: {
        title: 'Database Design Principles',
        type: 'DOCUMENT',
        url: '/resources/db-design-principles.md',
        category: 'Guides',
      },
    }),
    prisma.resource.create({
      data: {
        title: 'UI/UX Design Guidelines',
        type: 'PDF',
        url: '/resources/ui-ux-guidelines.pdf',
        category: 'Design',
        size: 3145728, // 3MB
      },
    }),
  ]);

  console.log('✅ Resources created');

  // Create sample enrollments
  const enrollments = await Promise.all([
    prisma.enrollment.create({
      data: {
        userId: student.id,
        courseId: courses[0].id,
      },
    }),
    prisma.enrollment.create({
      data: {
        userId: student.id,
        courseId: courses[1].id,
      },
    }),
  ]);

  console.log('✅ Enrollments created');

  // Create sample progress
  const progress = await Promise.all([
    prisma.progress.create({
      data: {
        userId: student.id,
        courseId: courses[0].id,
        progress: 65.5, // 65.5% complete
        completed: false,
      },
    }),
    prisma.progress.create({
      data: {
        userId: student.id,
        courseId: courses[1].id,
        progress: 30.0, // 30% complete
        completed: false,
      },
    }),
  ]);

  console.log('✅ Progress records created');

  // Create sample quiz results
  const quizResults = await Promise.all([
    prisma.quizResult.create({
      data: {
        userId: student.id,
        quizId: quizzes[0].id,
        score: 85.0, // 85%
        completed: true,
        completedAt: new Date(),
      },
    }),
  ]);

  console.log('✅ Quiz results created');

  console.log('🎉 Database seeded successfully!');
  console.log('\n📊 Sample Data Summary:');
  console.log(`- Users: ${3} (1 student, 1 instructor, 1 admin)`);
  console.log(`- Courses: ${courses.length}`);
  console.log(`- Course Materials: ${materials.length}`);
  console.log(`- Quizzes: ${quizzes.length}`);
  console.log(`- Questions: ${questions.length}`);
  console.log(`- Resources: ${resources.length}`);
  console.log(`- Enrollments: ${enrollments.length}`);
  console.log(`- Progress Records: ${progress.length}`);
  console.log(`- Quiz Results: ${quizResults.length}`);
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });