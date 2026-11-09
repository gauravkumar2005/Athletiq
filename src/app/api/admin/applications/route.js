import prisma from "@/lib/prisma";

export async function GET() {
  const applicants = await prisma.applicant.findMany({
    include: { company: { select: { name: true } } },
    orderBy: { appliedAt: "desc" },
  });

  return Response.json(applicants);
}