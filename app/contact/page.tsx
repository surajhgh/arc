import type { Metadata } from "next";
import { ContactForm } from "../../components/contact-form";

export const metadata: Metadata = {
  title: "Contact – Book a Consultation with Archana Yogi",
  description:
    "Contact psychologist Archana Yogi to book a confidential consultation for anxiety, depression, stress, and emotional well-being support.",
};

export default function ContactPage() {
  return (
    <div className="space-y-10">
      <section className="space-y-3">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
          Contact
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-slate-600">
          To enquire about appointments or ask a question about therapy, you can
          use the contact details below or send a message through the form.
          All information is kept strictly confidential.
        </p>
      </section>

      <section className="grid gap-8 md:grid-cols-[1.1fr_1.2fr] md:items-start">
        <div className="space-y-4 rounded-2xl bg-white/80 p-5 shadow-sm ring-1 ring-slate-200/70">
          <h2 className="text-sm font-semibold text-slate-900">
            Contact details
          </h2>
          <div className="space-y-3 text-sm text-slate-700">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                Phone
              </p>
              <p>+91-XXXXXXXXXX</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                Email
              </p>
              <p>contact@archanayogi.com</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                Practice location
              </p>
              <p>
                Private practice in a calm, confidential setting
                <br />
                (Exact address shared upon confirmed appointment.)
              </p>
            </div>
          </div>
          <p className="mt-4 text-xs text-slate-500">
            Please do not use this form for emergencies. If you are in crisis or
            feel at risk of harm, contact local emergency services or a trusted
            helpline immediately.
          </p>
        </div>

        <ContactForm />
      </section>
    </div>
  );
}


