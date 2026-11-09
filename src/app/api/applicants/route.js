import prisma from "@/lib/prisma";

export async function POST(request) {
  const body = await request.json();
  const {
    companySlug,
    fullName,
    phone,
    email,
    primarySport,
    city,
    coachingExperience,
    highestQualification,
    willingToRelocate,
    resumeUrl,
    photoUrl,
  } = body;

  if (!companySlug || !fullName || !phone || !email) {
    return Response.json(
      { error: "companySlug, fullName, phone, and email are required" },
      { status: 400 }
    );
  }

  const company = await prisma.company.findUnique({ where: { slug: companySlug } });
  if (!company) {
    return Response.json({ error: "Company not found" }, { status: 404 });
  }

  const applicant = await prisma.applicant.create({
    data: {
      companyId: company.id,
      fullName,
      phone,
      email,
      primarySport,
      city,
      coachingExperience,
      highestQualification,
      willingToRelocate: willingToRelocate === "true" || willingToRelocate === true,
      resumeUrl: resumeUrl || null,
      photoUrl: photoUrl || null,
    },
  });

  return Response.json(applicant, { status: 201 });
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const companySlug = searchParams.get("companySlug");
  const search = searchParams.get("search") || "";

  if (!companySlug) {
    return Response.json({ error: "companySlug is required" }, { status: 400 });
  }

  const company = await prisma.company.findUnique({ where: { slug: companySlug } });
  if (!company) {
    return Response.json({ error: "Company not found" }, { status: 404 });
  }

  const applicants = await prisma.applicant.findMany({
    where: {
      companyId: company.id,
      ...(search && {
        OR: [
          { fullName: { contains: search, mode: "insensitive" } },
          { email: { contains: search, mode: "insensitive" } },
        ],
      }),
    },
    orderBy: { appliedAt: "desc" },
  });

  return Response.json(applicants);
}