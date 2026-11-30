// import { Link } from 'react-router-dom';
// import { MapPin, ArrowRight } from 'lucide-react';

// const CSS = String.raw`
// .uncta,.uncta *{box-sizing:border-box}
// .uncta{background:#0e786f;color:#fff}
// .uncta__wrap{width:min(100% - 48px,1240px);margin:auto;padding:52px 0;display:flex;align-items:center;justify-content:space-between;gap:28px}
// .uncta__info{display:flex;align-items:center;gap:21px}
// .uncta__info>svg{width:42px;height:42px;flex-shrink:0}
// .uncta__title{margin:0;font-size:clamp(21px,2.3vw,28px);font-weight:800;line-height:1.25;color:#fff}
// .uncta__text{margin:8px 0 0;font-size:14px;color:#ffffffd9}
// .uncta__button{display:inline-flex;align-items:center;justify-content:center;gap:9px;flex-shrink:0;padding:15px 24px;border-radius:8px;background:#fff;color:#0e786f;font-size:14px;font-weight:800;text-decoration:none;transition:transform .2s}
// .uncta__button:hover{transform:translateY(-2px)}
// .uncta__button svg{width:17px;height:17px}
// @media(max-width:700px){.uncta__wrap{width:min(100% - 32px,1240px);padding:40px 0;flex-direction:column;align-items:flex-start}.uncta__button{width:100%}.uncta__info{gap:16px}}
// @media(prefers-reduced-motion:reduce){.uncta__button{transition:none}}
// `;
// export default function ContactCTA() {
//   return <section className="uncta" id="home-contact"><style>{CSS}</style><div className="uncta__wrap">
//     <div className="uncta__info"><MapPin aria-hidden="true"/><div><h2 className="uncta__title">Have a property requirement?</h2><p className="uncta__text">Tell us your location, budget and requirements.</p></div></div>
//     <Link className="uncta__button" to="/contact">Send an inquiry <ArrowRight aria-hidden="true"/></Link>
//   </div></section>;
// }




// import { Link } from 'react-router-dom';
// import { ArrowRight, Flag, Landmark } from 'lucide-react';

// const CSS = String.raw`
// .uncta,
// .uncta * {
//   box-sizing: border-box;
// }

// .uncta {
//   position: relative;
//   overflow: hidden;
//   background: linear-gradient(
//     115deg,
//     #fff4e7 0%,
//     #fffaf4 52%,
//     #eef7ed 100%
//   );
//   color: #142b45;
//   border-top: 4px solid #ff9933;
//   border-bottom: 4px solid #138808;
// }

// .uncta::before {
//   content: "";
//   position: absolute;
//   top: 0;
//   left: 0;
//   width: 100%;
//   height: 5px;
//   background: #ff9933;
// }

// .uncta__wrap {
//   position: relative;
//   width: min(100% - 48px, 1240px);
//   margin: auto;
//   padding: 55px 0;
//   display: flex;
//   align-items: center;
//   justify-content: space-between;
//   gap: 30px;
// }

// .uncta__info {
//   display: flex;
//   align-items: center;
//   gap: 22px;
// }

// .uncta__icon {
//   width: 65px;
//   height: 65px;
//   flex-shrink: 0;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   border-radius: 50%;
//   background: #ffffff;
//   border: 1px solid #f3d6b7;
//   color: #138808;
//   box-shadow: 0 5px 18px rgba(20, 43, 69, 0.07);
// }

// .uncta__icon svg {
//   width: 30px;
//   height: 30px;
// }

// .uncta__content {
//   max-width: 650px;
// }

// .uncta__eyebrow {
//   display: block;
//   margin-bottom: 9px;
//   color: #138808;
//   font-size: 11px;
//   font-weight: 800;
//   letter-spacing: 2px;
//   text-transform: uppercase;
// }

// .uncta__title {
//   margin: 0;
//   color: #142b45;
//   font-size: clamp(23px, 2.5vw, 32px);
//   font-weight: 850;
//   line-height: 1.25;
// }

// .uncta__text {
//   margin: 10px 0 0;
//   color: #61717c;
//   font-size: 15px;
//   line-height: 1.7;
// }

// .uncta__button {
//   display: inline-flex;
//   align-items: center;
//   justify-content: center;
//   gap: 10px;
//   flex-shrink: 0;
//   padding: 15px 25px;
//   border-radius: 8px;
//   background: #138808;
//   color: #ffffff;
//   font-size: 14px;
//   font-weight: 800;
//   text-decoration: none;
//   border: 1px solid #138808;
//   transition: background 0.25s ease, transform 0.25s ease;
// }

// .uncta__button:hover {
//   background: #e87516;
//   border-color: #e87516;
//   transform: translateY(-3px);
// }

// .uncta__button svg {
//   width: 18px;
//   height: 18px;
// }

// .uncta__decor {
//   position: absolute;
//   right: 22%;
//   top: 50%;
//   transform: translateY(-50%);
//   color: rgba(255, 153, 51, 0.12);
//   pointer-events: none;
// }

// .uncta__decor svg {
//   width: 125px;
//   height: 125px;
// }

// @media(max-width:700px) {
//   .uncta__wrap {
//     width: min(100% - 32px, 1240px);
//     padding: 40px 0;
//     flex-direction: column;
//     align-items: flex-start;
//     gap: 25px;
//   }

//   .uncta__info {
//     gap: 15px;
//   }

//   .uncta__icon {
//     width: 52px;
//     height: 52px;
//   }

//   .uncta__icon svg {
//     width: 24px;
//     height: 24px;
//   }

//   .uncta__title {
//     font-size: 23px;
//   }

//   .uncta__text {
//     font-size: 14px;
//   }

//   .uncta__button {
//     width: 100%;
//   }

//   .uncta__decor {
//     right: 5%;
//     opacity: 0.5;
//   }
// }

// @media(prefers-reduced-motion:reduce) {
//   .uncta__button {
//     transition: none;
//   }
// }
// `;

// export default function ContactCTA() {
//   return (
//     <section className="uncta" id="home-contact">
//       <style>{CSS}</style>

//       <div className="uncta__wrap">

//         <div className="uncta__info">
//           <div className="uncta__icon">
//             <Landmark aria-hidden="true" />
//           </div>

//           <div className="uncta__content">
//             <span className="uncta__eyebrow">
//               PUBLIC SERVICE · NATION BUILDING
//             </span>

//             <h2 className="uncta__title">
//               Explore the Journey of Narendra Modi
//             </h2>

//             <p className="uncta__text">
//               Discover his public life, governance initiatives,
//               development programmes and milestones.
//             </p>
//           </div>
//         </div>

//         <div className="uncta__decor">
//           <Flag aria-hidden="true" />
//         </div>

//         <Link className="uncta__button" to="/contact">
//           Get in Touch
//           <ArrowRight aria-hidden="true" />
//         </Link>

//       </div>
//     </section>
//   );
// }





import { Link } from "react-router-dom";
import { ArrowRight, Landmark } from "lucide-react";

const CSS = String.raw`
.uncta,
.uncta * {
  box-sizing: border-box;
}

.uncta {
  position: relative;
  width: 100%;
  background: #fff8ef;
  border-top: 3px solid #ff9933;
  border-bottom: 3px solid #138808;
  overflow: hidden;
}

/* MATCH NAVBAR CONTENT ALIGNMENT */

.uncta__wrap {
  width: min(84%, 1480px);
  margin: 0 auto;
  min-height: 190px;
  padding: 35px 0;
  // padding: 0 3%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 35px;
}

/* LEFT CONTENT */

.uncta__info {
  display: flex;
  align-items: center;
  gap: 22px;
  min-width: 0;
}

.uncta__icon {
  flex-shrink: 0;
  color: #138808;
  display: flex;
  align-items: center;
  justify-content: center;
}

.uncta__icon svg {
  width: 38px;
  height: 38px;
  stroke-width: 1.6;
}

.uncta__content {
  max-width: 780px;
}

.uncta__eyebrow {
  display: block;
  margin-bottom: 8px;
  color: #d87519;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 2px;
  text-transform: uppercase;
}

.uncta__title {
  margin: 0;
  color: #172e47;
  font-size: clamp(22px, 2.2vw, 30px);
  font-weight: 800;
  line-height: 1.3;
}

.uncta__text {
  margin: 9px 0 0;
  color: #687782;
  font-size: 14px;
  line-height: 1.7;
}

/* RIGHT BUTTON */

.uncta__button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  flex-shrink: 0;
  padding: 14px 23px;
  background: #e87516;
  color: #fff;
  border: 1px solid #e87516;
  border-radius: 5px;
  text-decoration: none;
  font-size: 14px;
  font-weight: 700;
  transition: background .2s ease, transform .2s ease;
}

.uncta__button:hover {
  background: #138808;
  border-color: #138808;
  transform: translateY(-2px);
}

.uncta__button svg {
  width: 17px;
  height: 17px;
}

/* TABLET */

@media (max-width: 950px) {
  .uncta__wrap {
    width: 90%;
    gap: 20px;
  }

  .uncta__title {
    font-size: 24px;
  }
}

/* MOBILE */

@media (max-width: 700px) {
  .uncta__wrap {
    width: 90%;
    min-height: auto;
    padding: 32px 0;
    flex-direction: column;
    align-items: flex-start;
    gap: 22px;
  }

  .uncta__info {
    gap: 14px;
    align-items: flex-start;
  }

  .uncta__icon svg {
    width: 29px;
    height: 29px;
  }

  .uncta__title {
    font-size: 22px;
  }

  .uncta__text {
    font-size: 13px;
  }

  .uncta__button {
    width: 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .uncta__button {
    transition: none;
  }
}
`;

export default function ContactCTA() {
  return (
    <section className="uncta" id="home-contact">
      <style>{CSS}</style>

      <div className="uncta__wrap">

        <div className="uncta__info">
          <div className="uncta__icon">
            <Landmark aria-hidden="true" />
          </div>

          <div className="uncta__content">
            <span className="uncta__eyebrow">
              PUBLIC SERVICE · NATION BUILDING
            </span>

            <h2 className="uncta__title">
              Explore the Journey of Narendra Modi
            </h2>

            <p className="uncta__text">
              Discover his public life, governance initiatives,
              development programmes and milestones.
            </p>
          </div>
        </div>

        <Link className="uncta__button" to="/contact">
          Get in Touch
          <ArrowRight aria-hidden="true" />
        </Link>

      </div>
    </section>
  );
}
