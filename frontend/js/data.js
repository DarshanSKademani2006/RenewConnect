// Structured Domain Data for RenewConnect (India & Karnataka Context)

const KNOWLEDGE_TOPICS = [
  {
    id: "solar",
    title: "Solar Energy",
    category: "Photovoltaic & Thermal",
    tagline: "Converting abundant sunlight into clean electricity and heat.",
    svg: `<svg width="64" height="64" viewBox="0 0 64 64" fill="none"><circle cx="32" cy="32" r="14" fill="#facc15"/><path d="M32 6v6M32 52v6M6 32h6M52 32h6M13.6 13.6l4.2 4.2M46.2 46.2l4.2 4.2M50.4 13.6l-4.2 4.2M17.8 46.2l-4.2 4.2" stroke="#eab308" stroke-width="4" stroke-linecap="round"/></svg>`,
    intro: "Solar energy harnesses radiant light and heat from the sun using Photovoltaic (PV) panels or solar thermal collectors. India receives 4 to 7 kWh/sq.m/day of solar radiation across most regions.",
    howItWorks: "Semiconductor cells (usually crystalline silicon) absorb photons from sunlight, knocking electrons loose to create Direct Current (DC). An inverter converts DC into Alternating Current (AC) for household and grid use.",
    types: ["On-Grid (Grid-Tied) Solar PV", "Off-Grid Solar with Battery Storage", "Hybrid Solar Systems", "Solar Water Heaters (ETC & FPC)"],
    applications: ["Residential rooftops", "College & school campuses", "Agricultural solar water pumps", "Street lighting"],
    advantages: ["Zero fuel cost and low maintenance", "Modular scalability from 1 kW to MW scale", "Eligible for net metering and central subsidies"],
    limitations: ["Weather and daylight dependent", "Requires shadow-free roof or land area", "Battery storage increases upfront cost"],
    example: "Pavagada Solar Park in Tumakuru district, Karnataka (2,050 MW capacity) is one of India's largest solar installations."
  },
  {
    id: "wind",
    title: "Wind Energy",
    category: "Kinetic Aerodynamics",
    tagline: "Harnessing moving air currents to spin utility and hybrid turbines.",
    svg: `<svg width="64" height="64" viewBox="0 0 64 64" fill="none"><path d="M32 32V58" stroke="#15803d" stroke-width="4" stroke-linecap="round"/><path d="M32 32L20 12L30 28Z" fill="#0ea5e9"/><path d="M32 32L52 36L34 34Z" fill="#0ea5e9"/><path d="M32 32L18 46L30 34Z" fill="#0ea5e9"/><circle cx="32" cy="32" r="3" fill="#14532d"/></svg>`,
    intro: "Wind energy captures the kinetic energy of atmospheric air currents caused by uneven heating of the Earth's surface.",
    howItWorks: "Wind flows over aerodynamic rotor blades, creating lift that spins a central hub connected to a gearbox and electrical generator inside the nacelle.",
    types: ["Horizontal-Axis Wind Turbines (HAWT)", "Vertical-Axis Wind Turbines (VAWT)", "Wind-Solar Hybrid Systems"],
    applications: ["Utility-scale wind farms", "Coastal and hilltop power generation", "Small wind-solar hybrid systems for institutions"],
    advantages: ["High energy yield at windy sites", "Land beneath turbines can still be used for farming", "Generates power day and night when wind blows"],
    limitations: ["Site-specific (requires consistent wind speeds > 5 m/s)", "Not suitable for dense urban rooftops", "Visual and acoustic impact near settlements"],
    example: "Chitradurga and Gadag districts in Karnataka host major wind energy corridors supplying clean electricity to the state grid."
  },
  {
    id: "hydro",
    title: "Hydropower (Small & Micro)",
    category: "Hydrokinetic",
    tagline: "Generating reliable electricity from flowing water and canal drops.",
    svg: `<svg width="64" height="64" viewBox="0 0 64 64" fill="none"><path d="M12 40c6-6 14-6 20 0s14 6 20 0" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/><path d="M12 50c6-6 14-6 20 0s14 6 20 0" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/><path d="M32 10C32 10 20 24 20 30a12 12 0 0024 0c0-6-12-20-12-20z" fill="#0ea5e9"/></svg>`,
    intro: "Hydropower uses the gravitational force of falling or flowing water. Small hydro projects (up to 25 MW in India) offer clean, decentralized power with minimal ecological disruption.",
    howItWorks: "Water channeled through a penstock pipe strikes turbine runners (Pelton, Francis, or Kaplan), spinning a shaft coupled to an alternator.",
    types: ["Run-of-River Small Hydro", "Canal-Drop Micro Hydro", "Pumped Hydro Storage"],
    applications: ["Rural electrification in hilly regions", "Irrigation canal power generation", "Grid stabilization"],
    advantages: ["High efficiency (up to 85-90%)", "Continuous 24/7 baseload generation when water flows", "Long operational lifespan (30-50 years)"],
    limitations: ["Dependent on seasonal rainfall and river flow", "Requires civil engineering and water rights clearance"],
    example: "Sharavathi and Kali river basins in Karnataka have historically anchored the state's renewable power generation."
  },
  {
    id: "biomass",
    title: "Biomass & Biogas",
    category: "Bio-Energy",
    tagline: "Converting agricultural residue and organic waste into clean fuel and power.",
    svg: `<svg width="64" height="64" viewBox="0 0 64 64" fill="none"><path d="M32 54V28" stroke="#15803d" stroke-width="4" stroke-linecap="round"/><path d="M32 34C20 34 14 22 14 14c10 0 18 6 18 20z" fill="#22c55e"/><path d="M32 28C44 28 50 18 50 10c-10 0-18 6-18 18z" fill="#16a34a"/></svg>`,
    intro: "Biomass and biogas transform crop residues, cattle dung, food waste, and agro-industrial byproducts into usable heat, cooking gas, or electricity.",
    howItWorks: "Anaerobic digestion breaks down wet organic waste in an oxygen-free digester to produce methane-rich biogas, while dry biomass is gasified or combusted in boilers.",
    types: ["Fixed-Dome & Floating-Drum Biogas Plants", "Biomass Gasifiers", "Compressed Biogas (CBG) & Briquettes"],
    applications: ["Clean rural cooking fuel", "Dairy farm & hostel kitchen waste-to-energy", "Agro-processing industry boilers"],
    advantages: ["Solves organic waste disposal problems", "Produces nutrient-rich bio-slurry fertilizer as byproduct", "Dispatchable energy independent of weather"],
    limitations: ["Requires steady supply of organic feedstock", "Needs regular feeding and slurry management"],
    example: "Community biogas plants in rural Karnataka districts power dairy chilling units and provide clean cooking gas to households."
  },
  {
    id: "geothermal",
    title: "Geothermal Energy",
    category: "Subsurface Thermal",
    tagline: "Tapping Earth's natural internal heat for heating, cooling, and power.",
    svg: `<svg width="64" height="64" viewBox="0 0 64 64" fill="none"><rect x="10" y="38" width="44" height="16" rx="4" fill="#9a3412"/><path d="M24 34c0-6 4-8 4-14M32 34c0-6 4-8 4-14M40 34c0-6 4-8 4-14" stroke="#ef4444" stroke-width="3" stroke-linecap="round"/></svg>`,
    intro: "Geothermal energy utilizes thermal energy stored beneath the Earth's crust, ranging from shallow ground-source heat pumps to deep hydrothermal reservoirs.",
    howItWorks: "Ground-source heat pumps circulate fluid through buried pipes to exchange heat with stable underground temperatures, while deep wells extract steam to drive turbines.",
    types: ["Ground-Source Heat Pumps (GSHP)", "Direct-Use Hot Springs", "Binary Cycle Geothermal Plants"],
    applications: ["Energy-efficient building HVAC (heating/cooling)", "Greenhouse agriculture & food dehydration", "Industrial process heating"],
    advantages: ["24/7 availability with minimal land footprint", "Extremely low operating emissions"],
    limitations: ["High upfront drilling cost", "High-temperature resources in India are geographically limited (e.g., Puga Valley, Ladakh)"],
    example: "ONGC is developing India's first geothermal field project at Puga Valley in Ladakh."
  },
  {
    id: "hybrid",
    title: "Hybrid & Microgrid Systems",
    category: "Integrated Clean Energy",
    tagline: "Combining multiple renewables with smart storage for reliable local power.",
    svg: `<svg width="64" height="64" viewBox="0 0 64 64" fill="none"><rect x="12" y="16" width="40" height="32" rx="6" stroke="#15803d" stroke-width="4"/><path d="M34 22L24 34h8l-2 8 10-12h-8l2-8z" fill="#eab308"/></svg>`,
    intro: "Hybrid renewable systems combine two or more energy sources—such as solar PV and wind or biogas—with battery storage to overcome single-source intermittency.",
    howItWorks: "A smart charge controller and hybrid inverter balance generation from solar panels during the day and wind/biogas or batteries during peak evening demand.",
    types: ["Solar-Wind Hybrid", "Solar-Biogas Community Microgrids", "Solar + LiFePO4 Battery Backup"],
    applications: ["Rural microgrids and primary health centres", "Engineering college laboratories", "Small commercial shops facing power cuts"],
    advantages: ["Higher reliability than standalone solar", "Reduces diesel generator dependency"],
    limitations: ["Higher system design complexity", "Requires periodic battery health monitoring"],
    example: "MNRE National Wind-Solar Hybrid Policy promotes hybrid plants across high-resource states including Karnataka."
  }
];

const SOLUTIONS_DATA = [
  {
    title: "Grid-Connected Rooftop Solar PV",
    audience: "Households",
    requirements: "Shadow-free RCC/metal roof (100 sq.ft per kW), active DISCOM connection (e.g., BESCOM/HESCOM), net-meter approval.",
    applications: "Powering fans, lights, refrigerators, computers, and exporting surplus units to the grid.",
    benefits: "Reduces monthly electricity bills by 60-85%; eligible for PM Surya Ghar central subsidy (up to 3 kW).",
    limitations: "Standard on-grid systems shut down during grid outages unless paired with hybrid battery backup.",
    costRange: "Approx. ₹55,000 – ₹65,000 per kW (before government subsidy)."
  },
  {
    title: "Solar Water Heater (ETC / FPC)",
    audience: "Households",
    requirements: "South-facing terrace space (30–50 sq.ft) and overhead cold-water tank elevation.",
    applications: "Daily domestic hot water for bathing and kitchen use (100 to 300 Litres Per Day).",
    benefits: "Replaces 1.5–2 kW electric geysers, saving ~800–1,200 kWh/year per household.",
    limitations: "Requires backup electric coil during prolonged monsoon cloud cover.",
    costRange: "Approx. ₹18,000 – ₹35,000 for 100–200 LPD capacity."
  },
  {
    title: "Campus Solar Plant & Smart Energy Lab",
    audience: "Educational Institutions",
    requirements: "Large academic building rooftops (10 kW to 100+ kW), LT/HT transformer synchronization.",
    applications: "Daytime power for classrooms, computer labs, libraries, and student demonstration learning.",
    benefits: "Matches peak daytime college hours; strong educational value and carbon footprint reduction.",
    limitations: "Requires institutional approval and scheduled panel cleaning during summer.",
    costRange: "Approx. ₹48,000 – ₹58,000 per kW (economies of scale)."
  },
  {
    title: "Commercial Rooftop Solar & LED Retrofit",
    audience: "Small Businesses",
    requirements: "Shop/workshop roof area, commercial electricity connection, daytime load profile.",
    applications: "Retail shops, clinics, tailoring units, small cold storages, and offices.",
    benefits: "Offsets higher commercial tariff slabs (₹8–₹11/unit), yielding faster payback (3–4 years).",
    limitations: "Commercial connections are generally excluded from residential domestic subsidies.",
    costRange: "Approx. ₹50,000 – ₹60,000 per kW + LED retrofit costs."
  },
  {
    title: "Solar Street Lighting & Community Biogas",
    audience: "Community Organisations",
    requirements: "Open village/layout roads with sunlight access; organic waste or cattle dung supply for biogas.",
    applications: "Apartment complexes, gram panchayat roads, community kitchens, and parks.",
    benefits: "Enhances night safety with zero grid wiring; turns community kitchen waste into cooking gas.",
    limitations: "Requires a local maintenance committee for battery replacement (every 4–5 years) and digester feeding.",
    costRange: "Solar street light: ₹12,000 – ₹22,000/pole; Community biogas: varies by cubic-meter capacity."
  },
  {
    title: "Solar-Powered Agricultural Water Pump",
    audience: "Community Organisations",
    requirements: "Borewell or open well water source, shadow-free farm patch, PM-KUSUM eligibility.",
    applications: "Daytime farm irrigation and community water supply without diesel generators.",
    benefits: "Eliminates diesel fuel expenses and dependence on erratic night-time rural power supply.",
    limitations: "Higher upfront capital without scheme subsidy; requires theft-protected mounting.",
    costRange: "3 HP – 5 HP systems: ₹1.8 Lakh – ₹3.2 Lakh (before PM-KUSUM subsidy)."
  }
];

const COMPARISON_DATA = [
  {
    tech: "Solar PV",
    bestScale: "1 kW (Home) to MW (Utility)",
    applications: "Rooftops, campuses, street lights, water pumps",
    advantages: "Easy rooftop installation, modular, low maintenance, strong subsidies",
    limitations: "Daytime only; needs shadow-free roof area",
    suitability: "Best overall choice for Indian households, schools, and small shops"
  },
  {
    tech: "Wind Energy",
    bestScale: "5 kW (Hybrid) to Multi-MW Farms",
    applications: "High-wind corridors, coastal/hilltop farms, wind-solar hybrids",
    advantages: "Generates power day and night; high output in windy zones",
    limitations: "Site-dependent wind speed; unsuitable for urban rooftops",
    suitability: "Suitable for open windy regions (e.g., Chitradurga, Gadag) & institutions"
  },
  {
    tech: "Small Hydropower",
    bestScale: "10 kW (Micro) to 25 MW",
    applications: "Irrigation canal drops, perennial hill streams",
    advantages: "High efficiency, continuous 24/7 generation during water flow",
    limitations: "Requires flowing water head and civil infrastructure",
    suitability: "Suitable for rural communities near canals or Western Ghats streams"
  },
  {
    tech: "Biomass & Biogas",
    bestScale: "2 m³ (Home) to Industrial Boilers",
    applications: "Cooking gas, hostel kitchens, dairy farms, agro-waste power",
    advantages: "Converts waste to energy; produces organic fertilizer; 24/7 dispatchable",
    limitations: "Needs daily organic feedstock and periodic maintenance",
    suitability: "Ideal for rural households with livestock, hostels, and agro-communities"
  }
];

const PRACTICES_DATA = [
  {
    category: "Households",
    title: "Switch to BEE 5-Star BLDC Ceiling Fans",
    what: "Replace older 75W–80W induction ceiling fans with 28W–32W Brushless DC (BLDC) fans.",
    why: "Ceiling fans run 10–16 hours daily in India and account for up to 30% of a typical household's electricity bill.",
    how: "Prioritize upgrading bedroom and living room fans first; use remote speed regulation instead of resistive regulators."
  },
  {
    category: "Households",
    title: "Set Air Conditioners to 24°C – 25°C",
    what: "Maintain AC thermostat temperature at 24°C instead of 18°C–20°C and clean filters every 2 weeks.",
    why: "Every 1°C increase in AC temperature setting saves roughly 6% of compressor electricity consumption (BEE guideline).",
    how: "Enable Eco/Sleep mode at night, seal window gaps, and pair the AC with a low-wattage ceiling fan for air circulation."
  },
  {
    category: "Lighting & Ventilation",
    title: "100% LED Lighting & Task Lighting",
    what: "Replace all incandescent bulbs (60W–100W) and aging tube lights (40W) with 9W–18W LEDs.",
    why: "LEDs consume up to 75–80% less power than incandescent lamps and last 25,000+ hours.",
    how: "Use warm/cool white LEDs matching room function and install task lamps on study desks instead of lighting entire rooms."
  },
  {
    category: "Lighting & Ventilation",
    title: "Daylight Harvesting & Cross-Ventilation",
    what: "Keep curtains open during daytime and arrange windows/vents for natural cross-breeze.",
    why: "Reduces artificial daytime lighting and mechanical cooling demand without any equipment cost.",
    how: "Paint interior walls in light reflective shades, keep window glass clean, and open opposite windows during morning/evening hours."
  },
  {
    category: "Households",
    title: "Eliminate Standby (Vampire) Power Loads",
    what: "Turn off TVs, set-top boxes, microwaves, Wi-Fi routers (at night), and phone chargers at the wall switch.",
    why: "Standby electronics quietly draw 5–10% of residential electricity throughout the year.",
    how: "Use extension boards with master switches for computer desks and entertainment units."
  },
  {
    category: "Schools & Businesses",
    title: "Zone-Wise Switching & Student Energy Monitors",
    what: "Label classroom/shop switchboards clearly and assign weekly student or staff energy monitors.",
    why: "Prevents fans and lights from running in empty classrooms, corridors, and stockrooms.",
    how: "Place 'Switch Off Before Leaving' stickers near exits and conduct monthly electricity meter reading reviews."
  }
];

const SCHEMES_DIRECTORY = [
  {
    name: "PM Surya Ghar: Muft Bijli Yojana",
    jurisdiction: "Central Government (MNRE, India)",
    summary: "National rooftop solar program supporting residential households to install grid-connected rooftop solar PV systems through a unified online portal and direct subsidy transfer.",
    portalName: "National Portal for Rooftop Solar",
    url: "https://pmsuryaghar.gov.in/",
    lastVerified: "December 2026"
  },
  {
    name: "PM-KUSUM (Pradhan Mantri Kisan Urja Suraksha evam Utthaan Mahabhiyan)",
    jurisdiction: "Central Government (MNRE, India)",
    summary: "Supports farmers and rural panchayats with standalone solar agricultural pumps, solarization of grid-connected pumps, and decentralized solar plants.",
    portalName: "MNRE PM-KUSUM Portal",
    url: "https://pmkusum.mnre.gov.in/",
    lastVerified: "December 2026"
  },
  {
    name: "Karnataka Renewable Energy Development Limited (KREDL)",
    jurisdiction: "Government of Karnataka (State Nodal Agency)",
    summary: "Official state agency implementing Karnataka's renewable energy policies, solar parks, small hydro, wind, and energy conservation programs.",
    portalName: "KREDL Official Website",
    url: "https://kredl.karnataka.gov.in/",
    lastVerified: "December 2026"
  },
  {
    name: "BESCOM / Karnataka ESCOMs Rooftop Solar & Net Metering",
    jurisdiction: "Karnataka Electricity Supply Companies",
    summary: "Technical feasibility guidelines, net-metering procedures, and consumer services for grid-connected rooftop solar in Bengaluru, Tumakuru, and surrounding districts.",
    portalName: "BESCOM Official Portal",
    url: "https://bescom.karnataka.gov.in/",
    lastVerified: "December 2026"
  },
  {
    name: "Bureau of Energy Efficiency (BEE) – Star Labeling & Go Electric",
    jurisdiction: "Ministry of Power, Government of India",
    summary: "Verified appliance energy-efficiency star ratings, household energy conservation manuals, and awareness resources.",
    portalName: "BEE India Official Portal",
    url: "https://beeindia.gov.in/",
    lastVerified: "December 2026"
  },
  {
    name: "Ministry of New and Renewable Energy (MNRE) – Knowledge & Biogas Resources",
    jurisdiction: "Government of India",
    summary: "Official national policies, National Bio-Energy Programme guidelines, educational publications, and state nodal agency directories.",
    portalName: "MNRE Official Website",
    url: "https://mnre.gov.in/",
    lastVerified: "December 2026"
  }
];

const COMMUNITY_CAMPAIGNS = [
  {
    type: "Awareness Campaign",
    title: "One Home, One Solar Water Heater Drive",
    schedule: "Monthly Community Workshop • Ward & Layout Level",
    details: "Interactive demonstrations comparing electric geyser bills vs. solar thermal systems for apartment associations."
  },
  {
    type: "Educational Activity",
    title: "College & High School Energy Audit Challenge",
    schedule: "Semester Activity • Engineering & Science Students",
    details: "Students audit campus classrooms, calculate kWh wastage, and present conservation proposals to institution management."
  },
  {
    type: "Sustainability Challenge",
    title: "30-Day 15% Electricity Reduction Challenge",
    schedule: "Open to Households & Small Shops",
    details: "Participants record their baseline monthly kWh bill, apply LED, BLDC fan, and 24°C AC habits, and compare next month's bill."
  }
];
