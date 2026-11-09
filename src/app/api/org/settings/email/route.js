import prisma from "@/lib/prisma";

const DEV_COMPANY_SLUG = "abc-sports-academy";

const EDITABLE_FIELDS = [
  "senderName",
  "replyToEmail",
  "sendOnApplied",
  "appliedSubject",
  "appliedBody",
  "sendOnShortlisted",
  "shortlistedSubject",
  "shortlistedBody",
  "sendOnRejected",
  "rejectedSubject",
  "rejectedBody",
];

export async function GET() {
  const company = await prisma.company.findUnique({ where: { slug: DEV_COMPANY_SLUG } });

  if (!company) {
    return Response.json({ error: "Company not found" }, { status: 404 });
  }

  const settings = await prisma.emailSettings.upsert({
    where: { companyId: company.id },
    update: {},
    create: { companyId: company.id },
  });

  return Response.json(settings);
}

export async function PUT(request) {
  const company = await prisma.company.findUnique({ where: { slug: DEV_COMPANY_SLUG } });

  if (!company) {
    return Response.json({ error: "Company not found" }, { status: 404 });
  }

  const body = await request.json();

  const data = {};
  for (const key of EDITABLE_FIELDS) {
    if (body[key] !== undefined) {
      data[key] = body[key];
    }
  }

  const settings = await prisma.emailSettings.upsert({
    where: { companyId: company.id },
    update: data,
    create: { companyId: company.id, ...data },
  });

  return Response.json(settings);
}