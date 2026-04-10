"use client";

import { FormEvent, useState } from "react";

type FormState = {
  status: "idle" | "loading" | "success" | "error";
  message: string;
};

const initialState: FormState = { status: "idle", message: "" };

export function InquiryForm() {
  const [state, setState] = useState<FormState>(initialState);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState({ status: "loading", message: "" });

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        body: JSON.stringify({
          fullName: formData.get("fullName"),
          email: formData.get("email"),
          phone: formData.get("phone"),
          country: formData.get("country"),
          message: formData.get("message"),
          website: formData.get("website"),
        }),
        headers: {
          "Content-Type": "application/json",
        },
      });

      const result = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(result.message ?? "Submission failed.");
      }

      form.reset();
      setState({
        status: "success",
        message: "Request submitted successfully. We will contact you shortly.",
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Something went wrong. Please try again.";
      setState({ status: "error", message });
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <input type="text" name="website" className="hidden" tabIndex={-1} autoComplete="off" />
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium text-slate-700">
          Full Name
          <input required name="fullName" className="mt-1 w-full rounded-lg border border-slate-300 p-3 outline-none ring-blue-500 focus:ring" />
        </label>
        <label className="text-sm font-medium text-slate-700">
          Email
          <input required type="email" name="email" className="mt-1 w-full rounded-lg border border-slate-300 p-3 outline-none ring-blue-500 focus:ring" />
        </label>
        <label className="text-sm font-medium text-slate-700">
          Phone
          <input required name="phone" className="mt-1 w-full rounded-lg border border-slate-300 p-3 outline-none ring-blue-500 focus:ring" />
        </label>
        <label className="text-sm font-medium text-slate-700">
          Country
          <input required name="country" className="mt-1 w-full rounded-lg border border-slate-300 p-3 outline-none ring-blue-500 focus:ring" />
        </label>
      </div>
      <label className="text-sm font-medium text-slate-700">
        Treatment Details
        <textarea required name="message" rows={5} className="mt-1 w-full rounded-lg border border-slate-300 p-3 outline-none ring-blue-500 focus:ring" />
      </label>
      <button
        type="submit"
        disabled={state.status === "loading"}
        className="rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-blue-400"
      >
        {state.status === "loading" ? "Submitting..." : "Submit Request"}
      </button>
      {state.message ? (
        <p className={state.status === "success" ? "text-sm text-emerald-700" : "text-sm text-red-700"}>{state.message}</p>
      ) : null}
    </form>
  );
}
