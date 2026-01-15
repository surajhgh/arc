import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About – Archana Yogi | Professional Psychologist",
  description:
    "Learn more about psychologist Archana Yogi, her clinical experience, therapeutic philosophy, and commitment to confidential, evidence-based care.",
};

export default function AboutPage() {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
          About Archana Yogi
        </h1>
        <p className="max-w-3xl text-base leading-relaxed text-slate-600">
          Archana Yogi is a highly experienced psychologist and mental health
          expert with a strong record of helping individuals move from emotional
          distress toward balance, clarity, and resilience. Her work is grounded
          in evidence-based practice and guided by deep respect for each
          person&apos;s lived experience.
        </p>
      </section>

      <section className="grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-start">
        <div className="space-y-5">
          <h2 className="text-lg font-semibold text-slate-900">
            A patient-centred, evidence-based approach
          </h2>
          <p className="text-sm leading-relaxed text-slate-600">
            Over her years of practice, Archana has worked with clients facing
            anxiety, depression, stress, burnout, relationship difficulties, and
            significant life transitions. She integrates approaches such as
            Cognitive Behavioural Therapy, mindfulness-based strategies, and
            trauma-informed care, always tailoring sessions to the individual.
          </p>
          <p className="text-sm leading-relaxed text-slate-600">
            Sessions with Archana are collaborative, structured, and gentle.
            Together, you work to understand what is happening beneath the
            surface – your thoughts, emotions, and patterns of behaviour – and
            to develop practical tools that you can carry into daily life.
          </p>
          <p className="text-sm leading-relaxed text-slate-600">
            Her goal is not only to reduce symptoms, but to support deeper
            emotional insight and long-term well-being, so that you can make
            choices that feel more aligned with your values.
          </p>
        </div>

        <div className="space-y-4 rounded-2xl bg-white/80 p-5 shadow-sm ring-1 ring-slate-200/70">
          <h3 className="text-sm font-semibold text-slate-900">
            Clinical focus
          </h3>
          <ul className="mt-2 space-y-2 text-sm text-slate-600">
            <li>Anxiety, worry, and overthinking</li>
            <li>Low mood, depression, and loss of motivation</li>
            <li>Stress, burnout, and work-life boundaries</li>
            <li>Self-esteem, self-criticism, and perfectionism</li>
            <li>Emotional regulation and communication</li>
          </ul>
          <div className="mt-4 border-t border-slate-200 pt-4 text-xs text-slate-500">
            <p>
              Archana is dedicated to creating a calm, thoughtful space where
              you can speak freely, feel heard, and move at a pace that feels
              safe for you.
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-3 rounded-2xl bg-white/80 p-5 shadow-sm ring-1 ring-slate-200/70">
        <h2 className="text-sm font-semibold text-slate-900">
          Trust, privacy, and safety
        </h2>
        <p className="text-sm leading-relaxed text-slate-600">
          Your privacy is treated with the highest level of care. Sessions are
          confidential, and information is handled ethically and with
          professionalism. You are always encouraged to ask questions about the
          process, boundaries, and what to expect from therapy.
        </p>
        <p className="text-sm leading-relaxed text-slate-600">
          Archana believes that meaningful therapeutic work can only happen
          within a foundation of trust and emotional safety. From the first
          consultation onward, you are welcomed with warmth, non-judgment, and
          respect.
        </p>
      </section>
    </div>
  );
}

