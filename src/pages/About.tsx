
import modiImage from "../assets/narendra-modi.png";

import {
  CalendarDays,
  MapPin,
  GraduationCap,
  Landmark,
  BookOpen,
  Flag,
  BriefcaseBusiness,
  Users,
} from "lucide-react";

import { useSite } from "../main";
import { SiteContentSections } from "../components/SiteContentSections";
import "./about.css";

export function About() {
  const { page_content: p } = useSite();

  const biography =
    p.about_text ||
    "Narendra Damodardas Modi was born on 17 September 1950 in Vadnagar, Gujarat. He served as Chief Minister of Gujarat from 2001 to 2014 and became Prime Minister of India in May 2014. He began his third term as Prime Minister on 9 June 2024.";

  const milestones = [
    {
      year: "1950",
      title: "Birth in Vadnagar",
      description:
        "Narendra Damodardas Modi was born on 17 September 1950 in Vadnagar, Gujarat.",
      icon: CalendarDays,
    },
    {
      year: "Education",
      title: "Academic Background",
      description:
        "His parliamentary biography records B.A. and M.A. qualifications in Political Science.",
      icon: GraduationCap,
    },
    {
      year: "2001–2014",
      title: "Chief Minister of Gujarat",
      description:
        "He served as Chief Minister of Gujarat from October 2001 to May 2014.",
      icon: Landmark,
    },
    {
      year: "2014",
      title: "First Term as Prime Minister",
      description:
        "He took oath as Prime Minister of India on 26 May 2014.",
      icon: Flag,
    },
    {
      year: "2019",
      title: "Second Term",
      description:
        "He was sworn in for a second term as Prime Minister on 30 May 2019.",
      icon: BriefcaseBusiness,
    },
    {
      year: "2024",
      title: "Third Term",
      description:
        "He took oath as Prime Minister for a third term on 9 June 2024.",
      icon: Users,
    },
  ];

  const focusAreas = [
    {
      title: "Governance",
      description:
        "Government administration, public institutions and delivery of public services.",
      icon: Landmark,
    },
    {
      title: "Development",
      description:
        "Infrastructure, connectivity, technology and economic development initiatives.",
      icon: BriefcaseBusiness,
    },
    {
      title: "Public Welfare",
      description:
        "Government programmes covering healthcare, education, housing and social welfare.",
      icon: Users,
    },
    {
      title: "Education",
      description:
        "Education, learning opportunities and skill development initiatives.",
      icon: BookOpen,
    },
  ];

  return (
    <div className="modi-about-page">

      {/* HERO SECTION */}
      <section className="modi-about-hero">

        {/* LEFT SIDE - BIOGRAPHY */}
        <div className="modi-about-hero-content">
          <span className="modi-about-eyebrow">
            BIOGRAPHY & PUBLIC LIFE
          </span>

          <h1>
            {p.about_title || "About Narendra Modi"}
          </h1>

          <p>{biography}</p>

          <div className="modi-about-hero-meta">
            <span>
              <MapPin size={17} />
              Vadnagar, Gujarat
            </span>

            <span>
              <CalendarDays size={17} />
              Born 17 September 1950
            </span>
          </div>
        </div>

        {/* RIGHT SIDE - NARENDRA MODI IMAGE */}
        <div className="modi-about-hero-decoration">
          <img
            src={modiImage}
            alt="Narendra Modi"
            className="modi-about-portrait"
          />

          <span className="modi-about-decoration-text">
            SERVICE · GOVERNANCE · DEVELOPMENT
          </span>
        </div>

      </section>

      {/* INTRODUCTION */}
      <section className="modi-about-intro">
        <div className="modi-about-intro-heading">
          <span className="modi-about-section-label">
            THE JOURNEY
          </span>

          <h2>
            From Vadnagar to the Prime Minister's Office
          </h2>

          <p>
            Explore the major stages of Narendra Modi's
            personal, political and public life.
          </p>
        </div>

        <div className="modi-about-facts">
          <article className="modi-about-fact">
            <MapPin />
            <div>
              <span>Birthplace</span>
              <h3>Vadnagar, Gujarat</h3>
            </div>
          </article>

          <article className="modi-about-fact">
            <CalendarDays />
            <div>
              <span>Date of Birth</span>
              <h3>17 September 1950</h3>
            </div>
          </article>

          <article className="modi-about-fact">
            <GraduationCap />
            <div>
              <span>Education</span>
              <h3>B.A. and M.A.</h3>
            </div>
          </article>

          <article className="modi-about-fact">
            <Landmark />
            <div>
              <span>Public Office</span>
              <h3>Prime Minister of India</h3>
            </div>
          </article>
        </div>
      </section>

      {/* POLITICAL TIMELINE */}
      <section className="modi-about-timeline-section">
        <div className="modi-about-section-heading">
          <span className="modi-about-section-label">
            IMPORTANT MILESTONES
          </span>

          <h2>Political & Public Journey</h2>

          <p>
            A chronological overview of key milestones
            in Narendra Modi's public career.
          </p>
        </div>

        <div className="modi-about-timeline">
          {milestones.map((item) => {
            const Icon = item.icon;

            return (
              <article
                className="modi-about-timeline-item"
                key={item.year}
              >
                <div className="modi-about-timeline-marker">
                  <Icon size={21} />
                </div>

                <div className="modi-about-timeline-card">
                  <span className="modi-about-year">
                    {item.year}
                  </span>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* PUBLIC WORK AREAS */}
      <section className="modi-about-focus-section">
        <div className="modi-about-section-heading">
          <span className="modi-about-section-label">
            AREAS OF PUBLIC WORK
          </span>

          <h2>Governance & Development Areas</h2>

          <p>
            Explore different areas of government policy
            and public programmes.
          </p>
        </div>

        <div className="modi-about-focus-grid">
          {focusAreas.map((item) => {
            const Icon = item.icon;

            return (
              <article
                className="modi-about-focus-card"
                key={item.title}
              >
                <div className="modi-about-focus-icon">
                  <Icon size={28} />
                </div>

                <h3>{item.title}</h3>

                <p>{item.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      {/* ADMIN-MANAGED ABOUT CONTENT */}
      <SiteContentSections
        sections={p.page_sections?.about || []}
      />

    </div>
  );
}
