import Link from "next/link";
import Image from "next/image";

export default function HomePage() {
  return (
    <div className="space-y-12">
      <section className="grid gap-10 md:grid-cols-2 md:items-center">
        <div className="space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-700">
            Private Practice
          </p>
          <h1 className="text-balance text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Archana Yogi – Professional Psychologist & Mental Wellness Expert
          </h1>
          <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
            Providing warm, confidential, and evidence-based psychological care
            to support you through anxiety, depression, stress, and emotional
            difficulties. Every session is guided by empathy, respect, and a
            strong commitment to your well-being.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-primary-700 px-6 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-primary-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
            >
              Book a Consultation
            </Link>
            <p className="text-xs text-slate-500">
              Compassionate care in a safe, non-judgmental space.
            </p>
          </div>
          <div className="mt-4 grid gap-4 text-xs text-slate-500 sm:grid-cols-3">
            <div>
              <p className="font-semibold text-slate-700">Years of experience</p>
              <p>Extensive clinical experience supporting adults and young adults.</p>
            </div>
            <div>
              <p className="font-semibold text-slate-700">
                Evidence-based therapy
              </p>
              <p>Tailored approaches rooted in established psychological research.</p>
            </div>
            <div>
              <p className="font-semibold text-slate-700">Strict confidentiality</p>
              <p>Your privacy and trust are at the heart of every session.</p>
            </div>
          </div>
        </div>
        <div className="relative aspect-[4/5] w-full sm:aspect-[3/4] md:aspect-auto md:h-full">
          <div className="pointer-events-none absolute inset-0 rounded-[1.75rem] sm:rounded-[2rem] bg-gradient-to-br from-primary-50/80 via-white to-slate-100/80" />
          <div className="pointer-events-none absolute -inset-1 sm:-inset-2 md:-inset-3 rounded-[2rem] sm:rounded-[2.25rem] border border-dashed border-primary-200/70" />
          <div className="relative h-full w-full overflow-hidden rounded-[1.5rem] sm:rounded-[1.75rem] bg-slate-100 shadow-md ring-1 ring-slate-200/70">
            <Image
              src="/hero.png"
              alt="Archana Yogi - Professional Psychologist"
              fill
              className="object-cover object-center"
              priority
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 480px"
            />
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">
              Areas of expertise
            </h2>
            <p className="text-sm text-slate-600">
              Personalised support across key areas of mental health and
              emotional well-being.
            </p>
          </div>
          <Link
            href="/about"
            className="text-xs font-medium text-primary-700 hover:text-primary-900"
          >
            Learn more about Archana&apos;s background
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <ExpertiseCard
            title="Anxiety & Depression"
            description="Support to gently understand anxious and low moods, reduce overwhelm, and rebuild a sense of stability and hope."
          />
          <ExpertiseCard
            title="Stress Management"
            description="Practical tools to manage work, family, and life pressures with healthier boundaries and coping strategies."
          />
          <ExpertiseCard
            title="Emotional Well-being"
            description="Space to process emotions safely, strengthen emotional awareness, and develop self-compassion."
          />
          <ExpertiseCard
            title="Behavioural Therapy"
            description="Evidence-based techniques to shift unhelpful patterns and support meaningful, sustainable behaviour change."
          />
          <ExpertiseCard
            title="Personal Growth"
            description="Therapeutic guidance for self-discovery, clarity, and building a life aligned with your values."
          />
          <ExpertiseCard
            title="Self-Healing"
            description="Gentle support to heal from past experiences and reconnect with inner strength and resilience."
          />
        </div>
      </section>
    </div>
  );
}

type ExpertiseCardProps = {
  title: string;
  description: string;
};

function ExpertiseCard({ title, description }: ExpertiseCardProps) {
  return (
    <div className="flex h-full flex-col rounded-2xl bg-white/80 p-4 shadow-xs ring-1 ring-slate-200/70">
      <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>
    </div>
  );
}
