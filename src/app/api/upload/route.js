
import { getSupabaseAdmin } from "@/lib/supabase";

export async function POST(request) {
  try {
    const supabaseAdmin = getSupabaseAdmin();

    const formData = await request.formData();
    const file = formData.get("file");

    if (!file || typeof file === "string") {
      return Response.json(
        { error: "No file provided" },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const fileExt = file.name.split(".").pop();

    const fileName = `${Date.now()}-${Math.random()
      .toString(36)
      .slice(2)}.${fileExt}`;

    const { error } = await supabaseAdmin.storage
      .from("applicant-documents")
      .upload(fileName, buffer, {
        contentType: file.type,
      });

    if (error) {
      return Response.json(
        { error: error.message },
        { status: 500 }
      );
    }

    const { data } = supabaseAdmin.storage
      .from("applicant-documents")
      .getPublicUrl(fileName);

    return Response.json({ url: data.publicUrl });

  } catch (error) {
    console.error("Upload error:", error);

    return Response.json(
      { error: error.message || "Upload failed" },
      { status: 500 }
    );
  }
}
