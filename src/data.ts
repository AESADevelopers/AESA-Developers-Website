export const company = {
  name: 'AESA Developers',
  phone: '+91 72900 60047',
  phoneRaw: '917290060047',
  sitePhone: '+91 72900 60046',
  email: 'helloaesadevelopers@gmail.com',
  address: 'SCO 12A, Opposite The Resort, Sector 75, Faridabad, Haryana 121004',
  instagram: 'https://www.instagram.com/aesa_developers/',
  wa: (message: string) => `https://wa.me/917290060047?text=${encodeURIComponent(message)}`,
};

export const services = [
  { id: 'architecture-planning', title: 'Architecture & Planning', short: 'Plans that begin with how you will use the space.', description: 'Purposeful environments begin with intelligent layouts, site understanding and thoughtful design.', bullets: ['Residential and commercial planning', 'Concept development and floor plans', 'Space optimisation and elevations', '3D architectural visualisation'] },
  { id: 'interior-design', title: 'Interior Design', short: 'Interiors shaped around comfort, use and material.', description: 'Spaces that balance comfort, functionality, material character and a distinct visual identity.', bullets: ['Residential interiors', 'Retail and office interiors', 'Lighting and material concepts', 'Furniture and wardrobe planning'] },
  { id: 'construction-civil-execution', title: 'Construction & Civil Execution', short: 'Coordinated site work with scope agreed up front.', description: 'Coordinating the journey from approved drawings to site progress and finishing details.', bullets: ['Residential and commercial civil works', 'RCC and structural work coordination', 'Site supervision and logistics', 'Construction material planning'] },
  { id: 'turnkey-renovation', title: 'Turnkey & Renovation', short: 'A considered plan for upgrades and fit-outs.', description: 'Integrated solutions for transformations, interiors and coordinated execution.', bullets: ['Design-to-execution coordination', 'Commercial fit-outs', 'Renovation and refurbishment', 'Material procurement support'] },
  { id: 'facade-exterior', title: 'Façade & Exterior', short: 'Exterior choices grounded in volume and proportion.', description: 'A considered exterior identity through volume, proportion, cladding and details.', bullets: ['Modern elevation design', 'HPL and material concepts', 'Glass, balcony and railing designs', 'Exterior lighting concepts'] },
  { id: 'property-solutions', title: 'Property Solutions', short: 'Property enquiries and development possibilities.', description: 'A connected approach to property needs and development possibilities.', bullets: ['Residential property enquiries', 'Commercial property enquiries', 'Sale and purchase assistance', 'Development opportunities'] },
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
