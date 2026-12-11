import type { Metadata } from "next";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "About",
  description: "Why ProfitIQS builds business management systems for business owners.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-2xl px-5 py-14 sm:px-8 lg:py-20">
      <Reveal>
        <h1 className="font-display text-3xl font-semibold tracking-tight text-fg sm:text-4xl">About ProfitIQS</h1>
        <div className="mt-8 space-y-5 text-fg-soft">
          <p>
            ProfitIQS exists to turn messy business numbers into practical
            operating visibility. Most business owners can see revenue.
            Fewer can quickly see margin by job or client, where costs
            are growing, and what deserves attention.
          </p>
          <p>
            Instead of one generic spreadsheet template, ProfitIQS builds a
            structured system for each of 21 business categories — because
            what a repair order tracks isn&apos;t what a rental unit
            tracks, isn&apos;t what a billable hour tracks. Each system is
            built around how that specific business actually operates,
            with real dashboards, KPI tracking, and a Business Health Score
            where the tier supports it.
          </p>
          <p>
            Most Excel templates sell for $5–30 — a generic layout, not a
            system. ProfitIQS prices the Complete tier at $249 because it's
            not a template: it's a full industry-specific build, with the
            depth that takes. We haven't found another Excel-based product
            priced that high for a single industry.
          </p>
          <p>
            Every system is a real Excel workbook — no monthly bill, no
            dashboard that logs you out. You receive the actual Excel files
            for your business to use under the included license terms — no
            login or subscription required.
          </p>
          <p>
            ProfitIQS is built and run independently by Sabari B. It isn&apos;t
            a venture-backed company, and it isn&apos;t affiliated with any
            other similarly-named product or software — just one person
            building Excel systems for business owners.
          </p>
        </div>
      </Reveal>
    </div>
  );
}
