const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  // Replace these placeholders with your real data when you are ready.
  await prisma.socialLink.deleteMany();
  await prisma.lifeUpdate.deleteMany();
  await prisma.interest.deleteMany();
  await prisma.project.deleteMany();
  await prisma.timelineMilestone.deleteMany();
  await prisma.profile.deleteMany();

  await prisma.profile.create({
    data: {
      name: "Joy XU",
      // TODO: Replace name/intros with your own final wording.
      shortIntro:
        "Final-year Computer Science student at UNSW who loves turning curious ideas into products people enjoy using.",
      slogan: "Code with heart. Build with joy. Learn on purpose.",
      aboutWhoIAm:
        "I am a builder who gets excited by hard technical puzzles and human-centered product details. I like systems thinking, clear communication, and writing code that stays readable even after a busy semester.",
      aboutCare:
        "I care about technology that gives people momentum: tools that reduce friction, apps that make daily life lighter, and products that feel respectful of users' time and attention.",
      aboutBuilding:
        "I am building toward a career where I can ship meaningful software, grow as an engineer, and keep exploring the intersection of product craft, backend architecture, and playful digital experiences.",
    },
  });

  await prisma.timelineMilestone.createMany({
    data: [
      {
        dateLabel: "2022",
        title: "Started My UNSW CS Journey",
        category: "Main Quest",
        description: "Unlocked my first serious path into software engineering and academic problem solving.",
        badge: "Quest Accepted",
        level: 1,
        unlocked: true,
        sortOrder: 1,
      },
      {
        dateLabel: "2023",
        title: "Built My First Full-stack Team Project",
        category: "Co-op Mission",
        description: "Worked with classmates to design APIs, connect frontend flows, and ship under deadlines.",
        badge: "Team Player",
        level: 2,
        unlocked: true,
        sortOrder: 2,
      },
      {
        dateLabel: "2024",
        title: "Leveled Up in Systems + Databases",
        category: "Skill Tree",
        description: "Dove deeper into architecture, performance trade-offs, and practical data modeling.",
        badge: "Architect Mindset",
        level: 3,
        unlocked: true,
        sortOrder: 3,
      },
      {
        dateLabel: "Now",
        title: "Crafting Product-focused Engineering Projects",
        category: "Legendary Arc",
        description: "Combining technical depth with expressive UX to build software that feels alive and useful.",
        badge: "Achievement Unlocked",
        level: 4,
        unlocked: true,
        sortOrder: 4,
      },
    ],
  });

  await prisma.project.createMany({
    data: [
      {
        title: "Campus Pulse",
        shortPitch: "A social productivity app for student communities.",
        problem: "Students juggle events, assignments, and social plans across too many disconnected channels.",
        solution: "Built a unified feed + reminders + mini-groups experience with role-based actions.",
        techStack: "Next.js, TypeScript, Prisma, PostgreSQL, Tailwind",
        highlights: "Real-time-style activity feed, smart weekly digest, thoughtful onboarding",
        githubUrl: "https://github.com/yourname/campus-pulse",
        liveUrl: "https://campus-pulse.example.com",
        sortOrder: 1,
      },
      {
        title: "Habit Garden",
        shortPitch: "A gentle habit tracker with growth-based motivation.",
        problem: "Most trackers feel punishing and data-heavy, which causes quick burnout.",
        solution: "Designed a visual streak garden where consistency grows your world over time.",
        techStack: "React, Node.js, SQLite, Motion, Tailwind",
        highlights: "Mood-aware streaks, tiny celebration moments, clean analytics",
        githubUrl: "https://github.com/yourname/habit-garden",
        liveUrl: "https://habit-garden.example.com",
        sortOrder: 2,
      },
    ],
  });

  await prisma.interest.createMany({
    data: [
      { name: "Product Design", emoji: "🎨", description: "Designing flows that feel intuitive and joyful.", vibeTag: "Creative Logic", sortOrder: 1 },
      { name: "Running", emoji: "🏃", description: "Clears my mind and helps me think through architecture decisions.", vibeTag: "Energy Reset", sortOrder: 2 },
      { name: "Photography Walks", emoji: "📸", description: "I love finding tiny visual stories in ordinary places.", vibeTag: "Curious Eye", sortOrder: 3 },
      { name: "Learning Systems", emoji: "🧠", description: "From OS concepts to distributed design patterns, I enjoy depth.", vibeTag: "Deep Focus", sortOrder: 4 },
      { name: "Coffee + Journaling", emoji: "☕", description: "Where side-project ideas and life reflections usually begin.", vibeTag: "Slow Mornings", sortOrder: 5 },
    ],
  });

  await prisma.lifeUpdate.createMany({
    data: [
      {
        title: "Current Learning Goal",
        snippet: "Improving my understanding of caching strategies and API performance patterns.",
        mood: "Focused",
        updateType: "Learning",
        happenedOn: new Date("2026-03-26"),
        sortOrder: 1,
      },
      {
        title: "Recent Side Quest",
        snippet: "Building a tiny recommendation widget to practice personalization logic.",
        mood: "Playful",
        updateType: "Side Project",
        happenedOn: new Date("2026-03-23"),
        sortOrder: 2,
      },
      {
        title: "Life Lately",
        snippet: "Balancing final-year workload with morning runs, project shipping, and lots of music.",
        mood: "Grateful",
        updateType: "Daily Life",
        happenedOn: new Date("2026-03-21"),
        sortOrder: 3,
      },
    ],
  });

  await prisma.socialLink.createMany({
    data: [
      { label: "GitHub", url: "https://github.com/yourname", icon: "github", sortOrder: 1 },
      { label: "LinkedIn", url: "https://linkedin.com/in/yourname", icon: "linkedin", sortOrder: 2 },
      { label: "Email", url: "mailto:your.email@example.com", icon: "mail", sortOrder: 3 },
      { label: "Instagram", url: "https://instagram.com/yourname", icon: "sparkles", sortOrder: 4 },
    ],
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
