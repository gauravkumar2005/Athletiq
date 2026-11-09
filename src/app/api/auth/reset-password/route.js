import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";

export async function POST(request) {
  const body = await request.json();
  const token = body.token;
  const newPassword = body.newPassword;

  if (!token || !newPassword) {
    return Response.json({ error: "Token and new password are required" }, { status: 400 });
  }

  if (newPassword.length < 6) {
    return Response.json({ error: "Password must be at least 6 characters" }, { status: 400 });
  }

  const applicant = await prisma.applicant.findFirst({ where: { resetToken: token } });

  if (!applicant) {
    return Response.json({ error: "Invalid or expired reset link" }, { status: 400 });
  }

  if (!applicant.resetTokenExpiry || applicant.resetTokenExpiry < new Date()) {
    return Response.json({ error: "This reset link has expired" }, { status: 400 });
  }

  const passwordHash = await bcrypt.hash(newPassword, 10);

  await prisma.applicant.update({
    where: { id: applicant.id },
    data: { passwordHash: passwordHash, resetToken: null, resetTokenExpiry: null },
  });

  return Response.json({ message: "Password reset successful" });
}