"use client";

import Link from "next/link";
import { useParams } from "next/navigation";

export default function ApplicationSuccessPage() {
  const { slug } = useParams();

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 text-2xl">
          ✓
        </div>
        <h1 className="mt-6 text-2xl font-bold text-slate-900">Application Submitted!</h1>
        <p className="mt-3 text-sm text-slate-500">
          Thank you for applying. The organization will review your profile and get in touch with you soon.
        </p>
        <Link
          href={"/careers/" + slug}
          className="mt-6 inline-block px-5 py-2.5 rounded-lg text-sm font-medium text-white bg-[#1F4E5F] hover:bg-[#173B49]"
        >
          Back to Career Page
        </Link>
      </div>
    </div>
  );
}