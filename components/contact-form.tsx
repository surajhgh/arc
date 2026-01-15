"use client";

import { FormEvent } from "react";

export function ContactForm() {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    alert("Thank you for your message. This is a demo form.");
  };

  return (
    <form
      className="space-y-4 rounded-2xl bg-white/80 p-5 shadow-sm ring-1 ring-slate-200/70"
      onSubmit={handleSubmit}
    >
      <h2 className="text-sm font-semibold text-slate-900">
        Send a confidential message
      </h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="name" className="text-xs font-medium text-slate-700">
            Full name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className="w-full rounded-md border border-slate-200 bg-slate-50/60 px-3 py-2 text-sm text-slate-900 shadow-xs outline-none ring-0 transition focus:border-primary-400 focus:bg-white focus:ring-1 focus:ring-primary-400"
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="email" className="text-xs font-medium text-slate-700">
            Email address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="w-full rounded-md border border-slate-200 bg-slate-50/60 px-3 py-2 text-sm text-slate-900 shadow-xs outline-none ring-0 transition focus:border-primary-400 focus:bg-white focus:ring-1 focus:ring-primary-400"
          />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="phone" className="text-xs font-medium text-slate-700">
            Phone number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            className="w-full rounded-md border border-slate-200 bg-slate-50/60 px-3 py-2 text-sm text-slate-900 shadow-xs outline-none ring-0 transition focus:border-primary-400 focus:bg-white focus:ring-1 focus:ring-primary-400"
          />
        </div>
        <div className="space-y-1.5">
          <label
            htmlFor="preference"
            className="text-xs font-medium text-slate-700"
          >
            Preferred contact method
          </label>
          <select
            id="preference"
            name="preference"
            className="w-full rounded-md border border-slate-200 bg-slate-50/60 px-3 py-2 text-sm text-slate-900 shadow-xs outline-none ring-0 transition focus:border-primary-400 focus:bg-white focus:ring-1 focus:ring-primary-400"
          >
            <option value="email">Email</option>
            <option value="phone">Phone</option>
          </select>
        </div>
      </div>
      <div className="space-y-1.5">
        <label
          htmlFor="message"
          className="text-xs font-medium text-slate-700"
        >
          Briefly describe what you would like support with
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className="w-full resize-none rounded-md border border-slate-200 bg-slate-50/60 px-3 py-2 text-sm text-slate-900 shadow-xs outline-none ring-0 transition focus:border-primary-400 focus:bg-white focus:ring-1 focus:ring-primary-400"
        />
      </div>
      <div className="flex flex-col gap-2">
        <button
          type="submit"
          className="inline-flex items-center justify-center rounded-full bg-primary-700 px-5 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-primary-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
        >
          Submit enquiry
        </button>
        <p className="text-xs text-slate-500">
          All information is kept strictly confidential and used only for the
          purpose of responding to your enquiry.
        </p>
      </div>
    </form>
  );
}
