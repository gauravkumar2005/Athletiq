import prisma from "@/lib/prisma";

export async function GET() {
  let settings = await prisma.aISettings.findFirst();

  // Agar abhi tak koi settings row nahi bani, ek default bana do
  if (!settings) {
    settings = await prisma.aISettings.create({ data: {} });
  }

  return Response.json(settings);
}

export async function PUT(request) {
  const body = await request.json();

  let settings = await prisma.aISettings.findFirst();

  if (!settings) {
    settings = await prisma.aISettings.create({ data: {} });
  }

  const updated = await prisma.aISettings.update({
    where: { id: settings.id },
    data: {
      resumeScreening: body.resumeScreening,
      autoShortlisting: body.autoShortlisting,
      chatbotEnabled: body.chatbotEnabled,
    },
  });

  return Response.json(updated);
}