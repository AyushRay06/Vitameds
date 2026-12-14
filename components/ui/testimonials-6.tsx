"use client";

import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { InfiniteSlider } from "@/components/ui/infinite-slider";
import { rng } from "@/components/ui/pushpin-tear-footer";

export type Testimonial = {
  title: string;
  quote: string;
  name: string;
  role?: string;
  company?: string;
};

const DEFAULT_MEDICAL_TESTIMONIALS: Testimonial[] = [
  {
    title: "Reliable Medical Equipment Supply",
    quote:
      "Vitamed Surgicals has been a reliable partner for our medical equipment requirements. Their professional coordination, product range and commitment to timely supply have made our procurement process more efficient.",
    name: "Hospital Procurement Department",
  },
  {
    title: "Quality You Can Depend On",
    quote:
      "We appreciate the quality of medical and surgical products supplied by Vitamed Surgicals. Their attention to product specifications and understanding of healthcare requirements make them a dependable supplier.",
    name: "Hospital Administrator",
  },
  {
    title: "Professional Service & Support",
    quote:
      "What distinguishes Vitamed Surgicals is their professional approach and responsiveness. Their team understands the urgency of hospital requirements and ensures smooth communication throughout the procurement process.",
    name: "Medical Equipment Purchase Manager",
  },
  {
    title: "Consistent Delivery Performance",
    quote:
      "Timely delivery is critical to uninterrupted hospital operations. Vitamed Surgicals has demonstrated excellent coordination and a customer-focused approach in handling our medical equipment requirements.",
    name: "Healthcare Operations Manager",
  },
  {
    title: "A Trusted Procurement Partner",
    quote:
      "Our association with Vitamed Surgicals has been a positive experience. Their product knowledge, professional communication and commitment to customer satisfaction make them a valuable business partner.",
    name: "Senior Procurement Executive",
  },
  {
    title: "Comprehensive Product Portfolio",
    quote:
      "Having access to a wide range of medical and surgical products through one supplier makes procurement considerably easier. Vitamed Surgicals has been helpful in addressing our diverse requirements.",
    name: "Hospital Purchase Department",
  },
  {
    title: "Responsive Customer Support",
    quote:
      "We value suppliers who understand the importance of quick responses in a hospital environment. The team at Vitamed Surgicals has been approachable, responsive and professional in addressing our requirements.",
    name: "Hospital Operations Head",
  },
  {
    title: "Understanding Clinical Requirements",
    quote:
      "Vitamed Surgicals demonstrates a good understanding of the requirements of modern healthcare facilities. Their product recommendations and coordination have supported our equipment procurement needs.",
    name: "Clinical Administration Manager",
  },
  {
    title: "Commitment to Customer Satisfaction",
    quote:
      "Our experience with Vitamed Surgicals reflects a strong focus on customer relationships. Their willingness to understand specific requirements and coordinate suitable solutions is appreciated.",
    name: "Hospital Management",
  },
  {
    title: "Efficient Procurement Coordination",
    quote:
      "The procurement process requires accuracy, communication and dependable coordination. Vitamed Surgicals has maintained a professional approach while handling our medical and surgical equipment enquiries.",
    name: "Procurement Head",
  },
  {
    title: "Dependable Business Relationship",
    quote:
      "We appreciate the professional relationship we have developed with Vitamed Surgicals. Their consistent communication, product availability coordination and customer-oriented service make working with them convenient.",
    name: "Healthcare Institution Representative",
  },
  {
    title: "Supporting Better Healthcare Infrastructure",
    quote:
      "Reliable medical equipment suppliers play an important role in strengthening healthcare infrastructure. Vitamed Surgicals understands this responsibility and approaches its work with professionalism and dedication.",
    name: "Hospital Director",
  },
];

export function TestimonialsSection({
  items = DEFAULT_MEDICAL_TESTIMONIALS,
}: {
  items?: Testimonial[];
}) {
  const [grain, setGrain] = useState("");

  useEffect(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 160;
    const g = c.getContext("2d");
    if (!g) return;
    const img = g.createImageData(160, 160);
    const r = rng(84);
    for (let i = 0; i < img.data.length; i += 4) {
      const v = r() < 0.5 ? 0 : 255;
      img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
      img.data[i + 3] = Math.floor(r() * 44);
    }
    g.putImageData(img, 0, 0);
    setGrain(c.toDataURL());
  }, []);

  const firstColumn = items.slice(0, 4);
  const secondColumn = items.slice(4, 8);
  const thirdColumn = items.slice(8, 12);

  return (
    <section className="relative w-full bg-white py-24 md:py-32 px-6 md:px-12 overflow-hidden">
      {grain && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: `url(${grain})`,
            backgroundRepeat: "repeat",
            opacity: 0.34,
          }}
        />
      )}

      <div className="relative z-10 mx-auto max-w-[1312px]">
        <div className="mx-auto flex max-w-xl flex-col items-center justify-center gap-4 text-center">
          <span className="doe-tag">05 · Voices From Our Clients</span>

          <h2 className="font-editorial text-[clamp(40px,4.8vw,74px)] font-normal tracking-[-0.035em] leading-[0.98] text-[#0b0f0d]">
            Trusted by <em className="italic font-light text-[#163f35]">healthcare teams.</em>
          </h2>
        </div>

        <div
          className={cn(
            "mt-10 sm:mt-14 flex max-h-[500px] sm:max-h-[620px] justify-center gap-6 overflow-hidden py-2",
            "mask-[linear-gradient(to_bottom,transparent,black_14%,black_86%,transparent)]",
          )}
        >
          <InfiniteSlider
            className="w-full max-w-sm"
            direction="vertical"
            speed={28}
            speedOnHover={60}
            gap={22}
          >
            {firstColumn.map((testimonial, idx) => (
              <TestimonialsCard
                key={testimonial.title}
                testimonial={testimonial}
                index={idx + 1}
              />
            ))}
          </InfiniteSlider>
          <InfiniteSlider
            className="hidden md:block w-full max-w-sm"
            direction="vertical"
            speed={38}
            speedOnHover={75}
            gap={22}
          >
            {secondColumn.map((testimonial, idx) => (
              <TestimonialsCard
                key={testimonial.title}
                testimonial={testimonial}
                index={idx + 5}
              />
            ))}
          </InfiniteSlider>
          <InfiniteSlider
            className="hidden lg:block w-full max-w-sm"
            direction="vertical"
            speed={32}
            speedOnHover={65}
            gap={22}
          >
            {thirdColumn.map((testimonial, idx) => (
              <TestimonialsCard
                key={testimonial.title}
                testimonial={testimonial}
                index={idx + 9}
              />
            ))}
          </InfiniteSlider>
        </div>
      </div>
    </section>
  );
}

const TORN_BOTTOM_PATH =
  "M0,0 L380,0 L380,6 L364,9 L348,4 L331,11 L314,5 L298,12 L281,6 L263,11 L246,4 L229,10 L212,5 L194,12 L177,6 L159,11 L142,4 L124,10 L107,5 L89,12 L72,6 L54,10 L37,4 L19,11 L0,6 Z";

function TestimonialsCard({
  testimonial,
  index = 1,
  className,
  ...props
}: React.ComponentProps<"figure"> & {
  testimonial: Testimonial;
  index?: number;
}) {
  const { title, quote, name, role, company } = testimonial;
  return (
    <figure
      className={cn(
        "group relative w-full max-w-sm pt-3 transition-transform duration-300 ease-out hover:-translate-y-1",
        className,
      )}
      {...props}
    >
      {/* Mini glossy #163f35 pushpin holding the paper note */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 z-20 -translate-x-1/2"
      >
        <svg width="24" height="24" viewBox="0 0 32 32" className="drop-shadow-[0_3px_4px_rgba(11,15,13,0.28)]">
          <circle cx="16" cy="14" r="7.5" fill="#163f35" />
          <circle cx="16" cy="13" r="6" fill="#1e5447" />
          <ellipse cx="14" cy="11" rx="2.4" ry="1.3" fill="#ffffff" opacity="0.52" />
        </svg>
      </div>

      {/* Cream paper sheet body */}
      <div
        className="relative border border-b-0 border-[rgba(22,63,53,0.14)] bg-[#f2efe6] px-5 sm:px-7 pt-8 pb-6 shadow-[0_10px_26px_-12px_rgba(11,15,13,0.16)] transition-shadow duration-300 group-hover:shadow-[0_16px_34px_-12px_rgba(22,63,53,0.22)]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(22,63,53,0.035) 1px, transparent 0)",
          backgroundSize: "14px 14px",
        }}
      >
        <div className="mb-3 flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#163f35]/70">
            NOTE · {String(index).padStart(2, "0")}
          </span>
        </div>

        <h3 className="font-editorial text-lg sm:text-xl font-normal tracking-[-0.02em] text-[#0b0f0d] mb-2">
          {title}
        </h3>

        <blockquote className="text-sm leading-relaxed text-[#454c48]">
          &ldquo;{quote}&rdquo;
        </blockquote>

        <figcaption className="mt-6 pt-4 border-t border-dashed border-[rgba(22,63,53,0.18)] flex items-center gap-3.5">
          <svg
            aria-hidden="true"
            viewBox="0 0 40 40"
            className="size-10 shrink-0 text-[#163f35]"
            fill="currentColor"
          >
            <path d="M16.8 11.5c-4.9 1.7-8.1 5.8-8.1 11.1 0 3.7 2.4 6.2 5.6 6.2 3 0 5.2-2.2 5.2-5.1 0-2.7-1.9-4.7-4.5-4.9.4-2.3 1.9-4 4.1-4.9l-2.3-2.4zm14.5 0c-4.9 1.7-8.1 5.8-8.1 11.1 0 3.7 2.4 6.2 5.6 6.2 3 0 5.2-2.2 5.2-5.1 0-2.7-1.9-4.7-4.5-4.9.4-2.3 1.9-4 4.1-4.9l-2.3-2.4z" />
          </svg>
          <div className="flex flex-col">
            <cite className="font-semibold text-sm text-[#0b0f0d] not-italic leading-tight">
              {name}
            </cite>
            {(role || company) && (
              <span className="text-[#454c48] text-xs mt-0.5 leading-tight">
                {role}
                {company ? (
                  <span className="text-[#163f35] font-medium">
                    {role ? ` · ${company}` : company}
                  </span>
                ) : null}
              </span>
            )}
          </div>
        </figcaption>
      </div>

      {/* Torn bottom paper edge with white fibre rim */}
      <svg
        aria-hidden="true"
        viewBox="0 0 380 14"
        preserveAspectRatio="none"
        className="block h-[12px] w-full drop-shadow-[0_6px_8px_rgba(11,15,13,0.08)]"
      >
        <path d={TORN_BOTTOM_PATH} fill="#ffffff" transform="translate(0,1.5)" />
        <path d={TORN_BOTTOM_PATH} fill="#f2efe6" />
      </svg>
    </figure>
  );
}

export default TestimonialsSection;
