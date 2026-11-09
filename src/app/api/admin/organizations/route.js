import prisma from "@/lib/prisma";

export async function GET() {
  const companies = await prisma.company.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      _count: {
        select: {
          applicants: true,
          requirements: true,
        },
      },
    },
  });

  return Response.json(companies);
}