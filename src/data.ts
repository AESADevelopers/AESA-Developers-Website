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
