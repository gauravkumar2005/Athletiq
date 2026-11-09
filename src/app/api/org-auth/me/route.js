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

  const user = await prisma.user.findUnique({ where: { id: payload.id } });

  if (!user) {
    return Response.json({ error: "User not found" }, { status: 404 });
  }

  const company = await prisma.company.findUnique({ where: { id: user.companyId } });

  return Response.json({
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    companyId: user.companyId,
    companyName: company ? company.name : null,
  });
}