import type { Metadata } from "next";
import { Quote } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SmartAvatar } from "@/components/SmartAvatar";
import { LEADERSHIP } from "@/data/site";

export const metadata: Metadata = {
  title: "Principal's Message",
};

export default function PrincipalMessagePage() {
  const { name, role, image, fullMessage } = LEADERSHIP.principal;

  return (
    <>
      <PageHero
        eyebrow="Leadership Desk"
        title="Principal's Message"
        description={`${name} (${role})`}
        breadcrumbs={[{ label: "About Us", href: "/about" }, { label: "Principal's Message" }]}
      />

      <section className="py-16 sm:py-20 bg-ivory">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-32">
              <div className="rounded-3xl overflow-hidden bg-white border border-sand shadow-sm">
                <div className="w-full aspect-[4/5] bg-navy overflow-hidden">
                  <SmartAvatar
                    src={image}
                    name={name}
                    fallbackClassName="w-full h-full text-6xl font-serif font-semibold"
                  />
                </div>
                <div className="p-6 text-center">
                  <h2 className="font-serif text-2xl font-semibold text-navy">{name}</h2>
                  <p className="text-xs uppercase tracking-[0.18em] text-teal font-bold mt-1">
                    ({role})
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 rounded-3xl bg-white border border-sand p-8 sm:p-12 shadow-sm space-y-5">
              <Quote className="w-10 h-10 text-teal/50" />
              {fullMessage.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0
                      ? "font-serif text-xl sm:text-2xl leading-relaxed text-navy"
                      : "text-base sm:text-lg leading-relaxed text-ink"
                  }
                >
                  {paragraph}
                </p>
              ))}
              <div className="pt-6 mt-4 border-t border-sand">
                <p className="font-serif text-xl font-semibold text-navy">{name}</p>
                <p className="text-sm text-teal font-semibold">Principal, The Creative Brain Academy</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
