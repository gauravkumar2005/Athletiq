"use client";

import { useParams, useRouter } from "next/navigation";
import { useState } from "react";

import StepProgress, { STEPS } from "@/components/career-form/StepProgress";
import PersonalDetailsStep from "@/components/career-form/PersonalDetailsStep";
import ProfessionalDetailsStep from "@/components/career-form/ProfessionalDetailsStep";
import AdditionalQuestionsStep from "@/components/career-form/AdditionalQuestionsStep";
import DocumentsStep from "@/components/career-form/DocumentsStep";
import ConsentStep from "@/components/career-form/ConsentStep";

const initialFormData = {
  fullName: "",
  phone: "",
  email: "",
  city: "",
  gender: "",
  dob: "",
  primarySport: "",
  coachingExperience: "",
  highestQualification: "",
  currentEmployer: "",
  expectedSalary: "",
  noticePeriod: "",
  willingToRelocate: "false",
  availability: "",
  resumeUrl: "",
  photoUrl: "",
  consentGiven: false,
};

export default function CareerApplicationForm() {
  const { slug } = useParams();
  const router = useRouter();

  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState(initialFormData);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setFormData(function (prev) {
      return { ...prev, [name]: type === "checkbox" ? checked : value };
    });
  }

  function goNext() {
    setStep(function (s) { return Math.min(s + 1, STEPS.length - 1); });
  }

  function goBack() {
    setStep(function (s) { return Math.max(s - 1, 0); });
  }

  async function handleSubmit() {
    if (!formData.consentGiven) {
      setError("Please accept the consent to proceed.");
      return;
    }

    setSubmitting(true);
    setError("");

    try {
      const res = await fetch("/api/applicants", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, companySlug: slug }),
      });

      const data = await res.json();

      if (res.ok) {
        router.push("/careers/" + slug + "/success");
      } else {
        setError(data.error || "Something went wrong.");
        setSubmitting(false);
      }
    } catch (err) {
      setError("Network error, please try again.");
      setSubmitting(false);
    }
  }

  const STEP_COMPONENTS = [
    PersonalDetailsStep,
    ProfessionalDetailsStep,
    AdditionalQuestionsStep,
    DocumentsStep,
    ConsentStep,
  ];

  const CurrentStep = STEP_COMPONENTS[step];

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-3xl px-6 py-12">

        <div className="mb-8 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#1F4E5F] text-sm font-bold text-white shadow-sm">
            CI
          </div>
          <h1 className="mt-5 text-3xl font-bold tracking-tight text-slate-900">
            Coach Application Form
          </h1>
        </div>

        <StepProgress currentStep={step} />

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <CurrentStep formData={formData} onChange={handleChange} />

          {error && (
            <div className="mt-5 rounded-lg border border-red-200 bg-red-50 text-red-700 px-4 py-3 text-sm">
              {error}
            </div>
          )}

          <div className="mt-8 flex justify-between">
            <button
              type="button"
              onClick={goBack}
              disabled={step === 0}
              className="px-5 py-2.5 rounded-lg text-sm font-medium text-slate-600 border border-slate-300 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Back
            </button>

            {step < STEPS.length - 1 ? (
              <button
                type="button"
                onClick={goNext}
                className="px-5 py-2.5 rounded-lg text-sm font-bold text-white bg-[#1F4E5F] hover:bg-[#173B49]"
              >
                Next
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                disabled={submitting}
                className="px-5 py-2.5 rounded-lg text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60"
              >
                {submitting ? "Submitting..." : "Submit Application"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}