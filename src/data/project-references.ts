export const projectSectors = {
  infrastructure: 'Public & infrastructure',
  corporate: 'Banking & corporate',
  apparel: 'Apparel & textiles',
  industrial: 'Industrial & manufacturing',
  buildings: 'Buildings & real estate',
  healthcare: 'Healthcare',
} as const;

type ProjectReference = {
  organisation: string;
  sector: keyof typeof projectSectors;
  location: string;
  scope: string;
  contractors?: readonly string[];
};

const partnerNames = {
  yurtec: 'Yurtec Corporation',
  shimizu: 'Shimizu Corporation (Bangladesh)',
  tec: 'TEC International',
  toyotaTsusho: 'Toyota Tsusho Corporation',
} as const;

// November 2025 profile, pp. 17 and 24. These are project roles recorded by GPE.
export const partnerProjects: readonly ProjectReference[] = [
  {
    organisation: 'Nikken International Bangladesh Co., Ltd.',
    sector: 'corporate',
    location: 'Banani, Dhaka',
    scope: 'Mechanical and electrical supply, installation, testing and commissioning.',
    contractors: [partnerNames.shimizu, partnerNames.yurtec],
  },
  {
    organisation: 'Embassy of Japan in Bangladesh',
    sector: 'infrastructure',
    location: 'Baridhara, Dhaka',
    scope: 'Vacuum circuit breaker troubleshooting and repair, panel component replacement and automatic switching commissioning.',
    contractors: [partnerNames.yurtec],
  },
  {
    organisation: 'Survey of Bangladesh GNSS project',
    sector: 'infrastructure',
    location: 'Multiple sites across Bangladesh',
    scope: 'Installation and commissioning support for solar panels, satellite navigation antennas, equipment enclosures and lightning protection at reference station sites.',
    contractors: [partnerNames.yurtec, partnerNames.tec, partnerNames.toyotaTsusho],
  },
];

export const commercialPartners = [
  { name: partnerNames.yurtec, scope: 'Nikken, Japan Embassy and GNSS project work.' },
  { name: partnerNames.shimizu, scope: 'Mechanical and electrical delivery for Nikken in Dhaka.' },
  { name: partnerNames.tec, scope: 'Delivery collaboration on the Survey of Bangladesh GNSS project.' },
  { name: partnerNames.toyotaTsusho, scope: 'Delivery collaboration on the Survey of Bangladesh GNSS project.' },
];

// The two company profiles repeat several clients. Group related jobs under one organisation.
export const projectReferences: readonly ProjectReference[] = [
  {
    organisation: 'Eastern Bank PLC', sector: 'corporate', location: 'Multiple branches nationwide',
    scope: '320 A automatic transfer panel at head office, archive electrical works, a 200 kVA Agrabad substation and standby generator installations at branches.',
  },
  ...partnerProjects,
  {
    organisation: 'Sanyo Engineering & Construction Inc.', sector: 'corporate', location: 'Mohakhali, Dhaka',
    scope: 'UPS, IPS, cables and distribution board supply, with workforce support for electrical works.',
  },
  {
    organisation: 'Expo Link Resources Ltd.', sector: 'industrial', location: 'Keraniganj, Dhaka',
    scope: '500 kVA and 200 kVA package substations.',
  },
  {
    organisation: 'Ark Washing Ltd. · Impressive Group', sector: 'apparel', location: 'Tongi, Gazipur',
    scope: '630 kVA substation with solar, plus a 120 kVAr power factor improvement panel and 400 A low-voltage panel.',
  },
  {
    organisation: 'SGS Bangladesh', sector: 'corporate', location: 'Dhaka',
    scope: 'Supply and installation of main distribution boards, distribution boards and sub-distribution boards across four floors of Noor Tower.',
  },
  {
    organisation: 'Pekoya SD City Center', sector: 'buildings', location: 'Pekua, Cox’s Bazar',
    scope: '400 kVA complete substation.',
  },
  {
    organisation: 'Civic Apparels Ltd. · Impressive Group', sector: 'apparel', location: 'Shampur, Dhaka',
    scope: '250 kVA transformer, 300 kVAr power factor improvement panel and 800 A low-voltage panel.',
  },
  {
    organisation: 'Ujala Rubber & Plastic Industries Company', sector: 'industrial', location: 'Lalbag, Dhaka',
    scope: '250 kVA package substation and power factor improvement work.',
  },
  {
    organisation: 'Murad Apparels Ltd. · Impressive Group', sector: 'apparel', location: 'Motijheel, Dhaka',
    scope: '11 kV switchgear and 100 A busbar trunking.',
  },
  {
    organisation: 'Dilkusha Center Co-operative Society Ltd.', sector: 'buildings', location: 'Motijheel, Dhaka',
    scope: '1,000 kVA substation maintenance and 400 A low-voltage switchgear.',
  },
  {
    organisation: 'Titash Sweaters Ltd.', sector: 'apparel', location: 'Konabari, Gazipur',
    scope: '500 kVA substation.',
  },
  {
    organisation: 'Chaya Neer Tower', sector: 'buildings', location: 'Dania, Dhaka',
    scope: '250 kVA package substation with solar.',
  },
  {
    organisation: 'Bengol Glory Ltd.', sector: 'industrial', location: 'Mohammadpur, Dhaka',
    scope: '90 kVAr power factor improvement plant.',
  },
  {
    organisation: 'Radial International Ltd.', sector: 'industrial', location: 'Zirabo, Gazipur',
    scope: '630 A low-voltage switchgear.',
  },
  {
    organisation: 'Transform Washing, Dyeing & Sand Blasting Ltd.', sector: 'apparel', location: 'Badda, Dhaka',
    scope: '60 kVAr power factor improvement plant.',
  },
  {
    organisation: 'Shoudu Dock and Engineering Ltd.', sector: 'industrial', location: 'Narayanganj',
    scope: '120 kVAr power factor improvement plant.',
  },
  {
    organisation: 'AB Builders Ltd.', sector: 'buildings', location: 'Dhaka',
    scope: '100 kVA package substation.',
  },
  {
    organisation: 'Rock Shelter Developers Ltd.', sector: 'buildings', location: 'Wari, Dhaka',
    scope: '100 kVA substation for Rock Setara Dell.',
  },
  {
    organisation: 'S.A. Complex', sector: 'buildings', location: 'Badda, Dhaka',
    scope: '100 kVA package substation.',
  },
  {
    organisation: 'Banasree Properties Ltd.', sector: 'buildings', location: 'Rampura, Dhaka',
    scope: '150 kVA package substation with solar for BPL Jamila Dreams.',
  },
  {
    organisation: 'Union Specialized Hospital Ltd.', sector: 'healthcare', location: 'Badda, Dhaka',
    scope: '150 kVA package substation with solar.',
  },
  {
    organisation: 'Orka Development Ltd.', sector: 'buildings', location: 'Bashundhara, Dhaka',
    scope: '100 kVA and 200 kVA package substation work with solar.',
  },
  {
    organisation: 'Lovely Group', sector: 'industrial', location: 'Gulshan, Dhaka',
    scope: 'Power factor improvement and transformer maintenance.',
  },
  {
    organisation: 'Colossus Apparel Ltd. · LAWS Group', sector: 'apparel', location: 'Tongi, Gazipur',
    scope: 'Busbar trunking and electrical rectification from ground level to the 11th floor at Unit 1.',
  },
  {
    organisation: 'Lovely Asset Development Ltd.', sector: 'buildings', location: 'Baridhara, Dhaka',
    scope: '150 kVA package substation.',
  },
  {
    organisation: 'Amena Garden', sector: 'buildings', location: 'Mirpur, Dhaka',
    scope: '200 kVA package substation with solar.',
  },
  {
    organisation: 'Rainbow Dreamland Ltd.', sector: 'buildings', location: 'Dhaka',
    scope: '500 kVA package substation.',
  },
  {
    organisation: 'Ventura Properties Ltd.', sector: 'buildings', location: 'Bashundhara, Dhaka',
    scope: '150 kVA package substations for Ventura Himanee and Ventura Nowmi, with solar at Ventura Nowmi.',
  },
  {
    organisation: 'Brick Stone Development Ltd.', sector: 'buildings', location: 'Dhanmondi, Dhaka',
    scope: '250 kVA package substation with solar.',
  },
  {
    organisation: 'Progoti Packaging & Accessories Ind. Ltd.', sector: 'industrial', location: 'Tongi, Gazipur',
    scope: '100 kVA standby generator supply and installation with an automatic transfer panel.',
  },
  {
    organisation: 'Trivoli Apparel Ltd. · Impressive Group', sector: 'apparel', location: 'Tongi, Gazipur',
    scope: '750 kVA standby generator supply and installation with an automatic transfer panel.',
  },
];
