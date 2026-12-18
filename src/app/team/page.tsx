import type { Metadata } from "next";
import { Figure } from "@/components/figure";
import { PageHeading } from "@/components/page-heading";
import { SectionHeading } from "@/components/section-heading";
import { REPORT_FIGURES } from "@/data/results";
import { SITE_IDENTITY, TEAM_DATA } from "@/data/project";
import { getFigureAvailabilityMap } from "@/lib/static-assets";

export const metadata: Metadata = {
  title: "Team",
  description:
    "Project team members, academic guides, Head of Department, and institutional details from KLE Technological University.",
};

export default function TeamPage() {
  const availability = getFigureAvailabilityMap();
  const logoFigure = REPORT_FIGURES["kle-logo"];

  return (
    <div>
      <PageHeading
        eyebrow={SITE_IDENTITY.courseCode}
        title="Project team, guides, and department"
        description="Official attribution as recorded on the title page, certificate, and acknowledgement of the Senior Design Project report."
      />

      {/* Section 1: Project identity */}
      <section aria-labelledby="project-identity-heading" className="bg-[#101010]">
        <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8">
          <SectionHeading
            id="project-identity-heading"
            eyebrow="Institutional Context"
            title="Project identity"
          />

          <div className="grid items-start gap-8 lg:grid-cols-12">
            <div className="rounded-[8px] border border-[#3d3a39] bg-[#1a1a1a] p-6 lg:col-span-7">
              <dl className="space-y-4 text-[15px]">
                <div>
                  <dt className="font-mono text-[12px] uppercase tracking-[0.08em] text-[#8b949e]">
                    Course
                  </dt>
                  <dd className="mt-1 font-semibold text-[#ffffff]">
                    {SITE_IDENTITY.courseCode}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[12px] uppercase tracking-[0.08em] text-[#8b949e]">
                    Report Title
                  </dt>
                  <dd className="mt-1 font-semibold text-[#ffffff]">
                    {SITE_IDENTITY.fullTitle}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[12px] uppercase tracking-[0.08em] text-[#8b949e]">
                    Degree Programme
                  </dt>
                  <dd className="mt-1 text-[#f2f2f2]">{SITE_IDENTITY.degree}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[12px] uppercase tracking-[0.08em] text-[#8b949e]">
                    Department
                  </dt>
                  <dd className="mt-1 text-[#f2f2f2]">{SITE_IDENTITY.department}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[12px] uppercase tracking-[0.08em] text-[#8b949e]">
                    University
                  </dt>
                  <dd className="mt-1 text-[#f2f2f2]">{SITE_IDENTITY.university}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[12px] uppercase tracking-[0.08em] text-[#8b949e]">
                    Academic Year
                  </dt>
                  <dd className="mt-1 font-mono text-[#f2f2f2]">
                    {SITE_IDENTITY.academicYear}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-5">
              <Figure
                figure={logoFigure}
                hasStaticFile={availability[logoFigure.id]}
                compact
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Project team */}
      <section
        aria-labelledby="project-team-heading"
        className="section-dashed-divider bg-[#101010]"
      >
        <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8">
          <SectionHeading
            id="project-team-heading"
            eyebrow="Submitted By"
            title={TEAM_DATA.projectTeamLabel}
          />

          <div className="grid gap-6 sm:grid-cols-3">
            {TEAM_DATA.students.map((student, index) => (
              <article
                key={student}
                className="rounded-[8px] border border-[#3d3a39] bg-[#101010] p-6"
              >
                <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-[#8b949e]">
                  Member 0{index + 1}
                </p>
                <h3 className="mt-2 text-[22px] font-semibold leading-[30px] text-[#ffffff]">
                  {student}
                </h3>
                <p className="mt-2 text-[14px] text-[#bdbdbd]">
                  {SITE_IDENTITY.degree}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3 & 4: Project guides, Head of Department, and acknowledgement */}
      <section
        aria-labelledby="guides-hod-heading"
        className="section-dashed-divider bg-[#101010]"
      >
        <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8">
          <SectionHeading
            id="guides-hod-heading"
            eyebrow="Supervision & Leadership"
            title="Project guides and department leadership"
          />

          <div className="grid gap-6 md:grid-cols-3">
            {TEAM_DATA.guides.map((guide) => (
              <article
                key={guide.name}
                className="rounded-[8px] border border-[#3d3a39] bg-[#101010] p-6"
              >
                <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-[#00d992]">
                  {guide.role}
                </p>
                <h3 className="mt-2 text-[20px] font-semibold text-[#ffffff]">
                  {guide.name}
                </h3>
                <p className="mt-2 text-[14px] text-[#bdbdbd]">
                  {SITE_IDENTITY.department}
                </p>
              </article>
            ))}

            <article className="rounded-[8px] border border-[#3d3a39] bg-[#101010] p-6">
              <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-[#8b949e]">
                {TEAM_DATA.hod.role}
              </p>
              <h3 className="mt-2 text-[20px] font-semibold text-[#ffffff]">
                {TEAM_DATA.hod.name}
              </h3>
              <p className="mt-2 text-[14px] text-[#bdbdbd]">
                {SITE_IDENTITY.department}
              </p>
            </article>
          </div>

          <div className="mt-8 rounded-[8px] border border-[#3d3a39] bg-[#1a1a1a] p-6">
            <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-[#8b949e]">
              Acknowledgement
            </p>
            <p className="mt-2 text-[15px] leading-[24px] text-[#bdbdbd]">
              {TEAM_DATA.acknowledgement}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
