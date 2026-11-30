// import { useSite } from '../main';
// import { SiteContentSections } from '../components/SiteContentSections';
// import HeroSection from '../components/HeroSection';
// import HomeServicesStrip from '../components/HomeServicesStrip';
// import LocationsMarquee from '../components/LocationsMarquee';
// import SiteStats from '../components/SiteStats';
// import FeaturedPropertiesSection from '../components/FeaturedPropertiesSection';
// import BlueprintSection from '../components/BlueprintSection';
// import ConstructionWorksSection from '../components/ConstructionWorksSection';
// import CivilServicesSection from '../components/CivilServicesSection';
// import InteriorDesignSection from '../components/InteriorDesignSection';
// import LiftDesignSection from '../components/LiftDesignSection';
// import CustomServicesSection from '../components/CustomServicesSection';
// import ContactCTA from '../components/ContactCTA';

// // Preserve these named exports: other pages may import them from pages/Home.
// export { PropertyCard } from '../components/FeaturedPropertiesSection';
// export { Title } from '../components/HomeShowcase';

// /** Homepage is now an orchestrator. Each visual component owns its CSS in its TSX file. */
// export function Home() {
//   const site = useSite();
//   // Organization and page content are admin-managed JSON objects.
//   const o: any = site.organization || {};
//   const p: any = site.page_content || {};
//   const features: Record<string, any> = o.features || {};

//   const properties = Array.isArray(site.properties) ? site.properties : [];
//   const constructionWorks = Array.isArray(site.construction_works) ? site.construction_works : [];
//   const interiorDesigns = Array.isArray(site.interior_designs) ? site.interior_designs : [];
//   const liftDesigns = Array.isArray(site.lift_designs) ? site.lift_designs : [];
//   const civilServices = Array.isArray(site.civil_services) ? site.civil_services : [];
//   const customPageTypes = Array.isArray(site.custom_page_types) ? site.custom_page_types : [];
//   const customPageEntries = Array.isArray(site.custom_page_entries) ? site.custom_page_entries : [];

//   const locations = [
//     ...(features.properties ? properties : []),
//     ...(features.construction_works ? constructionWorks : []),
//     ...(features.interior_designs ? interiorDesigns : []),
//   ].map((item: any) => item?.location).filter(Boolean);

//   return <>
//     <HeroSection
//       eyebrow={features.civil_services ? 'REAL ESTATE & CIVIL SOLUTIONS' : 'A BIOGRAPHICAL PORTFOLIO ON'}
//       title={p.home_title || o.tagline || 'Find property.\nBuild better.\nLive confidently.'}
//       subtitle={p.home_subtitle || o.about || 'A journey from a humble beginning to leading India in public service'}
//       showPropertySearch={false}
//       showContactButton={true}
//       reviewRating={o.review_rating}
//       reviewCount={o.review_count}
//     />

//     {/* Existing admin-configured home sections are unchanged. */}
//     <SiteContentSections sections={p.page_sections?.home || []} />

//     <LocationsMarquee locations={locations} />
//     {features.home_services && <HomeServicesStrip services={p.home_services || []} />}
//     <SiteStats
//       properties={features.properties ? properties.length : 0}
//       construction={features.construction_works ? constructionWorks.length : 0}
//       interiors={features.interior_designs ? interiorDesigns.length : 0}
//       civilServices={features.civil_services ? civilServices.length : 0}
//     />

//     {features.properties && <FeaturedPropertiesSection properties={properties} />}
//     {(features.properties || features.construction_works || features.civil_services || features.interior_designs || features.lift_designs) &&
//       <BlueprintSection features={features} />}
//     {features.construction_works && <ConstructionWorksSection projects={constructionWorks} />}
//     {features.civil_services && <CivilServicesSection services={civilServices} />}
//     {features.interior_designs && <InteriorDesignSection designs={interiorDesigns} />}
//     {features.lift_designs && <LiftDesignSection designs={liftDesigns} />}
//     {features.custom_pages && <CustomServicesSection types={customPageTypes} entries={customPageEntries} />}
//     {features.contact && <ContactCTA />}
//   </>;
// }







import type { ElementType } from 'react';

import { useSite } from '../main';
import { SiteContentSections } from '../components/SiteContentSections';
import HeroSection from '../components/HeroSection';
import HomeServicesStrip from '../components/HomeServicesStrip';
import LocationsMarquee from '../components/LocationsMarquee';
import SiteStats from '../components/SiteStats';
import FeaturedPropertiesSection from '../components/FeaturedPropertiesSection';
import BlueprintSection from '../components/BlueprintSection';
import ConstructionWorksSection from '../components/ConstructionWorksSection';
import CivilServicesSection from '../components/CivilServicesSection';
import InteriorDesignSection from '../components/InteriorDesignSection';
import LiftDesignSection from '../components/LiftDesignSection';
import CustomServicesSection from '../components/CustomServicesSection';
import ContactCTA from '../components/ContactCTA';

import {
  HeartPulse,
  Smartphone,
  House,
  Droplets,
  Flame,
  Recycle,
  Sprout,
  Landmark,
  Sun,
  Factory,
  Route,
  GraduationCap,
} from 'lucide-react';

export { PropertyCard } from '../components/FeaturedPropertiesSection';
export { Title } from '../components/HomeShowcase';

/* =========================================================
   INITIATIVE TYPE
========================================================= */

type Initiative = {
  title: string;
  date: string;
  description: string;
  icon: ElementType;
};

/* =========================================================
   FIRST SECTION CSS
========================================================= */

const INITIATIVES_CSS = `
.modi-initiatives,
.modi-initiatives * {
  box-sizing: border-box;
}

.modi-initiatives {
  width: 100%;
  padding: 1% 5%;
  background: #ffffff;
  color: #142b45;
}

.modi-initiatives-container {
  width: min(100%, 1200px);
  margin: 0 auto;
}

.modi-initiatives-header {
  max-width: 760px;
  margin-bottom: 40px;
}

.modi-initiatives-eyebrow {
  color: #d87519;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 2px;
  text-transform: uppercase;
}

.modi-initiatives-header h2 {
  margin: 13px 0;
  color: #142b45;
  font-size: clamp(29px, 4vw, 43px);
  font-weight: 850;
  line-height: 1.2;
}

.modi-initiatives-header p {
  margin: 0;
  color: #687784;
  font-size: 15px;
  line-height: 1.8;
}

.modi-initiatives-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 22px;
}

.modi-initiative-card {
  position: relative;
  min-width: 0;
  padding: 26px;
  overflow: hidden;
  border: 1px solid #eee8df;
  border-radius: 15px;
  background: #fffaf4;
  transition: transform .25s ease, box-shadow .25s ease;
}

.modi-initiative-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 12px 28px rgba(20,43,69,.08);
}

.modi-initiative-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.modi-initiative-number {
  color: #d87519;
  font-size: 13px;
  font-weight: 850;
}

.modi-initiative-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 54px;
  height: 54px;
  border-radius: 13px;
  background: #ffeedc;
  color: #e87516;
}

.modi-initiative-card:nth-child(even) .modi-initiative-icon {
  background: #edf6e9;
  color: #138808;
}

.modi-initiative-icon svg {
  width: 27px;
  height: 27px;
}

.modi-initiative-date {
  display: block;
  margin-top: 22px;
  color: #8a969d;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 1px;
}

.modi-initiative-card h3 {
  margin: 10px 0;
  color: #142b45;
  font-size: 19px;
  font-weight: 800;
  line-height: 1.4;
}

.modi-initiative-card p {
  margin: 0;
  color: #687784;
  font-size: 13px;
  line-height: 1.8;
}

@media(max-width: 850px) {
  .modi-initiatives-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media(max-width: 550px) {
  .modi-initiatives {
    padding: 58px 18px;
  }

  .modi-initiatives-grid {
    grid-template-columns: 1fr;
    gap: 15px;
  }
}

@media(prefers-reduced-motion: reduce) {
  .modi-initiative-card {
    transition: none;
  }
}
`;

/* =========================================================
   REUSABLE FIRST INITIATIVE SECTION
========================================================= */

function InitiativeSection({
  title,
  eyebrow,
  description,
  initiatives,
}: {
  title: string;
  eyebrow: string;
  description: string;
  initiatives: Initiative[];
}) {
  return (
    <section className="modi-initiatives">
      <style>{INITIATIVES_CSS}</style>

      <div className="modi-initiatives-container">
        <div className="modi-initiatives-header">
          <span className="modi-initiatives-eyebrow">
            {eyebrow}
          </span>

          <h2>{title}</h2>

          <p>{description}</p>
        </div>

        <div className="modi-initiatives-grid">
          {initiatives.map((item, index) => {
            const Icon = item.icon;

            return (
              <article
                className="modi-initiative-card"
                key={item.title}
              >
                <div className="modi-initiative-top">
                  <span className="modi-initiative-number">
                    PROGRAMME {String(index + 1).padStart(2, '0')}
                  </span>

                  <div className="modi-initiative-icon">
                    <Icon />
                  </div>
                </div>

                <span className="modi-initiative-date">
                  {item.date}
                </span>

                <h3>{item.title}</h3>

                <p>{item.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   PUBLIC WELFARE INITIATIVES
========================================================= */

function PublicInitiativesSection() {
  const initiatives: Initiative[] = [
    {
      title: 'Ayushman Bharat',
      date: 'LAUNCHED IN 2018',
      description:
        'A national healthcare initiative that includes PM-JAY, providing eligible families with health coverage for specified hospitalisation expenses.',
      icon: HeartPulse,
    },
    {
      title: 'Digital India',
      date: 'LAUNCHED 1 JULY 2015',
      description:
        'An initiative to expand digital infrastructure, improve online access to government services and promote digital empowerment.',
      icon: Smartphone,
    },
    {
      title: 'Pradhan Mantri Awas Yojana',
      date: 'LAUNCHED IN 2015',
      description:
        'A housing programme aimed at supporting eligible households in accessing affordable pucca homes.',
      icon: House,
    },
    {
      title: 'Jal Jeevan Mission',
      date: 'LAUNCHED 15 AUGUST 2019',
      description:
        'A programme focused on providing functional household tap water connections in rural India.',
      icon: Droplets,
    },
    {
      title: 'Pradhan Mantri Ujjwala Yojana',
      date: 'LAUNCHED IN MAY 2016',
      description:
        'A scheme that supports eligible women from poor households in obtaining LPG connections.',
      icon: Flame,
    },
    {
      title: 'Swachh Bharat Mission',
      date: 'LAUNCHED 2 OCTOBER 2014',
      description:
        'A nationwide cleanliness and sanitation mission focused on sanitation infrastructure and improved hygiene practices.',
      icon: Recycle,
    },
  ];

  return (
    <InitiativeSection
      eyebrow="PUBLIC WELFARE INITIATIVES"
      title="Transforming Lives Through Public Welfare"
      description="Explore major initiatives focused on healthcare, digital access, housing, clean water, clean cooking fuel and sanitation."
      initiatives={initiatives}
    />
  );
}

/* =========================================================
   SECOND DEVELOPMENT SECTION CSS
   EDITORIAL / OPEN ROW DESIGN
========================================================= */

const DEVELOPMENT_CSS = `
.modi-development,
.modi-development * {
  box-sizing: border-box;
}

.modi-development {
  width: 100%;
  padding: 1% 5%;
  background: #fffaf4;
  color: #172e47;
}

.modi-development-container {
  width: min(100%, 1180px);
  margin: 0 auto;
}

.modi-development-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 25px;
  margin-bottom: 42px;
}

.modi-development-heading {
  max-width: 750px;
}

.modi-development-eyebrow {
  color: #c87527;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 2px;
}

.modi-development-heading h2 {
  margin: 14px 0;
  color: #172e47;
  font-size: clamp(30px, 4vw, 44px);
  font-weight: 850;
  line-height: 1.2;
}

.modi-development-heading p {
  max-width: 650px;
  margin: 0;
  color: #71808d;
  font-size: 15px;
  line-height: 1.8;
}

.modi-development-count {
  flex-shrink: 0;
  color: #138808;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 1px;
}

.modi-development-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: 55px;
}

.modi-development-card {
  display: grid;
  grid-template-columns: 62px minmax(0, 1fr) 42px;
  align-items: start;
  gap: 15px;
  min-width: 0;
  padding: 28px 0;
  border: 0;
  border-bottom: 1px solid #e9dfd2;
  border-radius: 0;
  background: transparent;
  box-shadow: none;
  transition: transform .25s ease;
}

.modi-development-card:hover {
  transform: translateX(5px);
  box-shadow: none;
}

.modi-development-top {
  display: contents;
}

.modi-development-number {
  grid-column: 1;
  grid-row: 1 / span 3;
  color: #d9b991;
  font-size: 38px;
  font-weight: 850;
  line-height: 1;
  letter-spacing: -2px;
}

.modi-development-icon {
  grid-column: 3;
  grid-row: 1 / span 3;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background: #ffeedb;
  color: #df781e;
}

.modi-development-card:nth-child(even) .modi-development-icon {
  background: #eaf4e8;
  color: #138808;
}

.modi-development-icon svg {
  width: 22px;
  height: 22px;
}

.modi-development-date {
  display: block;
  margin: 0 0 9px;
  color: #c87527;
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 1px;
  line-height: 1.6;
}

.modi-development-card h3 {
  margin: 0 0 9px;
  color: #172e47;
  font-size: 18px;
  font-weight: 800;
  line-height: 1.4;
}

.modi-development-card p {
  margin: 0;
  color: #71808d;
  font-size: 13px;
  line-height: 1.8;
}

.modi-development-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  margin-top: 28px;
  padding-top: 18px;
}

.modi-development-bottom p {
  margin: 0;
  color: #818b92;
  font-size: 11px;
  line-height: 1.7;
}

.modi-development-accent {
  width: 80px;
  height: 3px;
  flex-shrink: 0;
  background: linear-gradient(90deg, #ff9933, #138808);
}

@media(max-width: 760px) {
  .modi-development-grid {
    grid-template-columns: 1fr;
    column-gap: 0;
  }

  .modi-development-header {
    align-items: flex-start;
    flex-direction: column;
  }
}

@media(max-width: 520px) {
  .modi-development {
    padding: 60px 18px;
  }

  .modi-development-card {
    grid-template-columns: 43px minmax(0, 1fr) 32px;
    gap: 10px;
    padding: 23px 0;
  }

  .modi-development-number {
    font-size: 29px;
  }

  .modi-development-icon {
    width: 32px;
    height: 32px;
  }

  .modi-development-icon svg {
    width: 18px;
    height: 18px;
  }

  .modi-development-card h3 {
    font-size: 16px;
  }
}

@media(prefers-reduced-motion: reduce) {
  .modi-development-card {
    transition: none;
  }
}
`;

/* =========================================================
   INCLUSIVE DEVELOPMENT SECTION
========================================================= */

function InclusiveDevelopmentSection() {
  const initiatives: Initiative[] = [
    {
      title: 'PM-KISAN Samman Nidhi',
      date: 'OPERATIONAL FROM 1 DECEMBER 2018',
      description:
        'Provides eligible landholding farmer families with income support of ₹6,000 per year in three equal instalments through direct benefit transfer.',
      icon: Sprout,
    },
    {
      title: 'Pradhan Mantri Jan Dhan Yojana',
      date: 'LAUNCHED 28 AUGUST 2014',
      description:
        'Expands access to basic bank accounts, financial literacy and eligible social security benefits through a national financial inclusion programme.',
      icon: Landmark,
    },
    {
      title: 'PM Surya Ghar: Muft Bijli Yojana',
      date: 'LAUNCHED 13 FEBRUARY 2024',
      description:
        'Promotes rooftop solar installations for residential households, with central financial assistance for eligible consumers.',
      icon: Sun,
    },
    {
      title: 'PM Formalisation of Micro Food Processing Enterprises',
      date: 'INTRODUCED IN 2020',
      description:
        'Supports eligible micro food-processing enterprises with financial, technical and business assistance for upgrading and formalisation.',
      icon: Factory,
    },
    {
      title: 'PMGSY-III',
      date: 'LAUNCHED IN 2019',
      description:
        'The third phase of the rural roads programme focuses on consolidating important rural routes connecting habitations with social and economic infrastructure.',
      icon: Route,
    },
    {
      title: 'Skill India Mission',
      date: 'LAUNCHED 15 JULY 2015',
      description:
        'Promotes vocational training and skill development to improve access to employment-oriented learning and industry-relevant skills.',
      icon: GraduationCap,
    },
  ];

  return (
    <section className="modi-development">
      <style>{DEVELOPMENT_CSS}</style>

      <div className="modi-development-container">

        <div className="modi-development-header">
          <div className="modi-development-heading">
            <span className="modi-development-eyebrow">
              INCLUSIVE GROWTH & DEVELOPMENT
            </span>

            <h2>Building Opportunities for Every Indian</h2>

            <p>
              Explore programmes supporting farmers, financial inclusion,
              renewable energy, rural connectivity, entrepreneurship
              and skill development.
            </p>
          </div>

          <div className="modi-development-count">
            06 NATIONAL PROGRAMMES
          </div>
        </div>

        <div className="modi-development-grid">
          {initiatives.map((item, index) => {
            const Icon = item.icon;

            return (
              <article
                className="modi-development-card"
                key={item.title}
              >
                <div className="modi-development-top">
                  <span className="modi-development-number">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <div className="modi-development-icon">
                    <Icon />
                  </div>
                </div>

                <div>
                  <span className="modi-development-date">
                    {item.date}
                  </span>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>
                </div>
              </article>
            );
          })}
        </div>

        <div className="modi-development-bottom">
          <p>
            PUBLIC WELFARE · NATIONAL DEVELOPMENT · INCLUSIVE GROWTH
          </p>

          <div className="modi-development-accent" />
        </div>

      </div>
    </section>
  );
}

/* =========================================================
   HOME PAGE
   EXISTING BACKEND FUNCTIONALITY PRESERVED
========================================================= */

export function Home() {
  const site = useSite();

  const o: any = site.organization || {};
  const p: any = site.page_content || {};

  const features: Record<string, any> = o.features || {};

  const properties = Array.isArray(site.properties)
    ? site.properties
    : [];

  const constructionWorks = Array.isArray(site.construction_works)
    ? site.construction_works
    : [];

  const interiorDesigns = Array.isArray(site.interior_designs)
    ? site.interior_designs
    : [];

  const liftDesigns = Array.isArray(site.lift_designs)
    ? site.lift_designs
    : [];

  const civilServices = Array.isArray(site.civil_services)
    ? site.civil_services
    : [];

  const customPageTypes = Array.isArray(site.custom_page_types)
    ? site.custom_page_types
    : [];

  const customPageEntries = Array.isArray(site.custom_page_entries)
    ? site.custom_page_entries
    : [];

  const locations = [
    ...(features.properties ? properties : []),
    ...(features.construction_works ? constructionWorks : []),
    ...(features.interior_designs ? interiorDesigns : []),
  ]
    .map((item: any) => item?.location)
    .filter(Boolean);

  return (
    <>
      {/* HERO SECTION */}
      <HeroSection
        eyebrow={
          features.civil_services
            ? 'REAL ESTATE & CIVIL SOLUTIONS'
            : 'A BIOGRAPHICAL PORTFOLIO ON'
        }
        title={
          p.home_title ||
          o.tagline ||
          'Find property.\nBuild better.\nLive confidently.'
        }
        subtitle={
          p.home_subtitle ||
          o.about ||
          'A journey from a humble beginning to leading India in public service'
        }
        showPropertySearch={false}
        showContactButton={true}
        reviewRating={o.review_rating}
        reviewCount={o.review_count}
      />

      {/* ADMIN-MANAGED HOME CONTENT */}
      <SiteContentSections
        sections={p.page_sections?.home || []}
      />

      {/* LOCATIONS */}
      <LocationsMarquee locations={locations} />

      {/* HOME SERVICES */}
      {features.home_services && (
        <HomeServicesStrip
          services={p.home_services || []}
        />
      )}

      {/* SITE STATISTICS */}
      <SiteStats
        properties={features.properties ? properties.length : 0}
        construction={
          features.construction_works
            ? constructionWorks.length
            : 0
        }
        interiors={
          features.interior_designs
            ? interiorDesigns.length
            : 0
        }
        civilServices={
          features.civil_services
            ? civilServices.length
            : 0
        }
      />

      {/* FEATURED PROPERTIES */}
      {features.properties && (
        <FeaturedPropertiesSection
          properties={properties}
        />
      )}

      {/* BLUEPRINT */}
      {(
        features.properties ||
        features.construction_works ||
        features.civil_services ||
        features.interior_designs ||
        features.lift_designs
      ) && (
        <BlueprintSection features={features} />
      )}

      {/* CONSTRUCTION WORKS */}
      {features.construction_works && (
        <ConstructionWorksSection
          projects={constructionWorks}
        />
      )}

      {/* CIVIL SERVICES */}
      {features.civil_services && (
        <CivilServicesSection
          services={civilServices}
        />
      )}

      {/* INTERIOR DESIGNS */}
      {features.interior_designs && (
        <InteriorDesignSection
          designs={interiorDesigns}
        />
      )}

      {/* LIFT DESIGNS */}
      {features.lift_designs && (
        <LiftDesignSection
          designs={liftDesigns}
        />
      )}

      {/* ADMIN-MANAGED CUSTOM SERVICES */}
      {features.custom_pages && (
        <CustomServicesSection
          types={customPageTypes}
          entries={customPageEntries}
        />
      )}

      {/* PUBLIC WELFARE PROGRAMMES */}
      <PublicInitiativesSection />

      {/* OTHER DEVELOPMENT PROGRAMMES */}
      <InclusiveDevelopmentSection />

      {/* CONTACT CTA */}
      {features.contact && <ContactCTA />}
    </>
  );
}
