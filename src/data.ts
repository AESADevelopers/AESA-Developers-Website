export const company = {
  name: 'AESA Developers',
  phone: '+91 72900 60047',
  phoneDisplay: '72900 60047',
  phoneRaw: '917290060047',
  email: 'helloaesadevelopers@gmail.com',
  address: 'SCO 12A, Opposite The Resort, Sector 75, Faridabad, Haryana 121004',
  instagram: 'https://www.instagram.com/aesa_developers/',
  googleBusiness: 'https://share.google/WpUp6a7qu4ylYOKAO',
  siteVisitMessage: 'Hi AESA, I would like to book a free site visit. Project type, location and size: ',
  generalWaMessage: 'Hi AESA Developers, I would like to discuss my project.',
  wa: (message: string) => `https://wa.me/917290060047?text=${encodeURIComponent(message)}`,
};

export const services = [
  { id: 'construction-civil-work', title: 'Construction & Civil Work', short: 'Site work and construction with clear scope before work starts.', description: 'From approved drawings to site work and finishing, handled by one coordinated team.', bullets: ['Residential and commercial civil work', 'RCC and structural work', 'Regular site supervision', 'Material and brick supply planning'] },
  { id: 'interior-design', title: 'Interior Design', short: 'Comfortable, practical interiors planned for daily use.', description: 'Interiors that balance comfort, daily use, materials and clean finishing.', bullets: ['Home and apartment interiors', 'Shop and office interiors', 'Lighting and material selection', 'Furniture, kitchen and wardrobe work'] },
  { id: 'architecture-planning', title: 'Architecture & Planning', short: 'Clear layouts and plans built around how you use the space.', description: 'Smart floor plans, site planning and 3D views before construction begins.', bullets: ['Residential and commercial planning', 'Concept layouts and floor plans', 'Space planning and elevations', '3D architectural views'] },
  { id: 'turnkey-renovation', title: 'Turnkey & Renovation', short: 'One team for complete upgrades, fit-outs and renovation.', description: 'Design, material planning and site work together for smooth renovations and fit-outs.', bullets: ['Complete design-to-finish work', 'Shop and office fit-outs', 'Home renovation and upgrades', 'Material and finishing checks'] },
  { id: 'facade-exterior', title: 'Facade & Exterior', short: 'Clean, modern building exteriors and elevation work.', description: 'Front elevations, cladding, railings and exterior lighting designed to last.', bullets: ['Modern elevation design', 'HPL, stone and cladding work', 'Glass, balcony and railing design', 'Exterior lighting concepts'] },
  { id: 'property-solutions', title: 'Property Solutions', short: 'Property enquiries and development support.', description: 'Simple guidance for residential and commercial property needs in Faridabad.', bullets: ['Residential property enquiries', 'Commercial property enquiries', 'Sale and purchase help', 'Plot and development options'] },
];

export const process = [
  ['Discover', 'We understand the brief, site, goals and practical requirements.'],
  ['Concept', 'We explore ideas and turn priorities into purposeful design.'],
  ['Detail', 'We coordinate drawings, finishes, materials and scope.'],
  ['Execute', 'We plan and coordinate construction and on-site work.'],
  ['Handover', 'We focus on finishing details and the project close-out.'],
];

export const legal = {
  privacy: {
    title: 'Privacy', heading: 'Privacy information.', description: 'Privacy information about enquiries and third-party links on the AESA Developers website.',
    intro: 'Draft policy: Review and approve this language before deploying the site.',
    sections: [
      ['Enquiry form', 'When you fill the project enquiry form, your browser prepares a WhatsApp message containing the information you entered. You must choose to send the message in WhatsApp. The website does not itself store or email your form entries.'],
      ['Other contact methods', 'If you call, email or WhatsApp AESA Developers, the relevant service provider may handle your communications in line with its own policies. The company may use the contact details you share to respond to your enquiry.'],
      ['Third-party services', 'This website includes links to WhatsApp and Instagram and may display Google Maps and externally loaded web fonts. Those services may process information according to their own policies.'],
      ['Questions', 'Contact helloaesadevelopers@gmail.com about privacy questions.'],
    ],
  },
  terms: {
    title: 'Terms', heading: 'Website terms.', description: 'Website terms and general information for AESA Developers.',
    intro: 'Draft terms: Review and approve before publishing.',
    sections: [
      ['Project discussions', 'Design, construction and property services are subject to a separately agreed scope, availability, pricing and project documentation. No service is confirmed solely through a website enquiry.'],
      ['Concept imagery', 'Illustrative visuals and concept art shown on this website are not claims about completed AESA Developers projects. Actual project photographs and descriptions will be identified separately after approval.'],
      ['Contact', 'For project questions, please contact helloaesadevelopers@gmail.com.'],
    ],
  },
};

export interface StagePhoto {
  stage: 'Existing' | 'Drawings' | 'Design' | 'Site work' | 'Completed';
  src: string;
  label: string;
  width: number;
  height: number;
  layout?: 'full' | 'two' | 'three';
}

export interface ProjectItem {
  slug: string;
  image: string;
  width: number;
  height: number;
  title: string;
  status: 'Completed' | 'Concept' | 'Visualisation' | 'Proposed' | 'Professional experience';
  statusTag: string;
  projectType: string;
  location?: string;
  scope: string;
  area?: string;
  projectScale?: string;
  credit?: string;
  highlights: string[];
  hasBeforeAfter?: boolean;
  beforeImage: string;
  beforeLabel: string;
  afterImage: string;
  afterLabel: string;
  gallery: StagePhoto[];
  description: string;
  filters: string;
  alt: string;
}

export const projectMetaText = (project: Pick<ProjectItem, 'projectType' | 'location'>) =>
  project.location ? `${project.projectType} · ${project.location}` : project.projectType;

export const portfolio: ProjectItem[] = [
  {
    slug: 'kalista-boutique',
    image: 'kalista-storefront-visualisation.webp',
    width: 1575,
    height: 1210,
    title: 'Kalista Boutique',
    status: 'Completed',
    statusTag: 'Completed',
    projectType: 'Premium fashion retail',
    scope: 'Fashion retail interior | planning, display and storefront experience',
    highlights: ['Entry & reception desk', 'Clothing racks & storage shelves', 'Central customer seating', 'Changing room, washroom & pantry', 'Blush-toned wall finishes & brass display rails', 'Warm accent lighting & integrated storage'],
    hasBeforeAfter: false,
    beforeImage: 'kalista-storefront-visualisation.webp',
    beforeLabel: 'Storefront visualisation',
    afterImage: 'kalista-completed-interior.webp',
    afterLabel: 'Completed boutique interior',
    gallery: [
      { stage: 'Drawings', src: 'kalista-floor-plan.webp', label: 'Detailed floor plan (scale 1:50)', width: 967, height: 1237, layout: 'two' },
      { stage: 'Drawings', src: 'kalista-wall-elevation.webp', label: 'Wall elevation + finish option', width: 864, height: 472, layout: 'two' },
      { stage: 'Design', src: 'kalista-storefront-visualisation.webp', label: 'Storefront visualisation', width: 1575, height: 1210, layout: 'full' },
      { stage: 'Design', src: 'kalista-reception-visualisation.webp', label: 'Reception visualisation', width: 1170, height: 522, layout: 'two' },
      { stage: 'Design', src: 'kalista-seating-visualisation.webp', label: 'Central seating visualisation', width: 1170, height: 522, layout: 'two' },
      { stage: 'Design', src: 'kalista-aisle-visualisation.webp', label: 'Retail aisle visualisation', width: 1170, height: 522, layout: 'two' },
      { stage: 'Design', src: 'kalista-display-visualisation.webp', label: 'Display system visualisation', width: 1170, height: 522, layout: 'two' },
      { stage: 'Site work', src: 'kalista-site-work.webp', label: 'Site work in progress', width: 778, height: 753, layout: 'three' },
      { stage: 'Site work', src: 'kalista-hardware-1.webp', label: 'Hardware selection 01', width: 490, height: 472, layout: 'three' },
      { stage: 'Site work', src: 'kalista-hardware-2.webp', label: 'Hardware selection 02', width: 405, height: 472, layout: 'three' },
      { stage: 'Completed', src: 'kalista-completed-interior.webp', label: 'Completed interior', width: 810, height: 753, layout: 'full' },
      { stage: 'Completed', src: 'kalista-finished-display.webp', label: 'Finished garment display', width: 731, height: 753, layout: 'three' },
      { stage: 'Completed', src: 'kalista-garment-display.webp', label: 'Garment display zone', width: 589, height: 661, layout: 'three' },
      { stage: 'Completed', src: 'kalista-storefront-completed.webp', label: 'Completed storefront', width: 771, height: 792, layout: 'three' },
    ],
    description: 'A boutique environment shaped around an inviting arrival, premium garment display, intuitive movement, client seating and a strong retail identity.',
    filters: 'retail interiors',
    alt: 'Kalista Boutique storefront design visualisation',
  },
  {
    slug: 'the-forever-resort',
    image: 'forever-banquet-hall.webp',
    width: 1527,
    height: 1246,
    title: 'The Forever Resort',
    status: 'Completed',
    statusTag: 'Completed',
    projectType: 'Luxury hospitality',
    location: 'Sikri, Faridabad',
    scope: 'Illuminated classical façade, grand banquet hall interiors & architectural lighting',
    credit: 'Photography credits retained from supplied images: Deepak Studio / Shine Studio.',
    highlights: ['Fluted classical columns', 'GRC cornices & capitals', 'Warm architectural uplighting', 'Crystal chandeliers', 'Ornamental ceiling panelling'],
    hasBeforeAfter: false,
    beforeImage: 'forever-onsite-finishing.webp',
    beforeLabel: 'On-site finishing stage',
    afterImage: 'forever-banquet-hall.webp',
    afterLabel: 'Completed banquet hall interior',
    gallery: [
      { stage: 'Site work', src: 'forever-ornamental-work.webp', label: 'Ornamental work', width: 569, height: 756, layout: 'two' },
      { stage: 'Site work', src: 'forever-onsite-finishing.webp', label: 'On-site finishing', width: 569, height: 756, layout: 'two' },
      { stage: 'Completed', src: 'forever-exterior-night.webp', label: 'Completed exterior, night view', width: 2391, height: 1181, layout: 'full' },
      { stage: 'Completed', src: 'forever-event-setup.webp', label: 'Event setup', width: 837, height: 621, layout: 'two' },
      { stage: 'Completed', src: 'forever-classical-interior.webp', label: 'Classical interior', width: 837, height: 591, layout: 'two' },
      { stage: 'Completed', src: 'forever-floral-entrance.webp', label: 'Floral entrance', width: 882, height: 1244, layout: 'two' },
    ],
    description: 'A statement arrival, illuminated classical façade and grand hospitality interiors in Sikri, Faridabad.',
    filters: 'hospitality interiors',
    alt: 'The Forever Resort completed banquet hall interior',
  },
  {
    slug: 'private-residence-sector-2',
    image: 'private-facade.webp',
    width: 1091,
    height: 1260,
    title: 'Private Residence',
    status: 'Completed',
    statusTag: 'Completed',
    projectType: 'Design & turnkey execution',
    location: 'Sector 2, Faridabad',
    scope: '55 ft × 25 ft residence, foundation to finishes, contemporary façade & warm minimal interiors',
    area: '55 ft × 25 ft plot',
    highlights: ['Wood-look HPL & matt grey cladding', 'Black fluted gate detailing', 'Decorative frosted glass feature', 'Stone & marble-look finishes'],
    hasBeforeAfter: false,
    beforeImage: 'private-site-1.webp',
    beforeLabel: 'Foundation & site construction stage',
    afterImage: 'private-bedroom-1.webp',
    afterLabel: 'Completed bedroom interior',
    gallery: [
      { stage: 'Site work', src: 'private-site-1.webp', label: 'Site progress 01', width: 585, height: 715, layout: 'three' },
      { stage: 'Site work', src: 'private-site-2.webp', label: 'Site progress 02', width: 585, height: 715, layout: 'three' },
      { stage: 'Site work', src: 'private-site-3.webp', label: 'Site progress 03', width: 585, height: 715, layout: 'three' },
      { stage: 'Completed', src: 'private-facade.webp', label: 'Completed contemporary façade', width: 1091, height: 1260, layout: 'full' },
      { stage: 'Completed', src: 'private-bedroom-1.webp', label: 'Completed bedroom 01', width: 760, height: 567, layout: 'three' },
      { stage: 'Completed', src: 'private-bedroom-2.webp', label: 'Completed bedroom 02', width: 760, height: 567, layout: 'three' },
      { stage: 'Completed', src: 'private-kitchen.webp', label: 'Completed kitchen', width: 760, height: 567, layout: 'three' },
      { stage: 'Completed', src: 'private-bathroom.webp', label: 'Completed bathroom', width: 760, height: 567, layout: 'three' },
    ],
    description: 'A 55 ft × 25 ft residence with a contemporary façade and warm, minimal interiors delivered from foundation to finishes.',
    filters: 'residential interiors',
    alt: 'Private Residence Sector 2 Faridabad completed contemporary façade',
  },
  {
    slug: 'taj-apartments',
    image: 'taj-office-proposed-2.webp',
    width: 1203,
    height: 686,
    title: 'Taj Apartments',
    status: 'Proposed',
    statusTag: 'Proposed',
    projectType: 'Residential renovation',
    location: 'Mehrauli',
    scope: 'Site measurement and analysis, spatial layout studies, bathroom & interior detailing, electrical & working drawings, client / site coordination',
    highlights: ['Measured site documentation', 'Bathroom & plumbing drawings', 'Interior & office visualisations'],
    hasBeforeAfter: false,
    beforeImage: 'taj-existing-1.webp',
    beforeLabel: 'Existing site condition',
    afterImage: 'taj-bathroom-view-1.webp',
    afterLabel: 'Proposed bathroom visualisation',
    gallery: [
      { stage: 'Existing', src: 'taj-existing-1.webp', label: 'Existing site condition', width: 715, height: 1197, layout: 'two' },
      { stage: 'Drawings', src: 'taj-bathroom-drawings.webp', label: 'Bathroom drawings', width: 562, height: 506, layout: 'two' },
      { stage: 'Design', src: 'taj-office-proposed-1.webp', label: 'Proposed office view 01', width: 1156, height: 686, layout: 'two' },
      { stage: 'Design', src: 'taj-office-proposed-2.webp', label: 'Proposed office view 02', width: 1203, height: 686, layout: 'two' },
      { stage: 'Design', src: 'taj-bathroom-view-1.webp', label: 'Proposed bathroom view 01', width: 571, height: 506, layout: 'two' },
      { stage: 'Design', src: 'taj-bathroom-view-2.webp', label: 'Proposed bathroom view 02', width: 571, height: 506, layout: 'two' },
    ],
    description: 'Interior and renovation planning spanning basement, residential areas and staff quarters with site documentation and technical drawings.',
    filters: 'residential interiors planning',
    alt: 'Taj Apartments Mehrauli proposed office and renovation view',
  },
  {
    slug: 'nkv-emerald-avenue',
    image: 'nkv-layout.webp',
    width: 1417,
    height: 1239,
    title: 'NKV Emerald Avenue',
    status: 'Concept',
    statusTag: 'Concept',
    projectType: 'Residential master planning',
    location: 'Sector 09, Palwal',
    scope: '171-plot neighbourhood plan with access roads and green, commercial & community zones',
    projectScale: '171 residential plots · 3 key zoning functions',
    highlights: ['Residential plotting & access roads', 'Residential, commercial & community zoning', 'Green spaces & recreational areas', 'Parking & infrastructure allocation'],
    hasBeforeAfter: false,
    beforeImage: 'nkv-layout.webp',
    beforeLabel: 'Master layout plan',
    afterImage: 'nkv-layout.webp',
    afterLabel: '171-plot neighbourhood zoning',
    gallery: [
      { stage: 'Drawings', src: 'nkv-layout.webp', label: '171-plot residential master plan', width: 1417, height: 1239, layout: 'full' },
    ],
    description: 'A planned 171-plot residential layout integrating plot-size variation, circulation hierarchy and green, community and commercial zones.',
    filters: 'planning residential',
    alt: 'NKV Emerald Avenue Sector 09 Palwal residential master plan',
  },
  {
    slug: 'residence-250-sector-3',
    image: 'res250-living-kitchen.webp',
    width: 1543,
    height: 677,
    title: '250 sq. yd. Residence',
    status: 'Concept',
    statusTag: 'Concept',
    projectType: 'Residential interior concept',
    location: 'Sector 3, Faridabad',
    scope: 'Floor plan, living/dining/kitchen, bedroom, walk-in closet & balcony visualisations',
    area: '250 sq. yd.',
    highlights: ['Dimensioned floor plan', 'Living & dining interior finishes', 'Bedroom & walk-in closet joinery', 'Balcony detailing'],
    hasBeforeAfter: false,
    beforeImage: 'res250-floor-plan.webp',
    beforeLabel: 'Floor plan',
    afterImage: 'res250-bedroom.webp',
    afterLabel: 'Bedroom design',
    gallery: [
      { stage: 'Drawings', src: 'res250-floor-plan.webp', label: 'Dimensioned floor plan', width: 798, height: 1233, layout: 'two' },
      { stage: 'Design', src: 'res250-living-kitchen.webp', label: 'Living / dining / kitchen visualisation', width: 1543, height: 677, layout: 'full' },
      { stage: 'Design', src: 'res250-living-area.webp', label: 'Living area visualisation', width: 753, height: 522, layout: 'two' },
      { stage: 'Design', src: 'res250-balcony.webp', label: 'Balcony visualisation', width: 758, height: 522, layout: 'two' },
      { stage: 'Design', src: 'res250-bedroom.webp', label: 'Bedroom design', width: 1167, height: 549, layout: 'full' },
    ],
    description: 'Contemporary, practical interior concept covering living, dining, kitchen, bedroom, walk-in closet and balcony spaces.',
    filters: 'residential interiors planning',
    alt: '250 sq. yd. Residence Sector 3 Faridabad living, dining and kitchen visualisation',
  },
  {
    slug: 'interior-concepts',
    image: 'concept-bedroom-proposed.webp',
    width: 1055,
    height: 553,
    title: 'Interior Concepts',
    status: 'Proposed',
    statusTag: 'Proposed',
    projectType: 'Bedroom & café studies',
    scope: 'Bedroom AC-duct feature wall intervention & café material/spatial transformation',
    highlights: ['Warm layered feature wall', 'Concealed lighting strategy', 'Café seating & material board'],
    hasBeforeAfter: true,
    beforeImage: 'concept-bedroom-existing.webp',
    beforeLabel: 'Existing',
    afterImage: 'concept-bedroom-proposed.webp',
    afterLabel: 'Proposed',
    gallery: [
      { stage: 'Existing', src: 'concept-bedroom-existing.webp', label: 'Existing bedroom wall', width: 515, height: 553, layout: 'two' },
      { stage: 'Design', src: 'concept-bedroom-proposed.webp', label: 'Proposed bedroom feature wall', width: 1055, height: 553, layout: 'two' },
      { stage: 'Existing', src: 'concept-cafe-existing.webp', label: 'Existing café space', width: 596, height: 438, layout: 'two' },
      { stage: 'Design', src: 'concept-cafe-proposed.webp', label: 'Proposed café design', width: 706, height: 438, layout: 'two' },
    ],
    description: 'Bedroom concept integrating an existing AC duct into a layered feature wall, alongside a café spatial and material transformation.',
    filters: 'interiors hospitality',
    alt: 'Proposed bedroom feature wall and interior concept study',
  },
  {
    slug: 'library-dehradun',
    image: 'library-digital-learning.webp',
    width: 771,
    height: 546,
    title: 'Library, Dehradun',
    status: 'Professional experience',
    statusTag: 'Professional experience · Vanguard Design',
    projectType: 'Interior planning',
    location: 'Dehradun',
    scope: 'Concept layout, stack planning & functional interior zoning',
    projectScale: 'Approx. 8,500-book capacity · 22 double-faced stacks · 17 digital lab seats · 24 reading seats',
    credit: 'Original project presentation prepared by Vanguard Design; shown here as professional experience.',
    highlights: ['Stack & circulation zoning', 'Digital learning lab', 'Reading & study tables', 'Informal seating zones'],
    hasBeforeAfter: false,
    beforeImage: 'library-floor-plan.webp',
    beforeLabel: 'Concept layout & stack plan',
    afterImage: 'library-digital-learning.webp',
    afterLabel: 'Digital learning & reading zone study',
    gallery: [
      { stage: 'Drawings', src: 'library-floor-plan.webp', label: 'Concept layout & stack plan', width: 1199, height: 1255, layout: 'full' },
      { stage: 'Design', src: 'library-digital-learning.webp', label: 'Digital learning', width: 771, height: 546, layout: 'two' },
      { stage: 'Design', src: 'library-stacks.webp', label: 'Stacks + informal reading', width: 771, height: 546, layout: 'two' },
    ],
    description: 'A learning environment with books, quiet reading, collaborative discussion and digital study organised around clear circulation paths.',
    filters: 'planning interiors',
    alt: 'Library Dehradun digital learning zone visualisation',
  },
  {
    slug: 'sas-diamond-tower',
    image: 'sas-tower-floor-plan.webp',
    width: 1201,
    height: 753,
    title: 'SAS Diamond Tower',
    status: 'Visualisation',
    statusTag: 'Visualisation',
    projectType: 'Residential unit planning',
    scope: 'Tower floor planning, apartment circulation & rendered unit plans',
    highlights: ['Architectural floor plans', 'Furniture zoning layouts', 'Presentation unit renders'],
    hasBeforeAfter: false,
    beforeImage: 'sas-tower-floor-plan.webp',
    beforeLabel: 'Tower floor planning',
    afterImage: 'sas-unit-2.webp',
    afterLabel: 'Rendered unit plan',
    gallery: [
      { stage: 'Drawings', src: 'sas-tower-floor-plan.webp', label: 'Tower floor planning', width: 1201, height: 753, layout: 'two' },
      { stage: 'Design', src: 'sas-unit-2.webp', label: 'Rendered unit plan', width: 580, height: 697, layout: 'two' },
    ],
    description: 'Apartment circulation and furniture layouts prepared as architectural plans and developed into presentation-ready unit visuals.',
    filters: 'residential planning',
    alt: 'SAS Diamond Tower architectural floor plan',
  },
  {
    slug: 'residence-372-sector-2',
    image: 'res372-floor-plan.webp',
    width: 821,
    height: 1244,
    title: '372 sq. yd. Residence',
    status: 'Concept',
    statusTag: 'Concept',
    projectType: 'Residential concept proposal',
    location: 'Sector 2, Faridabad',
    scope: 'Space planning, proposed floor plan & interior direction',
    area: '372 sq. yd.',
    highlights: ['Proposed floor plan', 'Family gathering & living zone', 'Walk-in closet, bathroom & study', 'Bar & party space direction'],
    hasBeforeAfter: false,
    beforeImage: 'res372-floor-plan.webp',
    beforeLabel: 'Proposed floor plan',
    afterImage: 'res372-living-reference.webp',
    afterLabel: 'Living space design reference',
    gallery: [
      { stage: 'Drawings', src: 'res372-floor-plan.webp', label: 'Proposed floor plan', width: 821, height: 1244, layout: 'full' },
      { stage: 'Design', src: 'res372-living-reference.webp', label: 'Living reference', width: 472, height: 468, layout: 'two' },
      { stage: 'Design', src: 'res372-bar-reference.webp', label: 'Bar reference', width: 506, height: 468, layout: 'two' },
    ],
    description: 'A residential concept organised around a generous family gathering space, bedroom suite, walk-in closet, study, bar and party space.',
    filters: 'residential planning interiors',
    alt: '372 sq. yd. Residence Sector 2 Faridabad proposed floor plan',
  },
];
