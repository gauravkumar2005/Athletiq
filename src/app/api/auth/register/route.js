import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const DEFAULT_COMPANY_SLUG = "sportsynthesis";

export async function POST(request) {
  const body = await request.json();
  const fullName = body.fullName;
  const email = body.email;
  const password = body.password;
  const primarySport = body.primarySport;
  const city = body.city;
  const coachingExperience = body.coachingExperience;

  if (!fullName || !email || !password) {
    return Response.json({ error: "Name, email and password are required" }, { status: 400 });
  }

  if (password.length < 6) {
    return Response.json({ error: "Password must be at least 6 characters" }, { status: 400 });
  }

  const company = await prisma.company.findUnique({ where: { slug: DEFAULT_COMPANY_SLUG } });
  if (!company) {
    return Response.json({ error: "Company not configured. Contact admin." }, { status: 500 });
  }

  const existing = await prisma.applicant.findFirst({
    where: { companyId: company.id, email: email },
  });
  if (existing) {
    return Response.json({ error: "An account with this email already exists" }, { status: 409 });
  }

  const passwordHash = await bcrypt.hash(password, 10);

  const applicant = await prisma.applicant.create({
    data: {
      companyId: company.id,
      fullName: fullName,
      email: email,
      phone: "",
      passwordHash: passwordHash,
      primarySport: primarySport,
      city: city,
      coachingExperience: coachingExperience,
    },
  });

  const token = jwt.sign(
    { id: applicant.id, type: "APPLICANT", companyId: applicant.companyId, email: applicant.email },
    process.env.JWT_SECRET,
    { expiresIn: "30d" }
  );

  return Response.json({
    token: token,
    user: {
      id: applicant.id,
      name: applicant.fullName,
      email: applicant.email,
    },
  }, { status: 201 });
}