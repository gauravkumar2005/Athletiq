import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export async function POST(request) {
  const { email, password } = await request.json();

  if (!email || !password) {
    return Response.json({ error: "Email and password are required" }, { status: 400 });
  }

  const user = await prisma.user.findUnique({
    where: { email: email.trim().toLowerCase() },
    include: { company: { select: { name: true, slug: true } } },
  });

  // Dono cases (user nahi mila / password galat) mein same message, taaki koi email guess na kar sake
  if (!user || !user.isActive) {
    return Response.json({ error: "Invalid email or password" }, { status: 401 });
  }

  // Yeh login sirf organization ke users ke liye hai
  if (user.role === "SUPER_ADMIN") {
    return Response.json({ error: "Please use the admin login" }, { status: 403 });
  }

  const passwordOk = await bcrypt.compare(password, user.passwordHash);

  if (!passwordOk) {
    return Response.json({ error: "Invalid email or password" }, { status: 401 });
  }

  const token = jwt.sign(
    { userId: user.id, role: user.role, companyId: user.companyId },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

  return Response.json({
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      companyId: user.companyId,
      company: user.company,
    },
  });
}