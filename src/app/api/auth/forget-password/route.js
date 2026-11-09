import prisma from "@/lib/prisma";
import crypto from "crypto";

export async function POST(request) {
  const body = await request.json();
  const email = body.email;

  if (!email) {
    return Response.json({ error: "Email is required" }, { status: 400 });
  }

  const applicant = await prisma.applicant.findFirst({ where: { email: email } });

  if (!applicant) {
    return Response.json({ error: "No account found with this email" }, { status: 404 });
  }

  const resetToken = crypto.randomBytes(32).toString("hex");
  const resetTokenExpiry = new Date(Date.now() + 30 * 60 * 1000);

  await prisma.applicant.update({
    where: { id: applicant.id },
    data: { resetToken: resetToken, resetTokenExpiry: resetTokenExpiry },
  });

  return Response.json({
    message: "Reset link generated",
    resetLink: "/reset-password?token=" + resetToken,
  });
}