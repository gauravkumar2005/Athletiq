import prisma from "@/lib/prisma";

export async function GET(request, { params }) {
  const { id } = params;

  const applicant = await prisma.applicant.findUnique({
    where: { id },
    include: { company: { select: { name: true } } },
  });

  if (!applicant) {
    return Response.json({ error: "Candidate not found" }, { status: 404 });
  }

  return Response.json(applicant);
}

export async function PATCH(request, { params }) {
  const { id } = await params;
  const body = await request.json();
  const { status } = body;

  const VALID_STATUSES = [
    "APPLIED",
    "RESUME_REVIEWED",
    "SHORTLISTED",
    "INTERVIEW",
    "DEMO_CLASS",
    "OFFER_SENT",
    "JOINED",
    "REJECTED",
    "HOLD",
  ];

  if (!status || !VALID_STATUSES.includes(status)) {
    return Response.json({ error: "Invalid status" }, { status: 400 });
  }

  const updated = await prisma.applicant.update({
    where: { id },
    data: { status },
  });

  return Response.json(updated);
}