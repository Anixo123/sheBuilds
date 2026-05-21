"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function PostJobPage() {
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const { error } = await supabase.from("jobs").insert([
      {
        title,
        company,
        location,
        description,
      },
    ]);

    if (error) {
      console.error(error);
      alert("Something went wrong");
      return;
    }

    alert("Job posted successfully!");

    setTitle("");
    setCompany("");
    setLocation("");
    setDescription("");
  }

  return (
    <main className="min-h-screen bg-gray-50 p-10">
      <div className="mx-auto max-w-2xl rounded-2xl bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-bold text-black">
          Post a Job
        </h1>

        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-6"
        >
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Job Title
            </label>

            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="mt-2 w-full rounded-xl border border-gray-300 p-3"
              placeholder="Frontend Engineer"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Company
            </label>

            <input
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="mt-2 w-full rounded-xl border border-gray-300 p-3"
              placeholder="sheBuilds"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Location
            </label>

            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="mt-2 w-full rounded-xl border border-gray-300 p-3"
              placeholder="Remote - India"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Description
            </label>

            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="mt-2 w-full rounded-xl border border-gray-300 p-3"
              rows={5}
              placeholder="Describe the role..."
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-black px-6 py-3 text-white transition hover:opacity-80"
          >
            Post Job
          </button>
        </form>
      </div>
    </main>
  );
}