import prisma from "@/lib/prisma";

async function getOrCreateSettings() {
  let settings = await prisma.systemSettings.findFirst();

  if (!settings) {
    settings = await prisma.systemSettings.create({ data: {} });
  }

  return settings;
}

export async function GET() {
  const settings = await getOrCreateSettings();
  return Response.json(settings);
}

export async function PUT(request) {
  const body = await request.json();
  const settings = await getOrCreateSettings();

  const data = {};

  if (typeof body.platformName === "string") {
    const name = body.platformName.trim();
    if (!name) {
      return Response.json({ error: "Platform name khali nahi ho sakta" }, { status: 400 });
    }
    data.platformName = name;
  }

  if (typeof body.supportEmail === "string") {
    const email = body.supportEmail.trim();
    if (email && !email.includes("@")) {
      return Response.json({ error: "Support email sahi nahi hai" }, { status: 400 });
    }
    data.supportEmail = email || null;
  }

  if (typeof body.maintenanceMode === "boolean") {
    data.maintenanceMode = body.maintenanceMode;
  }

  if (typeof body.allowNewOrganizations === "boolean") {
    data.allowNewOrganizations = body.allowNewOrganizations;
  }

  if (body.maxUploadSizeMB !== undefined) {
    const size = Number(body.maxUploadSizeMB);
    if (!Number.isInteger(size) || size < 1 || size > 50) {
      return Response.json({ error: "Upload size 1 se 50 MB ke beech honi chahiye" }, { status: 400 });
    }
    data.maxUploadSizeMB = size;
  }

  const updated = await prisma.systemSettings.update({
    where: { id: settings.id },
    data,
  });

  return Response.json(updated);
}