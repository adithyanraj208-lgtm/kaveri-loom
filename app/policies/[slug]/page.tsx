import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { POLICIES, POLICY_DRAFT_LABEL, SITE } from "@/data/site";

type PolicyKey = keyof typeof POLICIES;

export async function generateStaticParams() {
  return (Object.keys(POLICIES) as PolicyKey[]).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const policy = POLICIES[slug as PolicyKey];
  if (!policy) return { title: "Policy Not Found" };
  return {
    title: policy.title,
    description: `${policy.title} for ${SITE.brandName} (${POLICY_DRAFT_LABEL}).`,
  };
}

export default async function PolicyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const policy = POLICIES[slug as PolicyKey];
  if (!policy) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="mb-6">
        <span className="inline-block text-xs uppercase tracking-[0.12em] font-medium px-3 py-1 bg-parchment text-maroon border border-gold rounded-[2px]">
          {POLICY_DRAFT_LABEL}
        </span>
      </div>

      <h1 className="font-serif text-4xl sm:text-5xl text-maroon leading-tight">
        {policy.title}
      </h1>
      <p className="text-xs text-muted mt-2 pb-6 border-b border-gold/30">
        {policy.updated}
      </p>

      <div className="mt-8 space-y-8">
        {policy.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="font-serif text-2xl text-charcoal mb-2.5">
              {section.heading}
            </h2>
            <p className="text-[15px] text-muted leading-relaxed">{section.body}</p>
          </section>
        ))}
      </div>

      <nav aria-label="Other policies" className="mt-12 pt-8 border-t border-line flex flex-wrap gap-x-6 gap-y-2 text-xs uppercase tracking-[0.1em]">
        <Link href="/policies/shipping" className="text-maroon hover:underline underline-offset-4">
          Shipping Policy
        </Link>
        <Link href="/policies/returns" className="text-maroon hover:underline underline-offset-4">
          Returns Policy
        </Link>
        <Link href="/policies/privacy" className="text-maroon hover:underline underline-offset-4">
          Privacy Policy
        </Link>
        <Link href="/policies/terms" className="text-maroon hover:underline underline-offset-4">
          Terms &amp; Conditions
        </Link>
      </nav>
    </article>
  );
}
