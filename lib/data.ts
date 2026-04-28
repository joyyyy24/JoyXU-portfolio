import { fallbackHomepageData } from "@/lib/fallback-data";

export async function getHomepageData() {
  if (!process.env.DATABASE_URL) {
    return fallbackHomepageData;
  }

  const { prisma } = await import("@/lib/prisma");

  const [profile, timeline, projects, interests, lately, socials] = await Promise.all([
    prisma.profile.findFirst(),
    prisma.timelineMilestone.findMany({ orderBy: { sortOrder: "asc" } }),
    prisma.project.findMany({ orderBy: { sortOrder: "asc" } }),
    prisma.interest.findMany({ orderBy: { sortOrder: "asc" } }),
    prisma.lifeUpdate.findMany({ orderBy: { sortOrder: "asc" } }),
    prisma.socialLink.findMany({ orderBy: { sortOrder: "asc" } }),
  ]);

  return { profile, timeline, projects, interests, lately, socials };
}
