import { useState } from "react";
import Field, { inputClass } from "./Field";

async function uploadFile(file) {
  const fd = new FormData();
  fd.append("file", file);

  const res = await fetch("/api/upload", {
    method: "POST",
    body: fd,
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.error || "Upload failed");
  }

  return data.url;
}

export default function DocumentsStep({ formData, onChange }) {
  const [uploadingResume, setUploadingResume] = useState(false);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [error, setError] = useState("");

  async function handleFileSelect(e, fieldName, setUploading) {
    const file = e.target.files[0];

    if (!file) return;

    setError("");
    setUploading(true);

    try {
      const url = await uploadFile(file);

      // Parent ke handleChange ko fake event ki tarah call kar rahe hain
      // taaki formData.resumeUrl / formData.photoUrl update ho jaaye
      onChange({
        target: {
          name: fieldName,
          value: url,
          type: "text",
        },
      });
    } catch (err) {
      setError("Upload failed. Please try again.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div>
      <h2 className="text-lg font-bold text-slate-900 mb-1">
        Documents
      </h2>

      <p className="text-sm text-slate-500 mb-6">
        Upload your resume and photo (PDF, JPG, PNG).
      </p>

      <div className="grid gap-5 sm:grid-cols-2">

        {/* ==================== RESUME ==================== */}

        <Field label="Resume">
          <input
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={(e) =>
              handleFileSelect(
                e,
                "resumeUrl",
                setUploadingResume
              )
            }
            className={inputClass}
          />

          {uploadingResume && (
            <p className="text-xs text-slate-500 mt-2">
              Uploading...
            </p>
          )}

          {!uploadingResume && formData.resumeUrl && (
            <a
              href={formData.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-emerald-600 mt-2 inline-block hover:underline"
            >
              ✓ Uploaded — View file
            </a>
          )}
        </Field>

        {/* ==================== PHOTO ==================== */}

        <Field label="Photo">
          <input
            type="file"
            accept="image/*"
            onChange={(e) =>
              handleFileSelect(
                e,
                "photoUrl",
                setUploadingPhoto
              )
            }
            className={inputClass}
          />

          {uploadingPhoto && (
            <p className="text-xs text-slate-500 mt-2">
              Uploading...
            </p>
          )}

          {!uploadingPhoto && formData.photoUrl && (
            <a
              href={formData.photoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-emerald-600 mt-2 inline-block hover:underline"
            >
              ✓ Uploaded — View file
            </a>
          )}
        </Field>

      </div>

      {/* ==================== ERROR ==================== */}

      {error && (
        <p className="text-sm text-red-600 mt-4">
          {error}
        </p>
      )}
    </div>
  );
}