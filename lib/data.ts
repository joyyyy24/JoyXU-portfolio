import { prisma } from "@/lib/prisma";

export async function getHomepageData() {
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
