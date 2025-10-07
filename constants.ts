
export const NAV_LINKS = [
  { href: '#hero', label: 'Home' },
  { href: '#foundation', label: 'Foundation' },
  { href: '#creed', label: 'Our Creed' },
  { href: '#role', label: 'Your Role' },
  { href: '#inheritance', label: 'Our Inheritance' },
  { href: '#blueprints', label: 'Blueprints' },
];

export const SECTION_IDS = NAV_LINKS.map(link => link.href.substring(1));

export const CREED_TEXT = {
  p1: "I, believe that in my living lifetime, my Nation, Nigeria, shall become a technologically industrialized country, advancing in all fields of human endeavor — across the mountains of Media, Government, Education, Economy, Religion, Family, and Art — and shall stand as an example to all nations, all peoples, all tribes, and all tongues.",
  p2: "As a Nation Builder, I solemnly swear to contribute, in whatever way, shape, or form, to serve as a builder of the New Nigeria Tribe.",
  p3: "Therefore:",
  list: [
    "I will give of myself wholeheartedly to pursue the interests of my nation all my days.",
    "I will always represent, without prejudice, the tenets of my nation in words, deeds, and thoughts.",
    "I will never give up, give in, or give out in my relentless and confident desire to work with people across cultures, tribes, religions, and geography to build a great nation.",
    "I will serve as an ambassador of my nation wherever I am found and in whatever I am given to do.",
    "I will offer my life, my resources, and all that I am and have, to ensure that the vision of a new nation guides every decision I make."
  ],
  p4: "And for the support of this Creed, with firm reliance on the protection of the Saviour of my life, I pledge to my nation and its citizenry my blood, my sweat, and my tears — as a covenant with the God who builds all nations.",
  p5: "IN 7 DECADES NIGERIA IS BUILT"
};


// Data for South Korea GDP Chart
export const skData = [
  { name: '1960', 'GDP Per Capita (USD)': 79 },
  { name: '1970', 'GDP Per Capita (USD)': 279 },
  { name: '1980', 'GDP Per Capita (USD)': 1773 },
  { name: '1990', 'GDP Per Capita (USD)': 6505 },
  { name: '2000', 'GDP Per Capita (USD)': 12263 },
  { name: '2010', 'GDP Per Capita (USD)': 23077 },
  { name: '2020', 'GDP Per Capita (USD)': 31631 },
];

// Data for Singapore Corruption Perception Chart
// Source: Transparency International Corruption Perception Index (CPI).
// Scores are on a scale of 0-100, where 100 is "very clean".
export const sgData = [
    { name: '1995', 'Corruption Perception Score': 93 }, // Score was 9.26/10, normalized to ~93
    { name: '2005', 'Corruption Perception Score': 94 }, // Score was 9.4/10, normalized to 94
    { name: '2015', 'Corruption Perception Score': 85 },
    { name: '2023', 'Corruption Perception Score': 83 },
];

// Data for Malaysia Manufacturing Chart
// Source: World Bank, Manufacturing, value added (% of GDP)
export const myData = [
    { name: '1975', 'Manufacturing (% of GDP)': 16 },
    { name: '1985', 'Manufacturing (% of GDP)': 19 },
    { name: '1995', 'Manufacturing (% of GDP)': 25 },
    { name: '2005', 'Manufacturing (% of GDP)': 28 },
    { name: '2015', 'Manufacturing (% of GDP)': 23 },
    { name: '2022', 'Manufacturing (% of GDP)': 24 },
];

// Data for India IT Services Chart
// Source: NASSCOM, IBEF reports on IT-BPM industry revenue
export const inData = [
    { name: '2000', 'IT Exports (Billion USD)': 4 },
    { name: '2005', 'IT Exports (Billion USD)': 22 },
    { name: '2010', 'IT Exports (Billion USD)': 59 },
    { name: '2015', 'IT Exports (Billion USD)': 108 },
    { name: '2023', 'IT Exports (Billion USD)': 194 },
];

// Data for China Poverty Reduction Chart
// Source: World Bank, Poverty headcount ratio at $2.15 a day (2017 PPP) (% of population)
export const cnData = [
    { name: '1981', 'Extreme Poverty Rate (%)': 88 },
    { name: '1990', 'Extreme Poverty Rate (%)': 66 },
    { name: '2001', 'Extreme Poverty Rate (%)': 31 },
    { name: '2011', 'Extreme Poverty Rate (%)': 7.9 },
    { name: '2019', 'Extreme Poverty Rate (%)': 0.1 },
];
