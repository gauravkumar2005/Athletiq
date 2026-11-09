import prisma from "@/lib/prisma";

export async function GET(request, { params }) {
  const { id } = params;

  const company = await prisma.company.findUnique({
    where: { id },
    include: {
      _count: { select: { applicants: true, requirements: true, users: true } },
    },
  });

  if (!company) {
    return Response.json({ error: "Organization not found" }, { status: 404 });
  }

  return Response.json(company);
}