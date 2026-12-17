# MKGC Website Redesign Plan

## Source data and current site

- `DATA` contains nine WhatsApp CV images and one brief. The brief covers 12 divisions, Muhammad Anas's creative services, the company history, and four proposed projects. The current educator data imports seven full CV images from the empty `DATA/Education` folder. Replace those imports with the extracted portraits during implementation.
- `DATA/Profile Photos` contains nine WebP portraits. Add Raja Jawad for school tutoring and basic computer support, and Mohammad Sadaqat for physical education, sports coaching, and tutoring. Use the CVs to list subjects, grade levels, and teaching formats. Route inquiries through MKGC's contact form.
- The brief names Mazhar Khan as chairman and gives 2020 as the founding year. The current About page shows 2015. Confirm the founding year, FBR registration, and company contact details before publishing. The mall brief describes products and delivery. The current page lists a physical location, opening hours, dining, and a cinema. Use confirmed amenities and figures on the mall and division pages.

## Page designs

| Page | Layout and purpose |
| --- | --- |
| `/` | Keep the homepage as it is. |
| `/about` | Editorial layout with a company introduction, chairman's message, timeline, vision, mission, and values. Link to Upcoming Projects from this page. |
| `/companies` | Searchable directory of all 12 divisions with category filters. Each card gives a short overview and links to its division page. |
| `/services` | Creative studio portfolio covering Muhammad Anas's work in design, video and VFX, audio, 3D, marketing, AI, and production. Show work samples where available and offer a project brief form. |
| `/education` | Tutor directory with subject and grade filters, portrait cards, and tutor inquiry links. |
| `/education/[id]` | Portrait and short bio, a table of subjects by grade, teaching format, and a prefilled inquiry link. |
| `/shopping-mall` | Product catalog with actual categories and availability, plus purchase and delivery inquiries. Include a visit section if the physical mall details are confirmed. |
| `/contact` | Two-column layout with contact details and an inquiry form. Prefill division and subject from incoming links. Label the submit button so users know it opens an email draft. |
| `/upcoming` (proposed) | Status overview for the MKGC App, University, Housing Scheme, and International Branches. Add dates and launch details when confirmed. |
| `404` | Short recovery page with links to the division directory, contact page, and homepage. |

### Division pages (`/companies/[id]`)

| Division | Layout and purpose |
| --- | --- |
| Marketing | Campaign page organized around client goals and industries, with sections for branding, sales, and campaign planning. |
| Real Estate | Buy, sell, and commercial property entry points. Collect budget and preferred location in the inquiry. |
| Education | Four pathways for admissions, test preparation, notes, and tutoring. Give the tutor directory a prominent link. |
| Software | Project showcase for websites, apps, e-commerce, and custom software. Describe the scope of each service and offer a project brief form. |
| Trading | Learning roadmap from beginner to advanced, with account types and a mentorship inquiry. |
| Digital Marketing | Service sections for SEO, social media, advertising, and content marketing. Ask for campaign goals and budget in the brief. |
| Quran Academy | Program cards for Nazra, Hifz, Tajweed, and Tafsir, with age groups, class formats, and an enrollment inquiry. |
| IT Centre | Course catalog by skill, level, and duration, with tracks for programming, design, editing, and freelancing. |
| Shopping Mall | Short division overview with a direct link to the `/shopping-mall` catalog. |
| Career Hub | Step-by-step guide to career counseling, CV writing, and interviews. Add a resource section when books and videos are available. |
| Tour & Travel | Destination cards for Kashmir and the Northern Areas with itineraries, transport, and accommodation. Give Umrah inquiries their own entry point. |
| Digital Media | Media page for confirmed partner channels, advertising formats, and promotion inquiries. |

## Implementation order

1. **Data and Education.** Keep the original CVs and brief in `DATA`. Organize tutors, divisions, creative services, and upcoming projects in `src/data`. Connect all nine portraits to the educator records, then build the directory and profile pages.
2. **Main pages.** Build About, Companies, Services, Shopping Mall, Contact, Upcoming, and 404 using the layouts above. Preserve existing URLs and inquiry links that use `division` and `subject` parameters.
3. **Division pages.** Keep the existing division IDs and reuse shared elements such as breadcrumbs, inquiry links, and mobile navigation. Give each division a main layout suited to its content.
4. **Verification.** Scope page-specific styles to their routes. Verify the homepage markup, shared navigation, and styling. Test mobile layouts, keyboard navigation, search, filters, image loading, and inquiry links.
