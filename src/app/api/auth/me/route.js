import prisma from "@/lib/prisma";
import jwt from "jsonwebtoken";

export async function GET(request) {
  const authHeader = request.headers.get("authorization") || "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : null;

  if (!token) {
    return Response.json({ error: "Not authenticated" }, { status: 401 });
  }

  let payload;
  try {
    payload = jwt.verify(token, process.env.JWT_SECRET);
  } catch (err) {
    return Response.json({ error: "Invalid or expired session" }, { status: 401 });
  }

  const applicant = await prisma.applicant.findUnique({ where: { id: payload.id } });

  if (!applicant) {
    return Response.json({ error: "Account not found" }, { status: 404 });
  }

  return Response.json({
    id: applicant.id,
    fullName: applicant.fullName,
    email: applicant.email,
    primarySport: applicant.primarySport,
    city: applicant.city,
    coachingExperience: applicant.coachingExperience,
  });
}