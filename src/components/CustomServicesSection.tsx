// import { MapPin } from 'lucide-react';
// import { mediaUrl } from '../api';
// import { ShowcaseCard, ShowcaseSection } from './HomeShowcase';

// export default function CustomServicesSection({ types = [], entries = [] }: { types?: any[]; entries?: any[] }) {
//   return <>
//     {(Array.isArray(types) ? types : []).map((type) => {
//       const featured = (Array.isArray(entries) ? entries : []).filter((x) => String(x.page_type_id) === String(type.id) && x.featured).slice(0, 6);
//       return <ShowcaseSection key={type.id} id={`home-custom-${type.slug}`} eyebrow="CUSTOM SERVICES" title={type.hero_title || type.name} tone="soft" to={`/services/${type.slug}`} actionLabel={`Explore ${type.name}`} empty={!featured.length} emptyText={`Explore our ${type.name} services and projects.`}>
//         {featured.map((x) => <ShowcaseCard key={x.id}
//           to={`/services/${type.slug}/${x.slug}`}
//           title={x.name || 'Service'}
//           image={x.image_url ? mediaUrl(x.image_url) : undefined}
//           badge={x.category || type.name}
//           category={[x.category || type.name, x.location].filter(Boolean).join(' · ')}
//           price={x.price_label || 'Request quotation'}
//           description={x.short_description || x.description}
//           meta={x.location ? [{ label: x.location, icon: <MapPin aria-hidden="true" /> }] : []}
//           action="View service details"
//         />)}
//       </ShowcaseSection>;
//     })}
//   </>;
// }



// import { MapPin } from 'lucide-react';
// import { mediaUrl } from '../api';
// import { useSite } from '../main';
// import { ShowcaseCard, ShowcaseSection } from './HomeShowcase';

// export default function CustomServicesSection({
//   types = [],
//   entries = [],
// }: {
//   types?: any[];
//   entries?: any[];
// }) {
//   return (
//     <>
//       {(Array.isArray(types) ? types : []).map((type) => {
//         const featured = (
//           Array.isArray(entries) ? entries : []
//         )
//           .filter(
//             (x) =>
//               String(x.page_type_id) === String(type.id) &&
//               x.featured
//           )
//           .slice(0, 6);

//         return (
//           <ShowcaseSection
//             key={type.id}
//             id={`home-custom-${type.slug}`}
//             eyebrow="CUSTOM SERVICES"
//             title={type.hero_title || type.name}
//             tone="soft"
//             to={`/services/${type.slug}`}
//             actionLabel={`Explore ${type.name}`}
//             empty={!featured.length}
//             emptyText={`Explore our ${type.name} services and projects.`}
//           >
//             {featured.map((x) => (
//               <ShowcaseCard
//                 key={x.id}
//                 to={`/services/${type.slug}/${x.slug}`}
//                 title={x.name || 'Service'}
//                 image={
//                   x.image_url
//                     ? mediaUrl(x.image_url)
//                     : undefined
//                 }
//                 badge={x.category || type.name}
//                 category={[
//                   x.category || type.name,
//                   x.location,
//                 ]
//                   .filter(Boolean)
//                   .join(' · ')}
//                 description={
//                   x.short_description || x.description
//                 }
//                 meta={
//                   x.location
//                     ? [
//                         {
//                           label: x.location,
//                           icon: <MapPin aria-hidden="true" />,
//                         },
//                       ]
//                     : []
//                 }
//                 action="View service details"
//               />
//             ))}
//           </ShowcaseSection>
//         );
//       })}
//     </>
//   );
// }





import { mediaUrl } from '../api';
import { ShowcaseSection } from './HomeShowcase';

export default function CustomServicesSection({
  types = [],
  entries = [],
}: {
  types?: any[];
  entries?: any[];
}) {
  return (
    <>
      {(Array.isArray(types) ? types : []).map((type) => {
        const featured = (
          Array.isArray(entries) ? entries : []
        )
          .filter(
            (x) =>
              String(x.page_type_id) === String(type.id) &&
              x.featured
          )
          .slice(0, 6);

        return (
          <ShowcaseSection
            key={type.id}
            id={`home-custom-${type.slug}`}
            eyebrow="PUBLIC SERVICE"
            title={type.hero_title || type.name}
            tone="soft"
            to={`/services/${type.slug}`}
            actionLabel={`Explore ${type.name}`}
            empty={!featured.length}
            emptyText={`Explore our ${type.name} services and projects.`}
          >
            {featured.map((x) => (
              <article className="home-service-card" key={x.id}>
                <a
                  className="home-service-image"
                  href={`/services/${type.slug}/${x.slug}`}
                >
                  {x.image_url && (
                    <img
                      src={mediaUrl(x.image_url)}
                      alt={x.name || type.name}
                      loading="lazy"
                    />
                  )}
                </a>

                <div className="home-service-category">
                  {x.category || type.name}
                </div>
              </article>
            ))}
          </ShowcaseSection>
        );
      })}
    </>
  );
}
