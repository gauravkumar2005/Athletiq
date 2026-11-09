import prisma from "@/lib/prisma";

export async function GET() {
  const requirements = await prisma.jobRequirement.findMany({
    where: { isActive: true },
    include: {
      company: {
        select: { name: true, slug: true },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return Response.json(requirements);
}