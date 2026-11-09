import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export async function POST(request) {
  const body = await request.json();
  const email = body.email;
  const password = body.password;

  if (!email || !password) {
    return Response.json({ error: "Email and password are required" }, { status: 400 });
  }

  const applicant = await prisma.applicant.findFirst({ where: { email: email } });

  if (!applicant || !applicant.passwordHash) {
    return Response.json({ error: "Invalid credentials" }, { status: 401 });
  }

  const isValid = await bcrypt.compare(password, applicant.passwordHash);

  if (!isValid) {
    return Response.json({ error: "Invalid credentials" }, { status: 401 });
  }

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
  });
}