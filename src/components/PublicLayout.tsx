

// import { useState } from "react";
// import { NavLink, Outlet } from "react-router-dom";
// import { Building2, Menu, X } from "lucide-react";

// export function PublicLayout() {
//   const [open, setOpen] = useState(false);

//   return (
//     <>
//       <style>{`
//         * {
//           box-sizing: border-box;
//         }

//         body {
//           margin: 0;
//           font-family: Arial, sans-serif;
//         }

//         /* =================================
//            BJP THEME NAVBAR
//         ================================= */

//         .bjp-navbar {
//           width: calc(100% - 12px);
//           height: 78px;
//           margin: 6px auto 0;
//           padding: 0 24px;

//           display: flex;
//           align-items: center;
//           justify-content: space-between;

//           background: #FFFCF7;

//           border-top: 5px solid #FF9933;
//           border-bottom: 4px solid #138808;
//           border-left: 1px solid #E8E2D9;
//           border-right: 1px solid #E8E2D9;

//           border-radius: 15px;
//           box-shadow: 0 3px 12px rgba(0,0,0,0.04);
//         }

//         /* LOGO AND TITLE */
//         .bjp-brand {
//           display: flex;
//           align-items: center;
//           gap: 12px;

//           color: #17324D;
//           text-decoration: none;
//           font-size: 25px;
//           font-weight: 600;
//           white-space: nowrap;
//           flex-shrink: 0;
//         }

//         .bjp-logo {
//           width: 29px;
//           height: 29px;
//           color: #E87500;
//           stroke-width: 2.5;
//         }

//         /* NAVIGATION */
//         .bjp-nav {
//           display: flex;
//           align-items: center;
//           gap: 5px;
//         }

//         .bjp-nav a {
//           text-decoration: none;
//           color: #17324D;

//           font-size: 18px;
//           font-weight: 600;

//           padding: 11px 12px;
//           border-radius: 10px;
//           white-space: nowrap;

//           transition: all 0.25s ease;
//         }

//         /* HOVER */
//         .bjp-nav a:hover {
//           color: #B85A00;
//           background: #FFF0DF;
//         }

//         /* ACTIVE LINK */
//         .bjp-nav a.active:not(.bjp-contact) {
//           color: #B85A00;
//           background: #FFE8D1;
//         }

//         /* CONTACT BUTTON */
//         .bjp-nav a.bjp-contact {
//           background: #17324D;
//           color: #FFFFFF;

//           padding: 13px 20px;
//           border-radius: 10px;
//           margin-left: 5px;
//         }

//         .bjp-nav a.bjp-contact:hover {
//           background: #176B45;
//           color: #FFFFFF;
//         }

//         /* MOBILE MENU BUTTON */
//         .bjp-menu {
//           display: none;
//           border: 1px solid #FF9933;
//           background: #FFF0DF;
//           color: #17324D;
//           border-radius: 8px;
//           padding: 9px;
//           cursor: pointer;
//         }

//         /* MAIN CONTENT */
//         .bjp-main {
//           min-height: 60vh;
//         }

//         /* FOOTER */
//         .bjp-footer {
//           padding: 25px;
//           text-align: center;
//           background: #17324D;
//           color: #FFFFFF;
//           border-top: 4px solid #FF9933;
//         }

//         /* =================================
//            TABLET RESPONSIVE
//         ================================= */

//         @media (max-width: 900px) {
//           .bjp-navbar {
//             padding: 0 14px;
//           }

//           .bjp-brand {
//             font-size: 21px;
//             gap: 8px;
//           }

//           .bjp-logo {
//             width: 26px;
//             height: 26px;
//           }

//           .bjp-nav {
//             gap: 2px;
//           }

//           .bjp-nav a {
//             font-size: 15px;
//             padding: 10px 8px;
//           }

//           .bjp-nav a.bjp-contact {
//             padding: 11px 14px;
//           }
//         }

//         /* =================================
//            MOBILE RESPONSIVE
//         ================================= */

//         @media (max-width: 650px) {
//           .bjp-navbar {
//             height: auto;
//             min-height: 70px;
//             padding: 12px 15px;
//             flex-wrap: wrap;
//             position: relative;
//           }

//           .bjp-brand {
//             font-size: 21px;
//           }

//           .bjp-menu {
//             display: flex;
//             align-items: center;
//             justify-content: center;
//           }

//           .bjp-nav {
//             display: none;
//             width: 100%;
//             flex-direction: column;
//             align-items: stretch;
//             gap: 5px;
//             padding-top: 12px;
//           }

//           .bjp-nav.open {
//             display: flex;
//           }

//           .bjp-nav a {
//             width: 100%;
//             font-size: 15px;
//             padding: 11px;
//           }

//           .bjp-nav a.bjp-contact {
//             margin-left: 0;
//             text-align: center;
//           }
//         }
//       `}</style>

//       {/* NAVBAR */}
//       <header className="bjp-navbar">

//         {/* LOGO */}
//         <NavLink to="/" className="bjp-brand">
//           <Building2 className="bjp-logo" />
//           <span>Portfolio - 6</span>
//         </NavLink>

//         {/* MOBILE MENU */}
//         <button
//           className="bjp-menu"
//           onClick={() => setOpen(!open)}
//           aria-label="Toggle navigation"
//           aria-expanded={open}
//           type="button"
//         >
//           {open ? <X size={24} /> : <Menu size={24} />}
//         </button>

//         {/* NAVIGATION LINKS */}
//         <nav
//           className={`bjp-nav ${open ? "open" : ""}`}
//           onClick={() => setOpen(false)}
//         >
//           <NavLink to="/" end>
//             Home
//           </NavLink>

//           <NavLink to="/services">
//             Party Services
//           </NavLink>

//           <NavLink to="/gallery">
//             Gallery
//           </NavLink>

//           <NavLink to="/about">
//             About
//           </NavLink>

//           <NavLink to="/contact" className="bjp-contact">
//             Contact
//           </NavLink>
//         </nav>
//       </header>

//       {/* PAGE CONTENT */}
//       <main className="bjp-main">
//         <Outlet />
//       </main>

//       {/* FOOTER */}
//       <footer className="bjp-footer">
//         <p>Portfolio - 6</p>
//       </footer>
//     </>
//   );
// }

// export default PublicLayout;






// import { useState } from "react";
// import { NavLink, Outlet } from "react-router-dom";

// export function PublicLayout() {
//   const [open, setOpen] = useState(false);

//   return (
//     <>
//       <style>{`

//         * {
//           box-sizing: border-box;
//         }

//         html {
//           scroll-behavior: smooth;
//         }

//         body {
//           margin: 0;
//           font-family: Arial, Helvetica, sans-serif;
//         }

//         /* =================================
//            PAGE WRAPPER
//            Navbar stops before the footer
//         ================================= */

//         .modi-page-content {
//           position: relative;
//           width: 100%;
//         }

//         /* =================================
//            NAVBAR
//         ================================= */

//         .modi-navbar {
//           width: calc(100% - 16px);
//           min-height: 78px;
//           margin: 6px auto 0;
//           padding: 0 25px;

//           display: flex;
//           align-items: center;
//           justify-content: space-between;

//           background: #FFFCF7;

//           border-top: 5px solid #FF9933;
//           border-bottom: 4px solid #138808;
//           border-left: 1px solid #E8E2D9;
//           border-right: 1px solid #E8E2D9;

//           border-radius: 15px;

//           position: sticky;
//           top: 0;
//           z-index: 1000;

//           box-shadow: 0 3px 12px rgba(0, 0, 0, 0.04);
//         }

//         /* BRAND */

//         .modi-brand {
//           display: flex;
//           align-items: center;
//           gap: 12px;

//           color: #17324D;
//           text-decoration: none;

//           font-size: 23px;
//           font-weight: 800;
//           letter-spacing: 0.5px;
//           white-space: nowrap;
//         }

//         .modi-brand-icon {
//           width: 32px;
//           height: 32px;

//           display: flex;
//           align-items: center;
//           justify-content: center;

//           color: #E87500;
//           font-size: 29px;
//         }

//         /* NAVIGATION LINKS */

//         .modi-nav {
//           display: flex;
//           align-items: center;
//           gap: 7px;
//         }

//         .modi-nav a {
//           text-decoration: none;
//           color: #17324D;

//           font-size: 16px;
//           font-weight: 700;

//           padding: 12px 13px;
//           border-radius: 9px;
//           white-space: nowrap;

//           transition: all 0.25s ease;
//         }

//         .modi-nav a:hover {
//           color: #B85A00;
//           background: #FFF0DF;
//         }

//         .modi-nav a.active:not(.modi-contact) {
//           color: #B85A00;
//           background: #FFE8D1;
//         }

//         /* CONTACT BUTTON */

//         .modi-nav a.modi-contact {
//           background: #17324D;
//           color: #FFFFFF;
//           padding: 13px 21px;
//         }

//         .modi-nav a.modi-contact:hover {
//           background: #176B45;
//           color: #FFFFFF;
//         }

//         /* MOBILE MENU BUTTON */

//         .modi-menu {
//           display: none;

//           border: 1px solid #FF9933;
//           background: #FFF0DF;
//           color: #17324D;

//           border-radius: 8px;
//           padding: 9px;

//           font-size: 24px;
//           cursor: pointer;
//           line-height: 1;
//         }

//         /* =================================
//            MAIN CONTENT
//         ================================= */

//         .modi-main {
//           min-height: 60vh;
//           width: 100%;
//         }

//         /* =================================
//            EMPTY PEACH FOOTER
//         ================================= */

//         .modi-footer {
//           width: 100%;
//           min-height: 180px;

//           background: #FFEBE3;

//           margin: 0;
//           padding: 0;
//         }

//         /* =================================
//            TABLET RESPONSIVE
//         ================================= */

//         @media (max-width: 1050px) {

//           .modi-navbar {
//             padding: 0 15px;
//           }

//           .modi-brand {
//             font-size: 19px;
//           }

//           .modi-nav {
//             gap: 2px;
//           }

//           .modi-nav a {
//             font-size: 14px;
//             padding: 10px 8px;
//           }

//         }

//         /* =================================
//            MOBILE RESPONSIVE
//         ================================= */

//         @media (max-width: 700px) {

//           .modi-navbar {
//             min-height: 70px;
//             height: auto;
//             padding: 12px 15px;
//             flex-wrap: wrap;
//           }

//           .modi-brand {
//             font-size: 19px;
//           }

//           .modi-brand-icon {
//             width: 27px;
//             height: 27px;
//           }

//           .modi-menu {
//             display: flex;
//             align-items: center;
//             justify-content: center;
//           }

//           .modi-nav {
//             display: none;

//             width: 100%;

//             flex-direction: column;
//             align-items: stretch;

//             gap: 5px;
//             padding-top: 14px;
//           }

//           .modi-nav.open {
//             display: flex;
//           }

//           .modi-nav a {
//             width: 100%;
//             padding: 12px;
//             font-size: 15px;
//           }

//           .modi-nav a.modi-contact {
//             text-align: center;
//           }

//           .modi-footer {
//             min-height: 140px;
//           }

//         }

//       `}</style>

//       {/* =================================
//           STICKY NAVBAR + PAGE CONTENT
//       ================================= */}

//       <div className="modi-page-content">

//         {/* NAVBAR */}

//         <header className="modi-navbar">

//           <NavLink
//             to="/"
//             className="modi-brand"
//             onClick={() => setOpen(false)}
//           >
//             <span className="modi-brand-icon">▦</span>
//             <span>NARENDRA MODI</span>
//           </NavLink>

//           {/* MOBILE MENU */}

//           <button
//             className="modi-menu"
//             onClick={() => setOpen(!open)}
//             aria-label="Toggle navigation"
//             aria-expanded={open}
//             type="button"
//           >
//             {open ? "×" : "☰"}
//           </button>

//           {/* NAVIGATION LINKS */}

//           <nav
//             className={`modi-nav ${open ? "open" : ""}`}
//             onClick={() => setOpen(false)}
//           >
//             <NavLink to="/" end>
//               Home
//             </NavLink>

//             <NavLink to="/services">
//               Party Services
//             </NavLink>

//             <NavLink to="/gallery">
//               Gallery
//             </NavLink>

//             <NavLink to="/about">
//               Journey
//             </NavLink>

//             <NavLink to="/contact" className="modi-contact">
//               Contact
//             </NavLink>
//           </nav>

//         </header>

//         {/* PAGE CONTENT */}

//         <main className="modi-main">
//           <Outlet />
//         </main>

//       </div>

//       {/* =================================
//           EMPTY PEACH FOOTER
//       ================================= */}

//       <footer
//         className="modi-footer"
//         id="footer"
//         aria-label="Footer"
//       />

//     </>
//   );
// }

// export default PublicLayout;








// import {useState} from 'react';
// import {NavLink,Outlet,useLocation} from 'react-router-dom';
// import {Building2,Mail,Menu,Phone,X} from 'lucide-react';
// import {useSite} from '../main';
// import {FoundationHomeHighlights} from './FoundationHomeHighlights';

// // Foundation pages share the main navigation and its blue theme.
// // The API supplies only active, published, main-menu-enabled Foundation pages.
// export function PublicLayout(){
//  const {organization:o,custom_page_types:customTypes=[],page_content:p={},foundation_navigation:foundationPages=[]}=useSite();
//  const [open,setOpen]=useState(false);
//  const location=useLocation();
//  const f=o.features||{};
//  const visible=(slug:'home'|'about'|'contact'|'gallery')=>p.page_visibility?.[slug]!==false;
//  const isFoundation=location.pathname.startsWith('/foundation');
//  const onCivil=['/civil-works','/interior-designs','/lift-designs','/services/'].some(path=>location.pathname.startsWith(path));
//  const services=[f.properties&&'Real estate',f.civil_services&&'Civil works',f.construction_works&&'Construction works',f.interior_designs&&'Interior design',f.lift_designs&&'Lift design',f.home_services&&'Property services',f.foundation&&'Charity & Foundation'].filter(Boolean).join(' · ');
//  return <>
//   <div className="top"><span>{services||'Professional property solutions'}</span>{onCivil||isFoundation?<span>Explore our work · Send an inquiry</span>:<span><Phone/> {o.phone} <Mail/> {o.email}</span>}</div>
//   <header className="org-public-header"><NavLink className="brand" to="/"><Building2/><b>{o.name}<small>{o.tagline}</small></b></NavLink>
//    <button type="button" className="menu" aria-label="Toggle navigation" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
//    <nav className={`org-primary-nav ${open?'open':''}`} aria-label="Main website navigation" onClick={event=>{if((event.target as HTMLElement).closest('a'))setOpen(false)}}>
//     {visible('home')&&<NavLink to="/">Home</NavLink>}
//     {f.properties&&<NavLink to="/properties">Properties</NavLink>}
//     {f.civil_services&&<NavLink to="/civil-works">Civil Works</NavLink>}
//     {f.construction_works&&<NavLink to="/construction-works">Construction Works</NavLink>}
//     {f.interior_designs&&<NavLink to="/interior-designs">Interior Design</NavLink>}
//     {f.lift_designs&&<NavLink to="/lift-designs">Lift Design</NavLink>}
//     {f.custom_pages&&customTypes.map((page:any)=><NavLink key={page.id} to={`/services/${page.slug}`}>{page.name}</NavLink>)}
//     {f.custom_content_pages&&(p.custom_content_pages||[]).filter((page:any)=>page.published&&page.show_in_nav).map((page:any)=><NavLink key={page.id} to={`/pages/${page.slug}`}>{page.menu_label||page.title}</NavLink>)}
//     {f.foundation&&(foundationPages as any[]).filter(page=>!['home','about-us','contact'].includes(page.slug)).map(page=><NavLink
//       key={`foundation-${page.slug}`} to={`/foundation/${page.slug}`} className="org-foundation-link">{page.title}</NavLink>)}
//     {f.gallery&&visible('gallery')&&<NavLink to="/gallery">Gallery</NavLink>}
//     {f.about&&visible('about')&&<NavLink to="/about">About</NavLink>}
//     {f.contact&&visible('contact')&&<NavLink className="nav-cta" to="/contact">Contact</NavLink>}
//    </nav>
//   </header><main><Outlet/>{f.foundation&&location.pathname==='/'&&visible('home')&&<FoundationHomeHighlights/>}</main>
//   <footer><div className="brand"><Building2/><b>{o.name}<small>{o.tagline}</small></b></div><p>{o.address}, {o.city}, {o.state}</p><a href="/login">Admin login</a></footer>
//  </>;
// }








// import { useState } from "react";
// import { NavLink, Outlet, useLocation } from "react-router-dom";
// import { Menu, X } from "lucide-react";
// import { useSite } from "../main";
// import { FoundationHomeHighlights } from "./FoundationHomeHighlights";
// import "../styles.css";
// export function PublicLayout() {
//   const {
//     organization: o = {},
//     custom_page_types: customTypes = [],
//     page_content: p = {},
//     foundation_navigation: foundationPages = [],
//   } = useSite();

//   const [open, setOpen] = useState(false);
//   const location = useLocation();

//   const f = o.features || {};

//   const visible = (
//     slug: "home" | "about" | "contact" | "gallery"
//   ) => p.page_visibility?.[slug] !== false;

//   const customServices = Array.isArray(customTypes)
//     ? customTypes
//     : [];

//   const foundationLinks = Array.isArray(foundationPages)
//     ? foundationPages
//     : [];

//   const customContentPages = Array.isArray(p.custom_content_pages)
//     ? p.custom_content_pages
//     : [];

//   return (
//     <>
//       {/* NEW NAVBAR */}
//       <header className="modi-navbar">
//         <div className="modi-navbar-container">

//           {/* BRAND */}
//           <NavLink
//             to="/"
//             end
//             className="modi-brand"
//             onClick={() => setOpen(false)}
//           >
//             <span className="modi-brand-icon">✦</span>

//             <span className="modi-brand-text">
//               {o.name || "NARENDRA MODI"}
//               <small>
//                 {o.tagline || "PUBLIC SERVICE · COMMUNITY PROGRESS"}
//               </small>
//             </span>
//           </NavLink>

//           {/* MOBILE MENU */}
//           <button
//             type="button"
//             className="modi-menu-button"
//             aria-label="Toggle navigation"
//             aria-expanded={open}
//             onClick={() => setOpen(!open)}
//           >
//             {open ? <X size={25} /> : <Menu size={25} />}
//           </button>

//           {/* DYNAMIC NAVIGATION */}
//           <nav
//             className={`modi-nav ${open ? "open" : ""}`}
//             aria-label="Main navigation"
//             onClick={(event) => {
//               if ((event.target as HTMLElement).closest("a")) {
//                 setOpen(false);
//               }
//             }}
//           >
//             {/* HOME */}
//             {visible("home") && (
//               <NavLink to="/" end>
//                 Home
//               </NavLink>
//             )}

//             {/* ADMIN-CONTROLLED PROPERTY SERVICES */}
//             {f.properties && (
//               <NavLink to="/properties">
//                 Properties
//               </NavLink>
//             )}

//             {f.civil_services && (
//               <NavLink to="/civil-works">
//                 Civil Works
//               </NavLink>
//             )}

//             {f.construction_works && (
//               <NavLink to="/construction-works">
//                 Construction Works
//               </NavLink>
//             )}

//             {f.interior_designs && (
//               <NavLink to="/interior-designs">
//                 Interior Design
//               </NavLink>
//             )}

//             {f.lift_designs && (
//               <NavLink to="/lift-designs">
//                 Lift Design
//               </NavLink>
//             )}

//             {/* ADMIN-CREATED SERVICES */}
//             {f.custom_pages &&
//               customServices.map((page: any) => (
//                 <NavLink
//                   key={page.id}
//                   to={`/services/${page.slug}`}
//                 >
//                   {page.name}
//                 </NavLink>
//               ))}

//             {/* ADMIN-CREATED CONTENT PAGES */}
//             {f.custom_content_pages &&
//               customContentPages
//                 .filter(
//                   (page: any) =>
//                     page.published && page.show_in_nav
//                 )
//                 .map((page: any) => (
//                   <NavLink
//                     key={page.id}
//                     to={`/pages/${page.slug}`}
//                   >
//                     {page.menu_label || page.title}
//                   </NavLink>
//                 ))}

//             {/* FOUNDATION PAGES */}
//             {f.foundation &&
//               foundationLinks
//                 .filter(
//                   (page: any) =>
//                     !["home", "about-us", "contact"].includes(
//                       page.slug
//                     )
//                 )
//                 .map((page: any) => (
//                   <NavLink
//                     key={`foundation-${page.slug}`}
//                     to={`/foundation/${page.slug}`}
//                     className="org-foundation-link"
//                   >
//                     {page.title}
//                   </NavLink>
//                 ))}

//             {/* GALLERY */}
//             {f.gallery && visible("gallery") && (
//               <NavLink to="/gallery">
//                 Gallery
//               </NavLink>
//             )}

//             {/* ABOUT */}
//             {f.about && visible("about") && (
//               <NavLink to="/about">
//                 About
//               </NavLink>
//             )}

//             {/* CONTACT */}
//             {f.contact && visible("contact") && (
//               <NavLink to="/contact" className="modi-contact">
//                 Contact Us
//               </NavLink>
//             )}
//           </nav>
//         </div>
//       </header>

//       {/* PAGE CONTENT */}
//       <main className="modi-main">
//         <Outlet />

//         {f.foundation &&
//           location.pathname === "/" &&
//           visible("home") && (
//             <FoundationHomeHighlights />
//           )}
//       </main>

//       {/* EXISTING FOOTER */}
//       <footer className="modi-footer">
//         <div className="modi-footer-content">
//           <div className="modi-footer-brand">
//             {o.name || "NARENDRA MODI"}
//           </div>

//           <p>
//             {o.address}, {o.city}, {o.state}
//           </p>

//           <a href="/login">Admin Login</a>
//         </div>
//       </footer>
//     </>
//   );
// }


// import { useState } from "react";
// import {
//   NavLink,
//   Outlet,
//   useLocation,
// } from "react-router-dom";

// import {
//   Menu,
//   X,
//   MapPin,
//   ArrowRight,
//   ChevronDown,
// } from "lucide-react";

// import { useSite } from "../main";
// import { FoundationHomeHighlights } from "./FoundationHomeHighlights";
// import bjpLogo from "../assets/bjp-logo.png";

// import "../styles.css";

// export function PublicLayout() {
//   const {
//     organization: o = {},
//     custom_page_types: customTypes = [],
//     page_content: p = {},
//     foundation_navigation: foundationPages = [],
//   } = useSite();

//   const [open, setOpen] = useState(false);
//   const [servicesOpen, setServicesOpen] = useState(false);

//   const location = useLocation();

//   const f = o.features || {};

//   const visible = (
//     slug: "home" | "about" | "contact" | "gallery"
//   ) => p.page_visibility?.[slug] !== false;

//   const customServices = Array.isArray(customTypes)
//     ? customTypes
//     : [];

//   const foundationLinks = Array.isArray(foundationPages)
//     ? foundationPages
//     : [];

//   const customContentPages = Array.isArray(p.custom_content_pages)
//     ? p.custom_content_pages
//     : [];

//   const address = [o.address, o.city, o.state]
//     .filter(Boolean)
//     .join(", ");

//   const hasPartyServices =
//     f.properties ||
//     f.civil_services ||
//     f.construction_works ||
//     f.interior_designs ||
//     f.lift_designs ||
//     (f.custom_pages && customServices.length > 0);

//   const closeMenu = () => {
//     setOpen(false);
//     setServicesOpen(false);
//   };

//   return (
//     <>
//       {/* ================= NAVBAR ================= */}

//       <header className="modi-navbar">
//         <div className="modi-navbar-container">

//           {/* BJP LOGO AND BRAND */}

//           <NavLink
//             to="/"
//             end
//             className="modi-brand"
//             onClick={closeMenu}
//           >
//             <img
//               src={bjpLogo}
//               alt="BJP Lotus Logo"
//               className="modi-brand-logo"
//             />

//             <span className="modi-brand-text">
//               <strong>
//                 {o.name || "NARENDRA MODI"}
//               </strong>

//               <small>
//                 {o.tagline || "PUBLIC SERVICE · COMMUNITY PROGRESS"}
//               </small>
//             </span>
//           </NavLink>

//           {/* MOBILE MENU BUTTON */}

//           <button
//             type="button"
//             className="modi-menu-button"
//             aria-label="Toggle navigation"
//             aria-expanded={open}
//             onClick={() => setOpen(!open)}
//           >
//             {open ? <X size={25} /> : <Menu size={25} />}
//           </button>

//           {/* MAIN NAVIGATION */}

//           <nav
//             className={`modi-nav ${open ? "open" : ""}`}
//             aria-label="Main navigation"
//             onClick={(event) => {
//               if (
//                 (event.target as HTMLElement).closest("a")
//               ) {
//                 closeMenu();
//               }
//             }}
//           >

//             {/* HOME */}

//             {visible("home") && (
//               <NavLink to="/" end>
//                 Home
//               </NavLink>
//             )}

//             {/* PARTY SERVICES DROPDOWN */}

//             {hasPartyServices && (
//               <div
//                 className={`modi-services-dropdown ${
//                   servicesOpen ? "services-open" : ""
//                 }`}
//                 onMouseEnter={() => {
//                   if (window.innerWidth > 768) {
//                     setServicesOpen(true);
//                   }
//                 }}
//                 onMouseLeave={() => setServicesOpen(false)}
//               >
//                 <button
//                   type="button"
//                   className="modi-services-trigger"
//                   aria-expanded={servicesOpen}
//                   onClick={() => setServicesOpen(!servicesOpen)}
//                 >
//                   Party Services
//                   <ChevronDown size={15} />
//                 </button>

//                 <div className="modi-services-menu">

//                   {f.properties && (
//                     <NavLink to="/properties">
//                       Properties
//                     </NavLink>
//                   )}

//                   {f.civil_services && (
//                     <NavLink to="/civil-works">
//                       Civil Works
//                     </NavLink>
//                   )}

//                   {f.construction_works && (
//                     <NavLink to="/construction-works">
//                       Construction Works
//                     </NavLink>
//                   )}

//                   {f.interior_designs && (
//                     <NavLink to="/interior-designs">
//                       Interior Design
//                     </NavLink>
//                   )}

//                   {f.lift_designs && (
//                     <NavLink to="/lift-designs">
//                       Lift Design
//                     </NavLink>
//                   )}

//                   {/* ADMIN-CREATED SERVICES */}

//                   {f.custom_pages &&
//                     customServices.map((page: any) => (
//                       <NavLink
//                         key={page.id}
//                         to={`/services/${page.slug}`}
//                       >
//                         {page.name}
//                       </NavLink>
//                     ))}

//                 </div>
//               </div>
//             )}

//             {/* ADMIN-CREATED CONTENT PAGES */}

//             {f.custom_content_pages &&
//               customContentPages
//                 .filter(
//                   (page: any) =>
//                     page.published && page.show_in_nav
//                 )
//                 .map((page: any) => (
//                   <NavLink
//                     key={page.id}
//                     to={`/pages/${page.slug}`}
//                   >
//                     {page.menu_label || page.title}
//                   </NavLink>
//                 ))}

//             {/* FOUNDATION PAGES */}

//             {f.foundation &&
//               foundationLinks
//                 .filter(
//                   (page: any) =>
//                     !["home", "about-us", "contact"].includes(
//                       page.slug
//                     )
//                 )
//                 .map((page: any) => (
//                   <NavLink
//                     key={`foundation-${page.slug}`}
//                     to={`/foundation/${page.slug}`}
//                     className="org-foundation-link"
//                   >
//                     {page.title}
//                   </NavLink>
//                 ))}

//             {/* GALLERY */}

//             {f.gallery && visible("gallery") && (
//               <NavLink to="/gallery">
//                 Gallery
//               </NavLink>
//             )}

//             {/* ABOUT */}

//             {f.about && visible("about") && (
//               <NavLink to="/about">
//                 About
//               </NavLink>
//             )}

//             {/* CONTACT */}

//             {f.contact && visible("contact") && (
//               <NavLink
//                 to="/contact"
//                 className="modi-contact"
//               >
//                 Contact Us
//               </NavLink>
//             )}

//           </nav>
//         </div>
//       </header>

//       {/* ================= PAGE CONTENT ================= */}

//       <main className="modi-main">
//         <Outlet />

//         {f.foundation &&
//           location.pathname === "/" &&
//           visible("home") && (
//             <FoundationHomeHighlights />
//           )}
//       </main>

//       {/* ================= FOOTER ================= */}

//       <footer className="modi-footer">

//         <div className="modi-footer-top-line">
//           <span />
//           <span />
//           <span />
//         </div>

//         <div className="modi-footer-container">

//           {/* BRAND SECTION */}

//           <div className="modi-footer-about">
//             <NavLink
//               to="/"
//               className="modi-footer-brand"
//             >
//               <img
//                 src={bjpLogo}
//                 alt="BJP Lotus Logo"
//                 className="modi-footer-logo"
//               />

//               <span>
//                 <strong>
//                   {o.name || "NARENDRA MODI"}
//                 </strong>

//                 <small>
//                   {o.tagline || "PUBLIC SERVICE · COMMUNITY PROGRESS"}
//                 </small>
//               </span>
//             </NavLink>

//             <p>
//               Explore the journey, public life, governance
//               initiatives and development programmes of
//               Narendra Modi.
//             </p>
//           </div>

//           {/* QUICK LINKS */}

//           <div className="modi-footer-links">
//             <h3>Quick Links</h3>

//             {visible("home") && (
//               <NavLink to="/">Home</NavLink>
//             )}

//             {visible("about") && f.about && (
//               <NavLink to="/about">About</NavLink>
//             )}

//             {visible("gallery") && f.gallery && (
//               <NavLink to="/gallery">Gallery</NavLink>
//             )}

//             {visible("contact") && f.contact && (
//               <NavLink to="/contact">Contact</NavLink>
//             )}
//           </div>

//           {/* ORGANIZATION DETAILS */}

//           <div className="modi-footer-contact">
//             <h3>Location</h3>

//             {address ? (
//               <p>
//                 <MapPin size={17} />
//                 <span>{address}</span>
//               </p>
//             ) : (
//               <p>
//                 <MapPin size={17} />
//                 <span>India</span>
//               </p>
//             )}

//             <a
//               href="/login"
//               className="modi-admin-link"
//             >
//               Admin Login
//               <ArrowRight size={15} />
//             </a>
//           </div>

//         </div>

//         {/* COPYRIGHT */}

//         <div className="modi-footer-bottom">
//           <p>
//             © {new Date().getFullYear()}{" "}
//             {o.name || "Narendra Modi Portfolio"}.
//             All rights reserved.
//           </p>

//           <span>
//             Service · Governance · Development
//           </span>
//         </div>

//       </footer>
//     </>
//   );
// }





import { useState } from "react";
import {
  NavLink,
  Outlet,
  useLocation,
} from "react-router-dom";

import {
  Menu,
  X,
  MapPin,
  ArrowRight,
} from "lucide-react";

import { useSite } from "../main";
import { FoundationHomeHighlights } from "./FoundationHomeHighlights";
import bjpLogo from "../assets/bjp-logo.png";

import "../styles.css";

export function PublicLayout() {
  const {
    organization: o = {},
    custom_page_types: customTypes = [],
    page_content: p = {},
    foundation_navigation: foundationPages = [],
  } = useSite();

  const [open, setOpen] = useState(false);

  const location = useLocation();

  const f = o.features || {};

  const visible = (
    slug: "home" | "about" | "contact" | "gallery"
  ) => p.page_visibility?.[slug] !== false;

  const customServices = Array.isArray(customTypes)
    ? customTypes
    : [];

  const foundationLinks = Array.isArray(foundationPages)
    ? foundationPages
    : [];

  const customContentPages = Array.isArray(p.custom_content_pages)
    ? p.custom_content_pages
    : [];

  const address = [o.address, o.city, o.state]
    .filter(Boolean)
    .join(", ");

  const closeMenu = () => {
    setOpen(false);
  };

  return (
    <>
      {/* ================= NAVBAR ================= */}

      <header className="modi-navbar">
        <div className="modi-navbar-container">

          {/* BJP LOGO AND BRAND */}

          <NavLink
            to="/"
            end
            className="modi-brand"
            onClick={closeMenu}
          >
            <img
              src={bjpLogo}
              alt="BJP Lotus Logo"
              className="modi-brand-logo"
            />

            <span className="modi-brand-text">
              <strong>
                {o.name || "NARENDRA MODI"}
              </strong>

              <small>
                {o.tagline || "PUBLIC SERVICE · COMMUNITY PROGRESS"}
              </small>
            </span>
          </NavLink>

          {/* MOBILE MENU BUTTON */}

          <button
            type="button"
            className="modi-menu-button"
            aria-label="Toggle navigation"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={25} /> : <Menu size={25} />}
          </button>

          {/* MAIN NAVIGATION */}

          <nav
            className={`modi-nav ${open ? "open" : ""}`}
            aria-label="Main navigation"
            onClick={(event) => {
              if (
                (event.target as HTMLElement).closest("a")
              ) {
                closeMenu();
              }
            }}
          >

            {/* HOME */}

            {visible("home") && (
              <NavLink to="/" end>
                Home
              </NavLink>
            )}

            {/* PROPERTIES */}

            {f.properties && (
              <NavLink to="/properties">
                Properties
              </NavLink>
            )}

            {/* CIVIL WORKS */}

            {f.civil_services && (
              <NavLink to="/civil-works">
                Civil Works
              </NavLink>
            )}

            {/* CONSTRUCTION WORKS */}

            {f.construction_works && (
              <NavLink to="/construction-works">
                Construction Works
              </NavLink>
            )}

            {/* INTERIOR DESIGN */}

            {f.interior_designs && (
              <NavLink to="/interior-designs">
                Interior Design
              </NavLink>
            )}

            {/* LIFT DESIGN */}

            {f.lift_designs && (
              <NavLink to="/lift-designs">
                Lift Design
              </NavLink>
            )}

            {/* ADMIN-CREATED SERVICES */}

            {f.custom_pages &&
              customServices.map((page: any) => (
                <NavLink
                  key={page.id}
                  to={`/services/${page.slug}`}
                >
                  {page.name}
                </NavLink>
              ))}

            {/* ADMIN-CREATED CONTENT PAGES */}

            {f.custom_content_pages &&
              customContentPages
                .filter(
                  (page: any) =>
                    page.published && page.show_in_nav
                )
                .map((page: any) => (
                  <NavLink
                    key={page.id}
                    to={`/pages/${page.slug}`}
                  >
                    {page.menu_label || page.title}
                  </NavLink>
                ))}

            {/* FOUNDATION PAGES */}

            {f.foundation &&
              foundationLinks
                .filter(
                  (page: any) =>
                    !["home", "about-us", "contact"].includes(
                      page.slug
                    )
                )
                .map((page: any) => (
                  <NavLink
                    key={`foundation-${page.slug}`}
                    to={`/foundation/${page.slug}`}
                    className="org-foundation-link"
                  >
                    {page.title}
                  </NavLink>
                ))}

            {/* GALLERY */}

            {f.gallery && visible("gallery") && (
              <NavLink to="/gallery">
                Gallery
              </NavLink>
            )}

            {/* ABOUT */}

            {f.about && visible("about") && (
              <NavLink to="/about">
                About
              </NavLink>
            )}

            {/* CONTACT */}

            {f.contact && visible("contact") && (
              <NavLink
                to="/contact"
                className="modi-contact"
              >
                Contact Us
              </NavLink>
            )}

          </nav>
        </div>
      </header>

      {/* ================= PAGE CONTENT ================= */}

      <main className="modi-main">
        <Outlet />

        {f.foundation &&
          location.pathname === "/" &&
          visible("home") && (
            <FoundationHomeHighlights />
          )}
      </main>

      {/* ================= FOOTER ================= */}

      <footer className="modi-footer">

        <div className="modi-footer-top-line">
          <span />
          <span />
          <span />
        </div>

        <div className="modi-footer-container">

          {/* BRAND SECTION */}

          <div className="modi-footer-about">
            <NavLink
              to="/"
              className="modi-footer-brand"
            >
              <img
                src={bjpLogo}
                alt="BJP Lotus Logo"
                className="modi-footer-logo"
              />

              <span>
                <strong>
                  {o.name || "NARENDRA MODI"}
                </strong>

                <small>
                  {o.tagline || "PUBLIC SERVICE · COMMUNITY PROGRESS"}
                </small>
              </span>
            </NavLink>

            <p>
              Explore the journey, public life, governance
              initiatives and development programmes of
              Narendra Modi.
            </p>
          </div>

          {/* QUICK LINKS */}

          <div className="modi-footer-links">
            <h3>Quick Links</h3>

            {visible("home") && (
              <NavLink to="/">Home</NavLink>
            )}

            {visible("about") && f.about && (
              <NavLink to="/about">About</NavLink>
            )}

            {visible("gallery") && f.gallery && (
              <NavLink to="/gallery">Gallery</NavLink>
            )}

            {visible("contact") && f.contact && (
              <NavLink to="/contact">Contact</NavLink>
            )}
          </div>

          {/* ORGANIZATION DETAILS */}

          <div className="modi-footer-contact">
            <h3>Location</h3>

            {address ? (
              <p>
                <MapPin size={17} />
                <span>{address}</span>
              </p>
            ) : (
              <p>
                <MapPin size={17} />
                <span>India</span>
              </p>
            )}

            <a
              href="/login"
              className="modi-admin-link"
            >
              Admin Login
              <ArrowRight size={15} />
            </a>
          </div>

        </div>

        {/* COPYRIGHT */}

        <div className="modi-footer-bottom">
          <p>
            © {new Date().getFullYear()}{" "}
            {o.name || "Narendra Modi Portfolio"}.
            All rights reserved.
          </p>

          <span>
            Service · Governance · Development
          </span>
        </div>

      </footer>
    </>
  );
}
