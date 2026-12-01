type ClientOrganisation = {
  name: string;
  logo?: { file: string; width: number; height: number };
};

// Company profiles, client logo pages. The presentation also names Summit and Fullcharm.
export const clientOrganisations: readonly ClientOrganisation[] = [
  { name: "Eastern Bank PLC", logo: { file: "eastern-bank.webp", width: 363, height: 304 } },
  { name: "Yurtec Corporation", logo: { file: "yurtec.webp", width: 337, height: 177 } },
  { name: "Sanyo Engineering & Construction Inc.", logo: { file: "sanyo-engineering.webp", width: 626, height: 93 } },
  { name: "Nikken International Bangladesh Co., Ltd.", logo: { file: "nikken-international.webp", width: 248, height: 250 } },
  { name: "Embassy of Japan in Bangladesh", logo: { file: "embassy-of-japan.webp", width: 252, height: 207 } },
  { name: "LAWS Group", logo: { file: "laws-group.webp", width: 308, height: 83 } },
  { name: "Impressive Group", logo: { file: "impressive-group.webp", width: 187, height: 50 } },
  { name: "Expo Link Resources Ltd.", logo: { file: "expo-link.webp", width: 393, height: 129 } },
  { name: "Labib Group", logo: { file: "labib-group.webp", width: 545, height: 113 } },
  { name: "Apex", logo: { file: "apex.webp", width: 300, height: 143 } },
  { name: "East West Medical College & Hospital", logo: { file: "east-west-medical.webp", width: 689, height: 192 } },
  { name: "BIHS General Hospital", logo: { file: "bihs-general-hospital.webp", width: 314, height: 314 } },
  { name: "Meghna Group of Industries", logo: { file: "meghna-group.webp", width: 159, height: 64 } },
  { name: "Micro Fibre Group", logo: { file: "micro-fibre-group.webp", width: 419, height: 346 } },
  { name: "Amber", logo: { file: "amber.webp", width: 225, height: 225 } },
  { name: "Suvastu Properties", logo: { file: "suvastu-properties.webp", width: 187, height: 126 } },
  { name: "Indesore", logo: { file: "indesore.webp", width: 512, height: 110 } },
  { name: "vivo", logo: { file: "vivo.webp", width: 316, height: 83 } },
  { name: "Sayeman Beach Resort", logo: { file: "sayeman-beach-resort.webp", width: 147, height: 150 } },
  { name: "Murad Apparels Ltd.", logo: { file: "murad-apparels.webp", width: 261, height: 60 } },
  { name: "SGS Bangladesh" },
  { name: "Summit Group" },
  { name: "Fullcharm Group" },
];
