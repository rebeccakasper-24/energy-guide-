// ============================================================
// ENERGY EFFICIENCY GUIDE — DATA FILE
// Sources: IRS, DOE, DSIRE, state energy offices, utility programs
// Last updated: April 2026
// ============================================================

const UPGRADES = {
  insulation: {
    id: "insulation",
    name: "Insulation & Air Sealing",
    icon: "🏠",
    emoji: "🏠",
    shortDesc: "Seal drafts and add insulation to dramatically cut heating and cooling costs.",
    longDesc: "Improving your home's insulation and sealing air leaks is often the single highest-ROI energy upgrade. Attic insulation, wall insulation, crawlspace encapsulation, and air sealing around windows, doors, and penetrations can reduce heating and cooling bills by 15–30%. This upgrade makes every other HVAC upgrade more effective.",
    avgCostLow: 1500,
    avgCostHigh: 6500,
    avgCostAfterIncentivesLow: 300,
    avgCostAfterIncentivesHigh: 4000,
    annualSavingsLow: 350,
    annualSavingsHigh: 1200,
    paybackYearsLow: 2,
    paybackYearsHigh: 8,
    co2ReductionLbsPerYear: 1800,
    affordabilityScore: 9,
    decarbScore: 6,
    renterEligible: "limited",
    renterNote: "Renters typically cannot undertake insulation work, but landlords may qualify for incentives. Some states allow renters to request WAP (Weatherization Assistance Program) assessments. Check if your state has a renter-specific weatherization program.",
    bestFor: ["homeowners", "landlords"],
    federalIncentives: [
      {
        name: "Energy Efficient Home Improvement Credit (25C)",
        maxAmount: 1200,
        type: "tax-credit",
        pct: 30,
        details: "30% of cost up to $1,200/year for insulation materials and air sealing. Stackable with state rebates.",
        url: "https://www.irs.gov/credits-deductions/energy-efficient-home-improvement-credit",
        expiresYear: 2025,
        note: "Verify current status — scheduled to expire end of 2025 under current law"
      },
      {
        name: "HOMES Rebates (Home Efficiency Rebates)",
        maxAmount: 8000,
        type: "rebate",
        details: "Up to $8,000 for whole-home efficiency retrofits achieving ≥35% energy reduction; up to $4,000 for ≥20% reduction. Available through participating states.",
        url: "https://homes.rewiringamerica.org/federal-incentives/home-efficiency-rebates"
      },
      {
        name: "Weatherization Assistance Program (WAP)",
        maxAmount: 10000,
        type: "grant",
        details: "Free weatherization services (insulation, air sealing, HVAC tune-up) for income-eligible households. No repayment required. Available to renters AND homeowners.",
        url: "https://www.energy.gov/wap/weatherization-assistance-program",
        renterEligible: true
      }
    ]
  },
  heatpump: {
    id: "heatpump",
    name: "Heat Pumps & HVAC",
    icon: "❄️",
    emoji: "❄️",
    shortDesc: "Replace gas or oil heating with an efficient electric heat pump — heat AND cool in one system.",
    longDesc: "Heat pumps are the most impactful heating and cooling upgrade available. They use electricity to move heat rather than generate it, achieving 200–400% efficiency (vs. 80–95% for gas furnaces). Modern cold-climate heat pumps work in temperatures as low as -15°F. Switching from gas or oil to a heat pump can reduce home heating emissions by 40–70%, depending on your grid's energy mix.",
    avgCostLow: 8000,
    avgCostHigh: 22000,
    avgCostAfterIncentivesLow: 0,
    avgCostAfterIncentivesHigh: 14000,
    annualSavingsLow: 500,
    annualSavingsHigh: 2500,
    paybackYearsLow: 6,
    paybackYearsHigh: 15,
    co2ReductionLbsPerYear: 4500,
    affordabilityScore: 7,
    decarbScore: 9,
    renterEligible: "rare",
    renterNote: "Heat pump installation is typically a landlord decision. However, renters can advocate through their utility or contact the HEEHRA program — some states allow renters to apply with landlord consent. Portable heat pump window units (~$400–$800) are renter-friendly and eligible for smaller HEEHRA rebates.",
    bestFor: ["homeowners"],
    federalIncentives: [
      {
        name: "Energy Efficient Home Improvement Credit (25C) — Heat Pump",
        maxAmount: 2000,
        type: "tax-credit",
        pct: 30,
        details: "Separate $2,000/year limit for heat pumps, heat pump water heaters, and biomass stoves — on top of the $1,200 general 25C limit.",
        url: "https://www.irs.gov/credits-deductions/energy-efficient-home-improvement-credit",
        expiresYear: 2025
      },
      {
        name: "HEEHRA Rebate (Home Electrification & Appliance Rebates)",
        maxAmount: 8000,
        type: "rebate",
        details: "Up to $8,000 for heat pump installation. 100% covered for low-income (<80% AMI); 50% covered for moderate-income (80–150% AMI). Available through participating states.",
        url: "https://www.energy.gov/scep/home-energy-rebates-programs",
        renterEligible: true
      }
    ]
  },
  solar: {
    id: "solar",
    name: "Solar & Battery Storage",
    icon: "☀️",
    emoji: "☀️",
    shortDesc: "Generate your own clean electricity and eliminate or drastically cut your utility bill.",
    longDesc: "Rooftop solar is the highest-impact single upgrade for homeowners who own their roof. Average residential solar systems generate 80–100% of home electricity needs, potentially eliminating the electric bill entirely. Battery storage adds resilience and allows storing excess solar for evening use or grid outages. Community solar programs allow renters and those who can't install panels to subscribe to a local solar array.",
    avgCostLow: 15000,
    avgCostHigh: 35000,
    avgCostAfterIncentivesLow: 10500,
    avgCostAfterIncentivesHigh: 24500,
    annualSavingsLow: 900,
    annualSavingsHigh: 2800,
    paybackYearsLow: 7,
    paybackYearsHigh: 12,
    co2ReductionLbsPerYear: 7000,
    affordabilityScore: 5,
    decarbScore: 10,
    renterEligible: "community-solar",
    renterNote: "Renters CAN participate through Community Solar programs — subscribe to a portion of a local solar farm and receive credits on your electric bill, typically saving 5–15% on electricity costs with no installation required. Check EnergySage or your utility for community solar options in your area.",
    bestFor: ["homeowners", "renters-community-solar"],
    federalIncentives: [
      {
        name: "Residential Clean Energy Credit (25D)",
        maxAmount: null,
        type: "tax-credit",
        pct: 30,
        details: "30% of total cost of solar panels, battery storage (3+ kWh), geothermal heat pumps, and small wind. No dollar cap. Available through 2032 (then steps down).",
        url: "https://www.irs.gov/credits-deductions/residential-clean-energy-credit"
      },
      {
        name: "HEEHRA Rebate — Battery Storage",
        maxAmount: 2000,
        type: "rebate",
        details: "Up to $2,000 for battery storage systems through participating state HEEHRA programs.",
        url: "https://www.energy.gov/scep/home-energy-rebates-programs"
      }
    ]
  },
  appliances: {
    id: "appliances",
    name: "Appliances & Water Heating",
    icon: "🍳",
    emoji: "🍳",
    shortDesc: "Switch to electric appliances — heat pump water heaters, induction stoves, and more.",
    longDesc: "Replacing gas appliances with efficient electric models eliminates fossil fuel combustion inside your home, improving indoor air quality and reducing emissions. Heat pump water heaters are 2–3x more efficient than standard electric or gas water heaters. Induction stoves cook faster and more precisely than gas, with no combustion byproducts. These upgrades have shorter payback periods than major HVAC work.",
    avgCostLow: 800,
    avgCostHigh: 5000,
    avgCostAfterIncentivesLow: 0,
    avgCostAfterIncentivesHigh: 3500,
    annualSavingsLow: 200,
    annualSavingsHigh: 800,
    paybackYearsLow: 2,
    paybackYearsHigh: 8,
    co2ReductionLbsPerYear: 1500,
    affordabilityScore: 9,
    decarbScore: 6,
    renterEligible: "yes",
    renterNote: "Induction cooktops (portable countertop models, ~$60–$120) are highly affordable for renters and eligible for HEEHRA rebates. Heat pump water heaters require landlord involvement, but some states have renter-accessible rebate paths. HEEHRA rebates are explicitly available to renters.",
    bestFor: ["homeowners", "renters"],
    federalIncentives: [
      {
        name: "HEEHRA — Heat Pump Water Heater",
        maxAmount: 1750,
        type: "rebate",
        details: "Up to $1,750 for ENERGY STAR-certified heat pump water heaters through participating state programs. Available to renters and homeowners.",
        url: "https://www.energy.gov/scep/home-energy-rebates-programs",
        renterEligible: true
      },
      {
        name: "HEEHRA — Electric Stove / Induction Range",
        maxAmount: 840,
        type: "rebate",
        details: "Up to $840 for qualifying induction ranges and electric stoves. Portable induction cooktops may qualify.",
        url: "https://www.energy.gov/scep/home-energy-rebates-programs",
        renterEligible: true
      },
      {
        name: "HEEHRA — Electric Clothes Dryer",
        maxAmount: 840,
        type: "rebate",
        details: "Up to $840 for heat pump or electric dryers replacing gas models.",
        url: "https://www.energy.gov/scep/home-energy-rebates-programs",
        renterEligible: true
      },
      {
        name: "Energy Efficient Home Improvement Credit (25C) — Water Heater",
        maxAmount: 600,
        type: "tax-credit",
        pct: 30,
        details: "30% of cost up to $600 for energy-efficient water heaters (non-heat pump). $2,000 limit applies separately for heat pump water heaters.",
        url: "https://www.irs.gov/credits-deductions/energy-efficient-home-improvement-credit",
        expiresYear: 2025
      }
    ]
  }
};

// ============================================================
// STATE DATA — All 50 states + DC
// ============================================================
const STATES = {
  AL: {
    name: "Alabama",
    abbr: "AL",
    region: "Southeast",
    stateAgencyName: "Alabama Department of Economic and Community Affairs (ADECA)",
    stateAgencyUrl: "https://adeca.alabama.gov/energy/",
    programStrength: 4,
    notes: "Alabama's state-level programs are limited. Most incentives come through major utilities like Alabama Power. The TVA EnergyRight program covers parts of northern Alabama served by TVA utilities.",
    rentersNote: "WAP (Weatherization Assistance Program) is available to income-eligible renters. Contact ADECA for referrals.",
    programs: [
      { name: "Alabama Power Home Energy Improvement", type: "utility-rebate", upgradeTypes: ["heatpump","appliances","insulation"], maxAmount: 1000, url: "https://www.alabamapower.com/home/products-services/energy-efficiency-programs.html", renterEligible: false },
      { name: "TVA EnergyRight (North Alabama)", type: "utility-rebate", upgradeTypes: ["heatpump","insulation","appliances"], maxAmount: 2500, url: "https://energyright.com/residential/", renterEligible: false },
      { name: "WAP Alabama (Income-Eligible)", type: "grant", upgradeTypes: ["insulation","heatpump"], maxAmount: 7500, url: "https://adeca.alabama.gov/energy/", renterEligible: true }
    ]
  },
  AK: {
    name: "Alaska",
    abbr: "AK",
    region: "Pacific",
    stateAgencyName: "Alaska Housing Finance Corporation (AHFC)",
    stateAgencyUrl: "https://www.ahfc.us/efficiency",
    programStrength: 7,
    notes: "Alaska has a strong weatherization focus due to extreme cold. AHFC runs the Home Energy Rebate program with significant incentives. Energy costs are high, making ROI exceptional.",
    rentersNote: "WAP available for income-eligible renters. Renter rebates available through some utilities.",
    programs: [
      { name: "AHFC Home Energy Rebate", type: "state-rebate", upgradeTypes: ["insulation","heatpump","appliances"], maxAmount: 10000, url: "https://www.ahfc.us/efficiency/home-energy-rebate-program", renterEligible: false },
      { name: "WAP Alaska (Income-Eligible)", type: "grant", upgradeTypes: ["insulation","heatpump"], maxAmount: 10000, url: "https://www.ahfc.us/efficiency/weatherization", renterEligible: true },
      { name: "Chugach Electric Conservation Rebates", type: "utility-rebate", upgradeTypes: ["insulation","heatpump","appliances"], maxAmount: 3000, url: "https://www.chugachelectric.com/residential/conserve-save", renterEligible: false }
    ]
  },
  AZ: {
    name: "Arizona",
    abbr: "AZ",
    region: "Southwest",
    stateAgencyName: "Arizona Department of Environmental Quality (ADEQ)",
    stateAgencyUrl: "https://azgeo.az.gov/azgeo/adeq/energy-programs",
    programStrength: 5,
    notes: "Arizona utilities APS, SRP, and TEP each run rebate programs. Solar incentives are particularly strong given abundant sunshine. The state does not have an income tax, limiting state-level tax credits.",
    rentersNote: "SRP and APS offer limited renter-accessible rebates. Community solar available through some providers.",
    programs: [
      { name: "APS Energy Efficiency Rebates", type: "utility-rebate", upgradeTypes: ["heatpump","insulation","appliances"], maxAmount: 2000, url: "https://www.aps.com/en/Residential/Save-Money-and-Energy/Rebates-and-Incentives", renterEligible: false },
      { name: "SRP Energy Efficiency Program", type: "utility-rebate", upgradeTypes: ["heatpump","insulation","appliances"], maxAmount: 1500, url: "https://www.srpnet.com/energy-savings-rebates/home", renterEligible: false },
      { name: "Tucson Electric Power (TEP) Rebates", type: "utility-rebate", upgradeTypes: ["heatpump","solar","appliances"], maxAmount: 2000, url: "https://www.tep.com/rebates/", renterEligible: false },
      { name: "WAP Arizona (Income-Eligible)", type: "grant", upgradeTypes: ["insulation","heatpump"], maxAmount: 7500, url: "https://des.az.gov/services/utility-assistance/weatherization-assistance-program", renterEligible: true }
    ]
  },
  AR: {
    name: "Arkansas",
    abbr: "AR",
    region: "South Central",
    stateAgencyName: "Arkansas Energy Office",
    stateAgencyUrl: "https://www.arkansasenergy.org/",
    programStrength: 3,
    notes: "Arkansas has limited state programs. Entergy Arkansas offers some rebates. The Weatherization Assistance Program is available for low-income households.",
    rentersNote: "WAP available for income-eligible renters through the Arkansas Energy Office.",
    programs: [
      { name: "Entergy Arkansas Efficiency Programs", type: "utility-rebate", upgradeTypes: ["heatpump","insulation","appliances"], maxAmount: 800, url: "https://www.entergy-arkansas.com/your_home/save_energy/", renterEligible: false },
      { name: "WAP Arkansas (Income-Eligible)", type: "grant", upgradeTypes: ["insulation","heatpump"], maxAmount: 7500, url: "https://www.arkansasenergy.org/energy-programs/weatherization", renterEligible: true }
    ]
  },
  CA: {
    name: "California",
    abbr: "CA",
    region: "Pacific",
    stateAgencyName: "California Energy Commission (CEC)",
    stateAgencyUrl: "https://www.energy.ca.gov/",
    programStrength: 10,
    notes: "California has the nation's most comprehensive energy efficiency ecosystem. TECH Clean California runs the state's HEEHRA program. The Self-Generation Incentive Program (SGIP) funds battery storage. Go Solar California and utilities run extensive rebate programs. Income-qualified households can receive deep discounts.",
    rentersNote: "California's HEEHRA program explicitly includes renters. The Low-Income Weatherization Program (LIWP) is available for renters of all income levels in disadvantaged communities. Community solar is available statewide.",
    programs: [
      { name: "TECH Clean California (HEEHRA)", type: "state-rebate", upgradeTypes: ["heatpump","appliances","insulation"], maxAmount: 14000, url: "https://techcleanca.com/", renterEligible: true },
      { name: "Self-Generation Incentive Program (SGIP)", type: "state-rebate", upgradeTypes: ["solar"], maxAmount: 1000, url: "https://www.cpuc.ca.gov/sgip", renterEligible: false },
      { name: "Low-Income Weatherization Program (LIWP)", type: "state-grant", upgradeTypes: ["insulation","solar","heatpump"], maxAmount: 20000, url: "https://www.energy.ca.gov/programs-and-topics/programs/low-income-weatherization-program", renterEligible: true },
      { name: "PG&E Energy Efficiency Rebates", type: "utility-rebate", upgradeTypes: ["heatpump","insulation","appliances"], maxAmount: 3000, url: "https://www.pge.com/en/my-energy/save-energy-and-money/home-energy-programs/rebates-and-programs.html", renterEligible: false },
      { name: "SCE Residential Programs", type: "utility-rebate", upgradeTypes: ["heatpump","insulation","appliances"], maxAmount: 3000, url: "https://www.sce.com/residential/rebates-savings", renterEligible: false },
      { name: "SDG&E EE Rebates", type: "utility-rebate", upgradeTypes: ["heatpump","insulation","appliances"], maxAmount: 2000, url: "https://www.sdge.com/residential/products-services/home-efficiency/rebates", renterEligible: false }
    ]
  },
  CO: {
    name: "Colorado",
    abbr: "CO",
    region: "Mountain West",
    stateAgencyName: "Colorado Energy Office (CEO)",
    stateAgencyUrl: "https://energyoffice.colorado.gov/",
    programStrength: 8,
    notes: "Colorado has strong programs through the Colorado Energy Office and Xcel Energy. The HEAR (Home Electrification and Appliance Rebate) program launched in late 2025 for income-eligible households.",
    rentersNote: "Colorado's HEAR program is available to renters in income-eligible categories. Xcel Energy has renter-accessible rebates for smart thermostats and efficient appliances.",
    programs: [
      { name: "Colorado HEAR Program (IRA-funded)", type: "state-rebate", upgradeTypes: ["heatpump","appliances","insulation"], maxAmount: 14000, url: "https://energyoffice.colorado.gov/climate-energy/buildings/home-electrification-appliance-rebates", renterEligible: true },
      { name: "Xcel Energy Rebates", type: "utility-rebate", upgradeTypes: ["heatpump","insulation","appliances","solar"], maxAmount: 3000, url: "https://www.xcelenergy.com/programs_and_rebates/residential_programs_and_rebates", renterEligible: false },
      { name: "Black Hills Energy Rebates", type: "utility-rebate", upgradeTypes: ["heatpump","insulation","appliances"], maxAmount: 1500, url: "https://www.blackhillsenergy.com/energy-efficiency-programs", renterEligible: false },
      { name: "WAP Colorado (Income-Eligible)", type: "grant", upgradeTypes: ["insulation","heatpump"], maxAmount: 8500, url: "https://energyoffice.colorado.gov/climate-energy/buildings/weatherization", renterEligible: true }
    ]
  },
  CT: {
    name: "Connecticut",
    abbr: "CT",
    region: "Northeast",
    stateAgencyName: "Connecticut DEEP / Energize Connecticut",
    stateAgencyUrl: "https://www.energizect.com/",
    programStrength: 9,
    notes: "Connecticut's Energize Connecticut program is one of the strongest in the nation. It offers comprehensive rebates for heat pumps, insulation, solar, and appliances, with financing options for all income levels.",
    rentersNote: "The CT HOMES program includes renter provisions. Income-eligible renters can receive deep subsidies. Community solar available statewide.",
    programs: [
      { name: "Energize CT Heat Pump Rebate", type: "state-rebate", upgradeTypes: ["heatpump"], maxAmount: 10000, url: "https://www.energizect.com/your-home/solutions-list/ductless-cooling-and-heating", renterEligible: false },
      { name: "Energize CT Weatherization", type: "state-rebate", upgradeTypes: ["insulation"], maxAmount: 2500, url: "https://www.energizect.com/your-home/solutions-list/home-energy-solutions", renterEligible: false },
      { name: "CT Solar Incentive Program", type: "state-rebate", upgradeTypes: ["solar"], maxAmount: 5000, url: "https://www.energizect.com/your-home/solutions-list/residential-solar", renterEligible: false },
      { name: "CT HOMES (Income-Eligible)", type: "state-grant", upgradeTypes: ["insulation","heatpump","appliances"], maxAmount: 12000, url: "https://www.energizect.com/ct-homes", renterEligible: true }
    ]
  },
  DE: {
    name: "Delaware",
    abbr: "DE",
    region: "Mid-Atlantic",
    stateAgencyName: "Delaware Division of Energy & Climate",
    stateAgencyUrl: "https://dnrec.delaware.gov/energy-climate/",
    programStrength: 6,
    notes: "Delaware has utility-based programs through Delmarva Power and Delaware Electric Cooperative. The state's Weatherization Assistance Program is active.",
    rentersNote: "WAP available for income-eligible renters. Delmarva Power offers limited renter rebates.",
    programs: [
      { name: "Delmarva Power Efficiency Rebates", type: "utility-rebate", upgradeTypes: ["heatpump","insulation","appliances"], maxAmount: 1500, url: "https://www.delmarva.com/save-energy-and-money/for-your-home/", renterEligible: false },
      { name: "Delaware Weatherization Assistance", type: "grant", upgradeTypes: ["insulation","heatpump"], maxAmount: 7500, url: "https://dnrec.delaware.gov/energy-climate/weatherization/", renterEligible: true }
    ]
  },
  DC: {
    name: "Washington D.C.",
    abbr: "DC",
    region: "Mid-Atlantic",
    stateAgencyName: "DC Sustainable Energy Utility (DCSEU)",
    stateAgencyUrl: "https://www.dcseu.com/",
    programStrength: 10,
    notes: "DC has one of the strongest energy efficiency programs in the nation through the DC Sustainable Energy Utility. Programs are available for all income levels with excellent subsidies for low/moderate income.",
    rentersNote: "DCSEU has explicit renter programs. Low-income renters can receive free upgrades including smart thermostats, efficient appliances, and weatherization. Community solar also available.",
    programs: [
      { name: "DCSEU Home Performance Rebates", type: "state-rebate", upgradeTypes: ["insulation","heatpump","appliances"], maxAmount: 8000, url: "https://www.dcseu.com/homes/rebates", renterEligible: false },
      { name: "DCSEU Low-Income Program", type: "state-grant", upgradeTypes: ["insulation","heatpump","appliances"], maxAmount: 12000, url: "https://www.dcseu.com/homes/income-qualified", renterEligible: true },
      { name: "DC HEEHRA Program", type: "state-rebate", upgradeTypes: ["heatpump","appliances","insulation"], maxAmount: 14000, url: "https://www.dcseu.com/", renterEligible: true },
      { name: "Pepco Efficiency Rebates", type: "utility-rebate", upgradeTypes: ["heatpump","insulation","appliances"], maxAmount: 2000, url: "https://www.pepco.com/my-account/energy-saving/", renterEligible: false }
    ]
  },
  FL: {
    name: "Florida",
    abbr: "FL",
    region: "Southeast",
    stateAgencyName: "Florida Department of Agriculture and Consumer Services (FDACS)",
    stateAgencyUrl: "https://www.fdacs.gov/Consumer-Resources/Home-Energy",
    programStrength: 4,
    notes: "Florida has limited state programs but strong utility programs and excellent solar potential. FPL, Duke Energy, and TECO each run rebate programs. The net metering policy makes solar highly attractive.",
    rentersNote: "WAP available for income-eligible renters. FPL has limited renter rebates. Community solar available in some territories.",
    programs: [
      { name: "FPL On Call / Efficiency Rebates", type: "utility-rebate", upgradeTypes: ["heatpump","insulation","appliances"], maxAmount: 1500, url: "https://www.fpl.com/savings/rebates-incentives.html", renterEligible: false },
      { name: "Duke Energy Florida Rebates", type: "utility-rebate", upgradeTypes: ["heatpump","insulation","appliances"], maxAmount: 1500, url: "https://www.duke-energy.com/home/products/home-energy-improvement/florida", renterEligible: false },
      { name: "TECO Energy Wise Rebates", type: "utility-rebate", upgradeTypes: ["heatpump","insulation","appliances"], maxAmount: 1000, url: "https://www.tampaelectric.com/residential/savemoney/", renterEligible: false },
      { name: "WAP Florida (Income-Eligible)", type: "grant", upgradeTypes: ["insulation","heatpump"], maxAmount: 7500, url: "https://www.floridahousing.org/programs/weatherization", renterEligible: true }
    ]
  },
  GA: {
    name: "Georgia",
    abbr: "GA",
    region: "Southeast",
    stateAgencyName: "Georgia Environmental Finance Authority (GEFA)",
    stateAgencyUrl: "https://gefa.georgia.gov/",
    programStrength: 7,
    notes: "Georgia launched one of the first state HEEHRA programs. Georgia's Home Energy Rebates (through GEFA) are live and available for income-eligible households. Georgia Power also runs robust rebate programs.",
    rentersNote: "Georgia's HEEHRA program is available to renters. Eligible households can receive up to $16,000. WAP also available for low-income renters.",
    programs: [
      { name: "Georgia Home Energy Rebates (HEEHRA)", type: "state-rebate", upgradeTypes: ["heatpump","appliances","insulation"], maxAmount: 16000, url: "https://energyrebates.georgia.gov/", renterEligible: true },
      { name: "Georgia Power EE Rebates", type: "utility-rebate", upgradeTypes: ["heatpump","insulation","appliances"], maxAmount: 2000, url: "https://www.georgiapower.com/home/savings-and-rebates.html", renterEligible: false },
      { name: "WAP Georgia (Income-Eligible)", type: "grant", upgradeTypes: ["insulation","heatpump"], maxAmount: 7500, url: "https://gefa.georgia.gov/programs/weatherization-assistance-program", renterEligible: true }
    ]
  },
  HI: {
    name: "Hawaii",
    abbr: "HI",
    region: "Pacific",
    stateAgencyName: "Hawaii State Energy Office (HSEO)",
    stateAgencyUrl: "https://energy.hawaii.gov/",
    programStrength: 9,
    notes: "Hawaii has exceptional solar and battery storage economics — electricity prices are among the nation's highest (~$0.40/kWh). The Green Energy Money $aver (GEMS) program offers on-bill financing. The state also has a 35% state solar tax credit (capped at $5,000).",
    rentersNote: "Community solar is actively promoted by HSEO. GEMS on-bill financing is transferable, making solar more accessible for renters indirectly.",
    programs: [
      { name: "Hawaii Solar Tax Credit (State 35%)", type: "state-tax-credit", upgradeTypes: ["solar"], maxAmount: 5000, url: "https://energy.hawaii.gov/", renterEligible: false },
      { name: "GEMS On-Bill Financing (Solar/Efficiency)", type: "state-loan", upgradeTypes: ["solar","heatpump","insulation"], maxAmount: 100000, url: "https://gems.hawaii.gov/", renterEligible: false },
      { name: "Hawaiian Electric EE Rebates", type: "utility-rebate", upgradeTypes: ["heatpump","appliances","insulation"], maxAmount: 2500, url: "https://www.hawaiianelectric.com/products-and-services/customer-programs/rebates-and-incentives", renterEligible: false }
    ]
  },
  ID: {
    name: "Idaho",
    abbr: "ID",
    region: "Pacific Northwest",
    stateAgencyName: "Idaho Office of Energy & Mineral Resources",
    stateAgencyUrl: "https://oemr.idaho.gov/",
    programStrength: 5,
    notes: "Idaho has limited state programs but strong utility programs. Idaho Power and Avista Utilities each offer robust rebates. Electricity is very affordable in Idaho (largely hydropower), but heat pump efficiency still makes sense.",
    rentersNote: "WAP available for income-eligible renters. Limited renter-specific utility rebates.",
    programs: [
      { name: "Idaho Power Rebates & Incentives", type: "utility-rebate", upgradeTypes: ["heatpump","insulation","appliances","solar"], maxAmount: 3000, url: "https://www.idahopower.com/energy-environment/using-energy-wisely/home-energy-audit/", renterEligible: false },
      { name: "Avista Utilities Efficiency Rebates", type: "utility-rebate", upgradeTypes: ["heatpump","insulation","appliances"], maxAmount: 2000, url: "https://www.myavista.com/products-services/for-your-home/rebates-and-incentives", renterEligible: false },
      { name: "WAP Idaho (Income-Eligible)", type: "grant", upgradeTypes: ["insulation","heatpump"], maxAmount: 7500, url: "https://oemr.idaho.gov/weatherization/", renterEligible: true }
    ]
  },
  IL: {
    name: "Illinois",
    abbr: "IL",
    region: "Midwest",
    stateAgencyName: "Illinois Energy Now / DCEO",
    stateAgencyUrl: "https://www2.illinois.gov/dceo/EveryDayMatters/EnergyUtilitiesRecycling/energy/",
    programStrength: 7,
    notes: "Illinois has strong programs through ComEd and Peoples Energy. The Illinois HEEHRA program is expected in 2025. Illinois also has a robust weatherization network.",
    rentersNote: "WAP Illinois (one of the largest in the country) covers renters. ComEd has limited renter rebates. Community solar available statewide.",
    programs: [
      { name: "ComEd Energy Efficiency Program", type: "utility-rebate", upgradeTypes: ["heatpump","insulation","appliances"], maxAmount: 2500, url: "https://www.comed.com/WaysToSave/ForYourHome/Pages/RebatesIncentives.aspx", renterEligible: false },
      { name: "Peoples Gas Energy Savings", type: "utility-rebate", upgradeTypes: ["insulation","appliances"], maxAmount: 800, url: "https://www.peoplesgasdelivery.com/home/energy-efficiency/", renterEligible: false },
      { name: "Illinois Solar for All", type: "state-rebate", upgradeTypes: ["solar"], maxAmount: 10000, url: "https://illinoissfa.com/", renterEligible: true },
      { name: "WAP Illinois (Income-Eligible)", type: "grant", upgradeTypes: ["insulation","heatpump"], maxAmount: 8500, url: "https://www2.illinois.gov/dceo/EveryDayMatters/EnergyUtilitiesRecycling/energy/Pages/WAP.aspx", renterEligible: true }
    ]
  },
  IN: {
    name: "Indiana",
    abbr: "IN",
    region: "Midwest",
    stateAgencyName: "Indiana Office of Energy Development",
    stateAgencyUrl: "https://www.in.gov/oed/",
    programStrength: 6,
    notes: "Indiana has active HEEHRA enrollment. Duke Energy Indiana, NIPSCO, and AES Indiana each run rebate programs. The state's weatherization program is one of the more active in the Midwest.",
    rentersNote: "Indiana HEEHRA explicitly covers renters. WAP available for income-eligible renters.",
    programs: [
      { name: "Indiana HEEHRA (Home Energy Rebates)", type: "state-rebate", upgradeTypes: ["heatpump","appliances","insulation"], maxAmount: 14000, url: "https://www.in.gov/oed/energy-programs/", renterEligible: true },
      { name: "Duke Energy Indiana Rebates", type: "utility-rebate", upgradeTypes: ["heatpump","insulation","appliances"], maxAmount: 2000, url: "https://www.duke-energy.com/home/products/home-energy-improvement/indiana", renterEligible: false },
      { name: "NIPSCO Energy Efficiency Rebates", type: "utility-rebate", upgradeTypes: ["heatpump","insulation","appliances"], maxAmount: 1500, url: "https://www.nipsco.com/ways-to-save/rebates", renterEligible: false },
      { name: "WAP Indiana (Income-Eligible)", type: "grant", upgradeTypes: ["insulation","heatpump"], maxAmount: 7500, url: "https://www.in.gov/oed/energy-programs/weatherization/", renterEligible: true }
    ]
  },
  IA: {
    name: "Iowa",
    abbr: "IA",
    region: "Midwest",
    stateAgencyName: "Iowa Economic Development Authority",
    stateAgencyUrl: "https://www.iowaeda.com/energy/",
    programStrength: 6,
    notes: "Iowa has MidAmerican Energy and Alliant Energy running active rebate programs. The state's Iowa Energy Center provides resources and information.",
    rentersNote: "WAP available for income-eligible renters. Limited renter-specific utility rebates.",
    programs: [
      { name: "MidAmerican Energy Efficiency Rebates", type: "utility-rebate", upgradeTypes: ["heatpump","insulation","appliances"], maxAmount: 2000, url: "https://www.midamericanenergy.com/efficiency", renterEligible: false },
      { name: "Alliant Energy Rebates", type: "utility-rebate", upgradeTypes: ["heatpump","insulation","appliances"], maxAmount: 2000, url: "https://www.alliantenergy.com/EnergySavings/ForHome", renterEligible: false },
      { name: "WAP Iowa (Income-Eligible)", type: "grant", upgradeTypes: ["insulation","heatpump"], maxAmount: 7500, url: "https://humanrights.iowa.gov/weatherization-assistance-program", renterEligible: true }
    ]
  },
  KS: {
    name: "Kansas",
    abbr: "KS",
    region: "Midwest",
    stateAgencyName: "Kansas Energy Office",
    stateAgencyUrl: "https://www.kcc.state.ks.us/",
    programStrength: 4,
    notes: "Kansas has limited state programs. Evergy (formerly Kansas City Power & Light and Westar) runs the main utility rebate programs.",
    rentersNote: "WAP available for income-eligible renters through Kansas Department of Commerce.",
    programs: [
      { name: "Evergy Efficiency Rebates", type: "utility-rebate", upgradeTypes: ["heatpump","insulation","appliances"], maxAmount: 1500, url: "https://www.evergy.com/home/save-energy-and-money/rebates", renterEligible: false },
      { name: "WAP Kansas (Income-Eligible)", type: "grant", upgradeTypes: ["insulation","heatpump"], maxAmount: 7500, url: "https://www.kansascommerce.gov/program/weatherization/", renterEligible: true }
    ]
  },
  KY: {
    name: "Kentucky",
    abbr: "KY",
    region: "South Central",
    stateAgencyName: "Kentucky Department for Energy Development & Independence",
    stateAgencyUrl: "https://energy.ky.gov/",
    programStrength: 4,
    notes: "Kentucky has limited state programs. LG&E/KU (Louisville Gas and Electric / Kentucky Utilities) and Duke Energy Kentucky run utility rebate programs.",
    rentersNote: "WAP available for income-eligible renters through local Community Action Agencies.",
    programs: [
      { name: "LG&E KU Energy Efficiency Rebates", type: "utility-rebate", upgradeTypes: ["heatpump","insulation","appliances"], maxAmount: 1500, url: "https://lge-ku.com/energy-efficiency", renterEligible: false },
      { name: "TVA EnergyRight (South KY)", type: "utility-rebate", upgradeTypes: ["heatpump","insulation","appliances"], maxAmount: 2500, url: "https://energyright.com/residential/", renterEligible: false },
      { name: "WAP Kentucky (Income-Eligible)", type: "grant", upgradeTypes: ["insulation","heatpump"], maxAmount: 7500, url: "https://energy.ky.gov/Programs/Pages/Weatherization.aspx", renterEligible: true }
    ]
  },
  LA: {
    name: "Louisiana",
    abbr: "LA",
    region: "South Central",
    stateAgencyName: "Louisiana Department of Natural Resources",
    stateAgencyUrl: "https://www.dnr.louisiana.gov/",
    programStrength: 3,
    notes: "Louisiana has limited state and utility programs. Entergy Louisiana is the main utility offering rebates. The State Residential Solar Energy System Tax Credit was not renewed.",
    rentersNote: "WAP available for income-eligible renters. Very limited renter-specific programs.",
    programs: [
      { name: "Entergy Louisiana Efficiency Rebates", type: "utility-rebate", upgradeTypes: ["heatpump","insulation","appliances"], maxAmount: 800, url: "https://www.entergy-louisiana.com/save_energy/", renterEligible: false },
      { name: "CLECO EE Programs", type: "utility-rebate", upgradeTypes: ["heatpump","insulation"], maxAmount: 800, url: "https://www.cleco.com/home/energy-efficiency/", renterEligible: false },
      { name: "WAP Louisiana (Income-Eligible)", type: "grant", upgradeTypes: ["insulation","heatpump"], maxAmount: 7500, url: "https://www.dnr.louisiana.gov/index.cfm?md=pagebuilder&tmp=home&pid=89", renterEligible: true }
    ]
  },
  ME: {
    name: "Maine",
    abbr: "ME",
    region: "Northeast",
    stateAgencyName: "Efficiency Maine",
    stateAgencyUrl: "https://www.efficiencymaine.com/",
    programStrength: 9,
    notes: "Maine's Efficiency Maine Trust offers comprehensive rebates and financing. Maine has very high heating oil dependency, making heat pump adoption especially impactful. The state has aggressive heat pump adoption goals.",
    rentersNote: "Efficiency Maine has renter-specific programs, especially for air-source heat pumps. Low-income renters may qualify for free heat pump installation. Community solar available.",
    programs: [
      { name: "Efficiency Maine Heat Pump Rebates", type: "state-rebate", upgradeTypes: ["heatpump"], maxAmount: 10000, url: "https://www.efficiencymaine.com/heat-pumps/", renterEligible: true },
      { name: "Efficiency Maine Insulation & Weatherization", type: "state-rebate", upgradeTypes: ["insulation"], maxAmount: 3500, url: "https://www.efficiencymaine.com/at-home/home-energy-savings-program/", renterEligible: false },
      { name: "Maine Low-Income Assistance (LIHEAP+)", type: "state-grant", upgradeTypes: ["heatpump","insulation"], maxAmount: 10000, url: "https://www.efficiencymaine.com/at-home/income-qualified-programs/", renterEligible: true }
    ]
  },
  MD: {
    name: "Maryland",
    abbr: "MD",
    region: "Mid-Atlantic",
    stateAgencyName: "Maryland Energy Administration (MEA)",
    stateAgencyUrl: "https://energy.maryland.gov/",
    programStrength: 9,
    notes: "Maryland has the EmPower Maryland program running through all major utilities (BGE, Pepco, Delmarva, Potomac Edison, SMECO). Strong incentives for heat pumps and insulation. Maryland Clean Energy Grant available.",
    rentersNote: "EmPower Maryland has an income-qualified tier covering renters. Multifamily buildings are separately eligible. Community solar available statewide.",
    programs: [
      { name: "EmPower Maryland (All Utilities)", type: "utility-rebate", upgradeTypes: ["heatpump","insulation","appliances"], maxAmount: 7500, url: "https://empowermaryland.com/", renterEligible: false },
      { name: "EmPower Maryland Income Qualified", type: "state-grant", upgradeTypes: ["heatpump","insulation","appliances"], maxAmount: 12000, url: "https://empowermaryland.com/income-qualified/", renterEligible: true },
      { name: "Maryland Clean Energy Grant", type: "state-rebate", upgradeTypes: ["solar","heatpump"], maxAmount: 3000, url: "https://energy.maryland.gov/residential/pages/cleanenergyincentives.aspx", renterEligible: false },
      { name: "Maryland HEEHRA Program", type: "state-rebate", upgradeTypes: ["heatpump","appliances","insulation"], maxAmount: 14000, url: "https://energy.maryland.gov/", renterEligible: true }
    ]
  },
  MA: {
    name: "Massachusetts",
    abbr: "MA",
    region: "Northeast",
    stateAgencyName: "Mass Save (MassDOER)",
    stateAgencyUrl: "https://www.masssave.com/",
    programStrength: 10,
    notes: "Massachusetts has the most comprehensive statewide energy efficiency program in the US. Mass Save offers up to $10,000 for heat pump installation, 0% HEAT Loan financing up to $25,000, and free energy assessments. Starting 2025, designated equity communities can offer free weatherization and electrification to ALL renters regardless of income.",
    rentersNote: "Mass Save has strong renter provisions. Free energy assessments available to renters. Renter rebates for plug-load appliances and smart thermostats. Income-qualified renters in equity communities can receive FREE weatherization and heat pumps. Community solar widely available.",
    programs: [
      { name: "Mass Save Heat Pump Rebates (up to $10,000)", type: "state-rebate", upgradeTypes: ["heatpump"], maxAmount: 10000, url: "https://www.masssave.com/residential/rebates-offers-services/heating-and-cooling/heat-pumps/", renterEligible: false },
      { name: "Mass Save Insulation Rebates", type: "state-rebate", upgradeTypes: ["insulation"], maxAmount: 2000, url: "https://www.masssave.com/residential/rebates-offers-services/insulation-and-weatherization/", renterEligible: false },
      { name: "Mass Save 0% HEAT Loan (up to $25,000)", type: "state-loan", upgradeTypes: ["heatpump","insulation","appliances"], maxAmount: 25000, url: "https://www.masssave.com/residential/rebates-offers-services/heat-loan/", renterEligible: false },
      { name: "Mass Save Income-Qualified / Renters", type: "state-grant", upgradeTypes: ["heatpump","insulation","appliances"], maxAmount: 15000, url: "https://www.masssave.com/residential/rebates-offers-services/income-based-offers/", renterEligible: true },
      { name: "Solar Massachusetts Renewable Target (SMART)", type: "state-rebate", upgradeTypes: ["solar"], maxAmount: 5000, url: "https://www.mass.gov/solar-massachusetts-renewable-target-smart-program", renterEligible: false }
    ]
  },
  MI: {
    name: "Michigan",
    abbr: "MI",
    region: "Midwest",
    stateAgencyName: "Michigan Department of Environment, Great Lakes, and Energy (EGLE)",
    stateAgencyUrl: "https://www.michigan.gov/egle/about/organization/materials-management/energy",
    programStrength: 8,
    notes: "Michigan Saves provides low-interest financing for energy upgrades, available statewide through participating contractors. Consumers Energy and DTE run utility rebate programs. Michigan was one of the early states with active HEEHRA enrollment.",
    rentersNote: "Michigan HEEHRA is available to renters. Michigan Saves financing can be used by landlords improving rental properties. WAP widely available.",
    programs: [
      { name: "Michigan HEEHRA Program", type: "state-rebate", upgradeTypes: ["heatpump","appliances","insulation"], maxAmount: 14000, url: "https://www.michigan.gov/egle/", renterEligible: true },
      { name: "Michigan Saves (Low-Interest Loans)", type: "state-loan", upgradeTypes: ["heatpump","insulation","appliances","solar"], maxAmount: 30000, url: "https://michigansaves.org/", renterEligible: false },
      { name: "Consumers Energy Rebates", type: "utility-rebate", upgradeTypes: ["heatpump","insulation","appliances"], maxAmount: 2500, url: "https://www.consumersenergy.com/home/energy-efficiency/rebates", renterEligible: false },
      { name: "DTE Energy Efficiency Rebates", type: "utility-rebate", upgradeTypes: ["heatpump","insulation","appliances"], maxAmount: 2500, url: "https://newlook.dteenergy.com/wps/wcm/connect/dte-web/home/save-energy/residential/rebates", renterEligible: false }
    ]
  },
  MN: {
    name: "Minnesota",
    abbr: "MN",
    region: "Midwest",
    stateAgencyName: "Minnesota Department of Commerce",
    stateAgencyUrl: "https://mn.gov/commerce/energy/",
    programStrength: 8,
    notes: "Minnesota has strong programs through the Center for Energy and Environment (CEE), Xcel Energy, and CenterPoint Energy. The state has active cold-climate heat pump promotion given harsh winters. HEEHRA enrollment is active.",
    rentersNote: "CEE and some utilities offer renter-accessible programs. HEEHRA covers renters. Multifamily programs available through Xcel and CenterPoint.",
    programs: [
      { name: "MN HEEHRA Home Energy Rebates", type: "state-rebate", upgradeTypes: ["heatpump","appliances","insulation"], maxAmount: 14000, url: "https://mn.gov/commerce/energy/", renterEligible: true },
      { name: "Xcel Energy Rebates (MN)", type: "utility-rebate", upgradeTypes: ["heatpump","insulation","appliances","solar"], maxAmount: 3000, url: "https://www.xcelenergy.com/programs_and_rebates/residential_programs_and_rebates/minnesota_rebates", renterEligible: false },
      { name: "CenterPoint Energy Rebates", type: "utility-rebate", upgradeTypes: ["insulation","appliances"], maxAmount: 1500, url: "https://www.centerpointenergy.com/en-us/residential/products-services/energy-saving-rebates/", renterEligible: false },
      { name: "CEE Home Energy Loan", type: "state-loan", upgradeTypes: ["heatpump","insulation","appliances"], maxAmount: 30000, url: "https://www.mncee.org/financing/home-energy-loan", renterEligible: false }
    ]
  },
  MS: {
    name: "Mississippi",
    abbr: "MS",
    region: "Southeast",
    stateAgencyName: "Mississippi Development Authority (MDA)",
    stateAgencyUrl: "https://www.mississippi.org/energy/",
    programStrength: 2,
    notes: "Mississippi has very limited state and utility programs. Entergy Mississippi offers minimal efficiency rebates. The WAP program is the most accessible path for income-eligible households.",
    rentersNote: "WAP available for income-eligible renters. Very limited other options.",
    programs: [
      { name: "Entergy Mississippi Efficiency Programs", type: "utility-rebate", upgradeTypes: ["heatpump","insulation","appliances"], maxAmount: 500, url: "https://www.entergy-mississippi.com/save_energy/", renterEligible: false },
      { name: "WAP Mississippi (Income-Eligible)", type: "grant", upgradeTypes: ["insulation","heatpump"], maxAmount: 7500, url: "https://www.mississippi.org/energy/", renterEligible: true }
    ]
  },
  MO: {
    name: "Missouri",
    abbr: "MO",
    region: "Midwest",
    stateAgencyName: "Missouri Department of Natural Resources",
    stateAgencyUrl: "https://dnr.mo.gov/energy/",
    programStrength: 5,
    notes: "Missouri has utility-based programs through Ameren Missouri and Evergy. The Weatherization Assistance Program is active. Limited state-level incentives.",
    rentersNote: "WAP available for income-eligible renters. Ameren offers limited renter rebates.",
    programs: [
      { name: "Ameren Missouri EE Rebates", type: "utility-rebate", upgradeTypes: ["heatpump","insulation","appliances"], maxAmount: 2000, url: "https://www.ameren.com/missouri/home/energy-efficiency-programs", renterEligible: false },
      { name: "Evergy Energy Efficiency (MO)", type: "utility-rebate", upgradeTypes: ["heatpump","insulation","appliances"], maxAmount: 1500, url: "https://www.evergy.com/home/save-energy-and-money/rebates", renterEligible: false },
      { name: "WAP Missouri (Income-Eligible)", type: "grant", upgradeTypes: ["insulation","heatpump"], maxAmount: 7500, url: "https://dnr.mo.gov/energy/weatherization.htm", renterEligible: true }
    ]
  },
  MT: {
    name: "Montana",
    abbr: "MT",
    region: "Mountain West",
    stateAgencyName: "Montana Department of Environmental Quality",
    stateAgencyUrl: "https://deq.mt.gov/energy",
    programStrength: 4,
    notes: "Montana has NorthWestern Energy as the main utility with some rebate programs. The state's clean energy finance program provides loans. WAP is well-funded given the cold climate.",
    rentersNote: "WAP available for income-eligible renters. NorthWestern Energy has limited renter rebates.",
    programs: [
      { name: "NorthWestern Energy Rebates", type: "utility-rebate", upgradeTypes: ["heatpump","insulation","appliances"], maxAmount: 2000, url: "https://www.northwesternenergy.com/save-energy/home-energy/rebates", renterEligible: false },
      { name: "WAP Montana (Income-Eligible)", type: "grant", upgradeTypes: ["insulation","heatpump"], maxAmount: 8000, url: "https://deq.mt.gov/energy/Weatherization", renterEligible: true }
    ]
  },
  NE: {
    name: "Nebraska",
    abbr: "NE",
    region: "Midwest",
    stateAgencyName: "Nebraska Energy Office",
    stateAgencyUrl: "https://neo.ne.gov/",
    programStrength: 5,
    notes: "Nebraska has the Nebraska Dollar and Energy Saving Loan program offering low-interest financing for energy efficiency. OPPD, LES, and NPPD run utility rebate programs.",
    rentersNote: "WAP available for income-eligible renters through Nebraska Energy Office.",
    programs: [
      { name: "Nebraska Dollar and Energy Saving Loan", type: "state-loan", upgradeTypes: ["heatpump","insulation","appliances","solar"], maxAmount: 20000, url: "https://neo.ne.gov/programs/dollar_energy.htm", renterEligible: false },
      { name: "OPPD Energy Efficiency Rebates", type: "utility-rebate", upgradeTypes: ["heatpump","insulation","appliances"], maxAmount: 1500, url: "https://www.oppd.com/products-services/rebates/", renterEligible: false },
      { name: "WAP Nebraska (Income-Eligible)", type: "grant", upgradeTypes: ["insulation","heatpump"], maxAmount: 7500, url: "https://neo.ne.gov/programs/wap.html", renterEligible: true }
    ]
  },
  NV: {
    name: "Nevada",
    abbr: "NV",
    region: "Southwest",
    stateAgencyName: "Nevada Governor's Office of Energy",
    stateAgencyUrl: "https://energy.nv.gov/",
    programStrength: 6,
    notes: "Nevada has NV Energy running robust rebate programs. Excellent solar potential. The Nevada Clean Energy Fund provides financing options. Nevada does not have an income tax, limiting state tax credits.",
    rentersNote: "NV Energy has limited renter rebates. Community solar available. WAP available for income-eligible renters.",
    programs: [
      { name: "NV Energy Home Energy Rebates", type: "utility-rebate", upgradeTypes: ["heatpump","insulation","appliances","solar"], maxAmount: 3000, url: "https://www.nvenergy.com/cleanenergy/home-rebates", renterEligible: false },
      { name: "Southwest Gas Rebates", type: "utility-rebate", upgradeTypes: ["insulation","appliances"], maxAmount: 800, url: "https://www.swgas.com/en/conservation", renterEligible: false },
      { name: "WAP Nevada (Income-Eligible)", type: "grant", upgradeTypes: ["insulation","heatpump"], maxAmount: 7500, url: "https://energy.nv.gov/Programs/Weatherization/", renterEligible: true }
    ]
  },
  NH: {
    name: "New Hampshire",
    abbr: "NH",
    region: "Northeast",
    stateAgencyName: "New Hampshire Office of Strategic Initiatives",
    stateAgencyUrl: "https://www.osi.nh.gov/energy/energy-efficiency.htm",
    programStrength: 7,
    notes: "New Hampshire has NHSaves, a statewide energy efficiency program similar to Mass Save. Strong heat pump rebates given the state's high reliance on heating oil. 0% interest financing available.",
    rentersNote: "NHSaves has income-qualified programs available to renters. Energy assessments available to all renters.",
    programs: [
      { name: "NHSaves Heat Pump Rebates", type: "state-rebate", upgradeTypes: ["heatpump"], maxAmount: 8000, url: "https://www.nhsaves.com/", renterEligible: false },
      { name: "NHSaves Insulation & Weatherization", type: "state-rebate", upgradeTypes: ["insulation"], maxAmount: 2500, url: "https://www.nhsaves.com/", renterEligible: false },
      { name: "NHSaves Income-Qualified Program", type: "state-grant", upgradeTypes: ["heatpump","insulation","appliances"], maxAmount: 10000, url: "https://www.nhsaves.com/income-eligible/", renterEligible: true }
    ]
  },
  NJ: {
    name: "New Jersey",
    abbr: "NJ",
    region: "Northeast",
    stateAgencyName: "New Jersey Board of Public Utilities (NJBPU)",
    stateAgencyUrl: "https://njcleanenergy.com/",
    programStrength: 9,
    notes: "New Jersey's NJ Clean Energy Program offers comprehensive rebates and incentives. Strong solar incentives with TREC (Transition Renewable Energy Certificates). CleanHeat program for heat pumps. Comfort Partners for income-eligible households.",
    rentersNote: "Comfort Partners is explicitly open to renters. NJ Clean Energy has multifamily building programs. Community solar available statewide.",
    programs: [
      { name: "NJ Clean Energy — CleanHeat (Heat Pumps)", type: "state-rebate", upgradeTypes: ["heatpump"], maxAmount: 10000, url: "https://njcleanenergy.com/residential/programs/cleanheat", renterEligible: false },
      { name: "NJ Home Performance with Energy Star", type: "state-rebate", upgradeTypes: ["insulation","heatpump"], maxAmount: 4000, url: "https://njcleanenergy.com/residential/programs/home-performance-energy-star/home-performance-energy-star", renterEligible: false },
      { name: "Comfort Partners (Income-Eligible)", type: "state-grant", upgradeTypes: ["insulation","heatpump","appliances"], maxAmount: 15000, url: "https://njcleanenergy.com/residential/programs/comfort-partners/comfort-partners", renterEligible: true },
      { name: "NJ Solar Incentives (TREC)", type: "state-rebate", upgradeTypes: ["solar"], maxAmount: 5000, url: "https://njcleanenergy.com/renewable-energy/programs/residential-solar", renterEligible: false }
    ]
  },
  NM: {
    name: "New Mexico",
    abbr: "NM",
    region: "Southwest",
    stateAgencyName: "NM Energy, Minerals and Natural Resources Department",
    stateAgencyUrl: "https://www.emnrd.nm.gov/eed/",
    programStrength: 6,
    notes: "New Mexico has a solar tax credit (10%, up to $6,000) and growing utility efficiency programs. PNM and El Paso Electric run rebate programs. Strong solar potential.",
    rentersNote: "WAP available for income-eligible renters. PNM has limited renter rebates.",
    programs: [
      { name: "NM Solar Market Development Tax Credit (10%)", type: "state-tax-credit", upgradeTypes: ["solar"], maxAmount: 6000, url: "https://www.emnrd.nm.gov/eed/solar-tax-credit/", renterEligible: false },
      { name: "PNM Energy Efficiency Rebates", type: "utility-rebate", upgradeTypes: ["heatpump","insulation","appliances"], maxAmount: 2000, url: "https://www.pnm.com/energy-efficiency-programs", renterEligible: false },
      { name: "WAP New Mexico (Income-Eligible)", type: "grant", upgradeTypes: ["insulation","heatpump"], maxAmount: 8000, url: "https://www.emnrd.nm.gov/eed/weatherization/", renterEligible: true }
    ]
  },
  NY: {
    name: "New York",
    abbr: "NY",
    region: "Northeast",
    stateAgencyName: "NYSERDA (NY State Energy Research and Development Authority)",
    stateAgencyUrl: "https://www.nyserda.ny.gov/",
    programStrength: 10,
    notes: "New York has one of the most comprehensive state energy programs in the nation through NYSERDA. EmPower+ provides free services for low-income households. Clean Heating & Cooling rebates are available statewide. NY-Sun provides excellent solar incentives. Community solar is widely available.",
    rentersNote: "NYSERDA's EmPower+ program is explicitly for renters and homeowners. Low-income renters can receive FREE energy efficiency improvements up to $10,000. Moderate-income renters up to $5,000. Community solar (NY-Sun Community DG) is an excellent option for renters.",
    programs: [
      { name: "NYSERDA Clean Heating & Cooling Rebates", type: "state-rebate", upgradeTypes: ["heatpump"], maxAmount: 7000, url: "https://www.nyserda.ny.gov/All-Programs/Clean-Heating-and-Cooling", renterEligible: false },
      { name: "EmPower+ (Low/Mod Income — Renters)", type: "state-grant", upgradeTypes: ["insulation","heatpump","appliances"], maxAmount: 10000, url: "https://www.nyserda.ny.gov/All-Programs/EmPower-New-York-Program", renterEligible: true },
      { name: "NY-Sun Solar Incentive Program", type: "state-rebate", upgradeTypes: ["solar"], maxAmount: 5000, url: "https://www.nyserda.ny.gov/All-Programs/NY-Sun-Initiative", renterEligible: false },
      { name: "Con Edison Efficiency Rebates", type: "utility-rebate", upgradeTypes: ["heatpump","insulation","appliances"], maxAmount: 3000, url: "https://www.coned.com/en/save-money/rebates-incentives-tax-credits/rebates-incentives-tax-credits-for-residential-customers", renterEligible: false },
      { name: "National Grid (Upstate NY) Rebates", type: "utility-rebate", upgradeTypes: ["heatpump","insulation","appliances"], maxAmount: 3000, url: "https://www.nationalgridus.com/ny-home/energy-saving-programs/", renterEligible: false }
    ]
  },
  NC: {
    name: "North Carolina",
    abbr: "NC",
    region: "Southeast",
    stateAgencyName: "NC Department of Environmental Quality",
    stateAgencyUrl: "https://deq.nc.gov/about/divisions/energy-mineral-land-resources/energy-section",
    programStrength: 7,
    notes: "North Carolina has strong utility programs through Duke Energy Carolinas and Duke Energy Progress. The NC Clean Energy Technology Center helps administer HEEHRA. Excellent solar potential with net metering.",
    rentersNote: "NC HEEHRA covers renters. WAP available for income-eligible renters. Duke Energy has limited renter rebates.",
    programs: [
      { name: "NC Home Energy Rebates (HEEHRA)", type: "state-rebate", upgradeTypes: ["heatpump","appliances","insulation"], maxAmount: 14000, url: "https://deq.nc.gov/", renterEligible: true },
      { name: "Duke Energy Progress/Carolinas Rebates", type: "utility-rebate", upgradeTypes: ["heatpump","insulation","appliances"], maxAmount: 2500, url: "https://www.duke-energy.com/home/products/home-energy-improvement", renterEligible: false },
      { name: "WAP North Carolina (Income-Eligible)", type: "grant", upgradeTypes: ["insulation","heatpump"], maxAmount: 7500, url: "https://www.doa.nc.gov/community-assistance/weatherization-assistance-program", renterEligible: true }
    ]
  },
  ND: {
    name: "North Dakota",
    abbr: "ND",
    region: "Midwest",
    stateAgencyName: "North Dakota Office of Renewable Energy & Energy Efficiency",
    stateAgencyUrl: "https://www.communityservices.nd.gov/energy/",
    programStrength: 3,
    notes: "North Dakota has limited programs. Xcel Energy and Montana-Dakota Utilities run utility rebate programs. The state has excellent wind energy resources.",
    rentersNote: "WAP available for income-eligible renters. Very limited other options.",
    programs: [
      { name: "Xcel Energy Rebates (ND)", type: "utility-rebate", upgradeTypes: ["heatpump","insulation","appliances"], maxAmount: 2000, url: "https://www.xcelenergy.com/programs_and_rebates", renterEligible: false },
      { name: "MDU Resources Efficiency Rebates", type: "utility-rebate", upgradeTypes: ["heatpump","insulation","appliances"], maxAmount: 1000, url: "https://www.mdu.com/residential/energy-efficiency/rebates", renterEligible: false },
      { name: "WAP North Dakota (Income-Eligible)", type: "grant", upgradeTypes: ["insulation","heatpump"], maxAmount: 8000, url: "https://www.communityservices.nd.gov/energy/", renterEligible: true }
    ]
  },
  OH: {
    name: "Ohio",
    abbr: "OH",
    region: "Midwest",
    stateAgencyName: "Ohio Development Services Agency",
    stateAgencyUrl: "https://development.ohio.gov/energy",
    programStrength: 6,
    notes: "Ohio has utility programs through AEP Ohio, FirstEnergy (Ohio Edison, CEI, Toledo Edison), Dominion Energy Ohio, and Duke Energy Ohio. Limited state-level incentives.",
    rentersNote: "WAP available for income-eligible renters. AEP Ohio has limited renter rebates.",
    programs: [
      { name: "AEP Ohio Efficiency Program", type: "utility-rebate", upgradeTypes: ["heatpump","insulation","appliances"], maxAmount: 2000, url: "https://www.aepohio.com/save-money-and-energy/residential-programs/", renterEligible: false },
      { name: "FirstEnergy Efficiency Programs (OH)", type: "utility-rebate", upgradeTypes: ["heatpump","insulation","appliances"], maxAmount: 2000, url: "https://www.firstenergycorp.com/save_energy/ohio.html", renterEligible: false },
      { name: "Columbia Gas Ohio Rebates", type: "utility-rebate", upgradeTypes: ["insulation","appliances"], maxAmount: 800, url: "https://www.columbiagasohio.com/for-my-home/energy-efficiency", renterEligible: false },
      { name: "WAP Ohio (Income-Eligible)", type: "grant", upgradeTypes: ["insulation","heatpump"], maxAmount: 7500, url: "https://development.ohio.gov/energy/programs-and-initiatives/weatherization-assistance-program", renterEligible: true }
    ]
  },
  OK: {
    name: "Oklahoma",
    abbr: "OK",
    region: "South Central",
    stateAgencyName: "Oklahoma Department of Commerce Energy Division",
    stateAgencyUrl: "https://www.okcommerce.gov/energy/",
    programStrength: 3,
    notes: "Oklahoma has limited programs. OG&E and PSO run utility rebate programs. Cheap natural gas makes efficiency economics less compelling, but electricity rate volatility is increasing interest.",
    rentersNote: "WAP available for income-eligible renters. Very limited renter-specific programs.",
    programs: [
      { name: "OG&E SmartHours & Efficiency Programs", type: "utility-rebate", upgradeTypes: ["heatpump","insulation","appliances"], maxAmount: 1200, url: "https://oge.com/wps/portal/oge/save-energy-and-money/residential", renterEligible: false },
      { name: "PSO Utility Programs", type: "utility-rebate", upgradeTypes: ["heatpump","insulation"], maxAmount: 1000, url: "https://www.psoklahoma.com/save-money-and-energy/", renterEligible: false },
      { name: "WAP Oklahoma (Income-Eligible)", type: "grant", upgradeTypes: ["insulation","heatpump"], maxAmount: 7500, url: "https://www.okcommerce.gov/energy/weatherization/", renterEligible: true }
    ]
  },
  OR: {
    name: "Oregon",
    abbr: "OR",
    region: "Pacific Northwest",
    stateAgencyName: "Oregon Department of Energy (ODOE)",
    stateAgencyUrl: "https://www.oregon.gov/energy/at-home/pages/home.aspx",
    programStrength: 9,
    notes: "Oregon has the Energy Trust of Oregon, one of the country's best utility-funded efficiency programs. Strong incentives for heat pumps, insulation, and solar. The OR HEEHRA program is active. Oregon Solar + Storage Rebate program available.",
    rentersNote: "Energy Trust has renter-specific programs for multifamily buildings. HEEHRA covers renters. WAP available for income-eligible renters. Community solar available.",
    programs: [
      { name: "Energy Trust Heat Pump Rebates", type: "utility-rebate", upgradeTypes: ["heatpump"], maxAmount: 8000, url: "https://www.energytrust.org/residential/heating-and-cooling/heat-pumps/", renterEligible: false },
      { name: "Energy Trust Insulation & Weatherization", type: "utility-rebate", upgradeTypes: ["insulation"], maxAmount: 3000, url: "https://www.energytrust.org/residential/insulation/", renterEligible: false },
      { name: "Oregon Solar + Storage Rebate", type: "state-rebate", upgradeTypes: ["solar"], maxAmount: 5000, url: "https://www.oregon.gov/energy/renewable-energy/pages/solar-rebate.aspx", renterEligible: false },
      { name: "Oregon HEEHRA Program", type: "state-rebate", upgradeTypes: ["heatpump","appliances","insulation"], maxAmount: 14000, url: "https://www.oregon.gov/energy/at-home/", renterEligible: true },
      { name: "Oregon Multifamily (Renters)", type: "utility-rebate", upgradeTypes: ["insulation","heatpump","appliances"], maxAmount: 5000, url: "https://www.energytrust.org/multifamily/", renterEligible: true }
    ]
  },
  PA: {
    name: "Pennsylvania",
    abbr: "PA",
    region: "Mid-Atlantic",
    stateAgencyName: "Pennsylvania Public Utility Commission / PECO / PPL",
    stateAgencyUrl: "https://www.pa.gov/agencies/dep/programs/energy.html",
    programStrength: 7,
    notes: "Pennsylvania has strong Act 129 utility programs through PECO, PPL, FirstEnergy, Columbia Gas, and Peoples Natural Gas. The Warm Choice program covers income-eligible households. HEEHRA enrollment expected.",
    rentersNote: "PECO's Low Income Program covers renters. WAP Pennsylvania is one of the better-funded programs. Community solar available.",
    programs: [
      { name: "PECO Smart Ideas for Your Home", type: "utility-rebate", upgradeTypes: ["heatpump","insulation","appliances"], maxAmount: 3000, url: "https://www.peco.com/myaccount/myusage/smartideas/pages/default.aspx", renterEligible: false },
      { name: "PPL Electric EE Programs", type: "utility-rebate", upgradeTypes: ["heatpump","insulation","appliances"], maxAmount: 2500, url: "https://www.pplelectric.com/rebates", renterEligible: false },
      { name: "PA Warm Choice (Income-Eligible)", type: "state-grant", upgradeTypes: ["insulation","heatpump","appliances"], maxAmount: 10000, url: "https://www.pa.gov/agencies/dep/programs/energy/warm-choice.html", renterEligible: true },
      { name: "WAP Pennsylvania (Income-Eligible)", type: "grant", upgradeTypes: ["insulation","heatpump"], maxAmount: 8500, url: "https://www.dhs.pa.gov/LIHEAP/Pages/Weatherization.aspx", renterEligible: true }
    ]
  },
  RI: {
    name: "Rhode Island",
    abbr: "RI",
    region: "Northeast",
    stateAgencyName: "Rhode Island Office of Energy Resources",
    stateAgencyUrl: "https://energy.ri.gov/",
    programStrength: 8,
    notes: "Rhode Island has strong programs through the RI Energy (formerly National Grid) and a dedicated state energy office. National Grid RI runs Heat Pump Rebates and an InStar weatherization program.",
    rentersNote: "RI Energy Income-Qualified program covers renters. WAP available for income-eligible renters.",
    programs: [
      { name: "RI Energy Heat Pump Rebates", type: "utility-rebate", upgradeTypes: ["heatpump"], maxAmount: 6000, url: "https://www.rienergy.com/RI-Home/Energy-Saving-Programs/", renterEligible: false },
      { name: "RI Energy InStar Weatherization", type: "utility-rebate", upgradeTypes: ["insulation"], maxAmount: 2500, url: "https://www.rienergy.com/RI-Home/Energy-Saving-Programs/InStar", renterEligible: false },
      { name: "RI Energy Income-Qualified (Renters)", type: "state-grant", upgradeTypes: ["heatpump","insulation","appliances"], maxAmount: 8000, url: "https://www.rienergy.com/RI-Home/Energy-Saving-Programs/income-eligible", renterEligible: true }
    ]
  },
  SC: {
    name: "South Carolina",
    abbr: "SC",
    region: "Southeast",
    stateAgencyName: "SC Energy Office (Division of State Energy)",
    stateAgencyUrl: "https://energy.sc.gov/",
    programStrength: 5,
    notes: "South Carolina has Duke Energy Carolinas/Progress and Dominion Energy SC running utility programs. SCE&G (now Dominion SC) offers some rebates. WAP is the strongest resource for low-income households.",
    rentersNote: "WAP available for income-eligible renters. Dominion Energy has limited renter rebates.",
    programs: [
      { name: "Duke Energy SC Efficiency Rebates", type: "utility-rebate", upgradeTypes: ["heatpump","insulation","appliances"], maxAmount: 2000, url: "https://www.duke-energy.com/home/products/home-energy-improvement", renterEligible: false },
      { name: "Dominion Energy SC Rebates", type: "utility-rebate", upgradeTypes: ["heatpump","insulation","appliances"], maxAmount: 1500, url: "https://www.dominionenergy.com/south-carolina/save-energy/rebates", renterEligible: false },
      { name: "WAP South Carolina (Income-Eligible)", type: "grant", upgradeTypes: ["insulation","heatpump"], maxAmount: 7500, url: "https://energy.sc.gov/initiatives/weatherization-assistance-program", renterEligible: true }
    ]
  },
  SD: {
    name: "South Dakota",
    abbr: "SD",
    region: "Midwest",
    stateAgencyName: "South Dakota Office of Energy Management",
    stateAgencyUrl: "https://oem.sd.gov/",
    programStrength: 3,
    notes: "South Dakota has limited programs. Xcel Energy, Black Hills Energy, and various rural electric cooperatives offer limited rebates.",
    rentersNote: "WAP available for income-eligible renters.",
    programs: [
      { name: "Black Hills Energy Rebates (SD)", type: "utility-rebate", upgradeTypes: ["heatpump","insulation","appliances"], maxAmount: 1000, url: "https://www.blackhillsenergy.com/energy-efficiency-programs", renterEligible: false },
      { name: "WAP South Dakota (Income-Eligible)", type: "grant", upgradeTypes: ["insulation","heatpump"], maxAmount: 7500, url: "https://dss.sd.gov/energyassistance/weatherization.aspx", renterEligible: true }
    ]
  },
  TN: {
    name: "Tennessee",
    abbr: "TN",
    region: "Southeast",
    stateAgencyName: "Tennessee Department of Environment & Conservation (TDEC)",
    stateAgencyUrl: "https://www.tn.gov/environment/program-areas/energy.html",
    programStrength: 7,
    notes: "Tennessee Valley Authority's EnergyRight program covers most of Tennessee, offering comprehensive rebates for heat pumps, insulation, and appliances. This is one of the stronger utility programs in the Southeast. TVA also offers low-interest financing.",
    rentersNote: "TVA EnergyRight has limited renter programs. WAP available for income-eligible renters. TVA's low-income EnergyRight Solutions covers renters in some cases.",
    programs: [
      { name: "TVA EnergyRight Heat Pump Rebates", type: "utility-rebate", upgradeTypes: ["heatpump"], maxAmount: 3500, url: "https://energyright.com/residential/heating-cooling/", renterEligible: false },
      { name: "TVA EnergyRight Insulation", type: "utility-rebate", upgradeTypes: ["insulation"], maxAmount: 1500, url: "https://energyright.com/residential/insulation-weatherization/", renterEligible: false },
      { name: "TVA EnergyRight Low-Income Program", type: "utility-rebate", upgradeTypes: ["heatpump","insulation","appliances"], maxAmount: 5000, url: "https://energyright.com/income-qualified/", renterEligible: true },
      { name: "WAP Tennessee (Income-Eligible)", type: "grant", upgradeTypes: ["insulation","heatpump"], maxAmount: 7500, url: "https://www.tn.gov/environment/program-areas/energy/weatherization.html", renterEligible: true }
    ]
  },
  TX: {
    name: "Texas",
    abbr: "TX",
    region: "South Central",
    stateAgencyName: "State Energy Conservation Office (SECO)",
    stateAgencyUrl: "https://www.seco.cpa.state.tx.us/",
    programStrength: 5,
    notes: "Texas has no statewide energy efficiency program. Incentives vary by utility. CPS Energy (San Antonio) and Austin Energy have the strongest programs. The deregulated market makes rebates utility-dependent. Excellent solar potential. Note: Texas HEEHRA program status uncertain due to federal funding changes.",
    rentersNote: "Austin Energy offers renter-accessible efficiency programs including free energy audits and limited rebates. WAP available for income-eligible renters through SECO. CPS Energy has community solar.",
    programs: [
      { name: "Austin Energy Efficiency Rebates", type: "utility-rebate", upgradeTypes: ["heatpump","insulation","appliances","solar"], maxAmount: 3500, url: "https://austinenergy.com/green-power/plug-in-austin/customer-programs/residential-rebates", renterEligible: true },
      { name: "CPS Energy Rebates (San Antonio)", type: "utility-rebate", upgradeTypes: ["heatpump","insulation","appliances"], maxAmount: 3000, url: "https://www.cpsenergy.com/en/my-home/save-energy-and-money/programs.html", renterEligible: false },
      { name: "Oncor Energy Efficiency Programs", type: "utility-rebate", upgradeTypes: ["heatpump","insulation","appliances"], maxAmount: 1800, url: "https://www.oncor.com/residential/saveenergy/", renterEligible: false },
      { name: "WAP Texas (Income-Eligible)", type: "grant", upgradeTypes: ["insulation","heatpump"], maxAmount: 7500, url: "https://www.seco.cpa.state.tx.us/se-wap.shtml", renterEligible: true }
    ]
  },
  UT: {
    name: "Utah",
    abbr: "UT",
    region: "Mountain West",
    stateAgencyName: "Utah Governor's Office of Energy Development",
    stateAgencyUrl: "https://energy.utah.gov/",
    programStrength: 6,
    notes: "Utah has Rocky Mountain Power (PacifiCorp) running the main utility program with Wattsmart rebates. Dominion Energy Utah covers gas appliances. Limited state-level incentives.",
    rentersNote: "WAP available for income-eligible renters through HEAT program.",
    programs: [
      { name: "Rocky Mountain Power Wattsmart Rebates", type: "utility-rebate", upgradeTypes: ["heatpump","insulation","appliances","solar"], maxAmount: 3000, url: "https://www.rockymountainpower.net/savings-energy-choices/home-energy-efficiency/wattsmart-rebates.html", renterEligible: false },
      { name: "Dominion Energy Utah Rebates", type: "utility-rebate", upgradeTypes: ["insulation","appliances"], maxAmount: 800, url: "https://www.dominionenergy.com/utah/save-energy/rebates", renterEligible: false },
      { name: "HEAT Utah (Income-Eligible Weatherization)", type: "grant", upgradeTypes: ["insulation","heatpump"], maxAmount: 7500, url: "https://communityservices.utah.gov/weatherization/", renterEligible: true }
    ]
  },
  VT: {
    name: "Vermont",
    abbr: "VT",
    region: "Northeast",
    stateAgencyName: "Efficiency Vermont",
    stateAgencyUrl: "https://www.efficiencyvermont.com/",
    programStrength: 10,
    notes: "Vermont has Efficiency Vermont, the nation's first statewide energy efficiency utility. Comprehensive heat pump rebates, weatherization incentives, and low-income programs. Vermont has aggressive state climate goals (100% renewable by 2030).",
    rentersNote: "Efficiency Vermont has explicit renter programs with rebates for heat pumps, smart thermostats, and appliances. Income-eligible renters can receive free weatherization. Green Mountain Power offers community solar.",
    programs: [
      { name: "Efficiency Vermont Heat Pump Rebates", type: "state-rebate", upgradeTypes: ["heatpump"], maxAmount: 7500, url: "https://www.efficiencyvermont.com/services/heating-cooling/heat-pumps", renterEligible: true },
      { name: "Efficiency Vermont Insulation Rebates", type: "state-rebate", upgradeTypes: ["insulation"], maxAmount: 3000, url: "https://www.efficiencyvermont.com/services/weatherization/insulation", renterEligible: false },
      { name: "VT Income-Qualified (Renters & Owners)", type: "state-grant", upgradeTypes: ["heatpump","insulation","appliances"], maxAmount: 12000, url: "https://www.efficiencyvermont.com/services/income-qualified", renterEligible: true }
    ]
  },
  VA: {
    name: "Virginia",
    abbr: "VA",
    region: "Mid-Atlantic",
    stateAgencyName: "Virginia Department of Energy (VDOE)",
    stateAgencyUrl: "https://energy.virginia.gov/",
    programStrength: 7,
    notes: "Virginia's HEEHRA program (High Efficiency and Appliance Rebates) is live, providing up to $14,000 per household. Dominion Energy Virginia and Appalachian Power run utility rebate programs. Virginia also has a community solar program.",
    rentersNote: "Virginia HEEHRA explicitly covers renters. Dominion Energy has limited renter rebates. Community solar available.",
    programs: [
      { name: "Virginia HEEHRA Program", type: "state-rebate", upgradeTypes: ["heatpump","appliances","insulation"], maxAmount: 14000, url: "https://www.energy.virginia.gov/energy-efficiency/HomeEnergyRebates.shtml", renterEligible: true },
      { name: "Dominion Energy VA Efficiency Rebates", type: "utility-rebate", upgradeTypes: ["heatpump","insulation","appliances"], maxAmount: 2500, url: "https://www.dominionenergy.com/virginia/save-energy/rebates", renterEligible: false },
      { name: "Appalachian Power Efficiency Programs", type: "utility-rebate", upgradeTypes: ["heatpump","insulation","appliances"], maxAmount: 2000, url: "https://www.appalachianpower.com/home/save/", renterEligible: false },
      { name: "WAP Virginia (Income-Eligible)", type: "grant", upgradeTypes: ["insulation","heatpump"], maxAmount: 8000, url: "https://www.dhcd.virginia.gov/weatherization", renterEligible: true }
    ]
  },
  WA: {
    name: "Washington",
    abbr: "WA",
    region: "Pacific Northwest",
    stateAgencyName: "Washington State Department of Commerce",
    stateAgencyUrl: "https://www.commerce.wa.gov/growing-the-economy/energy/energy-efficiency/",
    programStrength: 9,
    notes: "Washington State has strong IRA-funded programs active through the Dept. of Commerce. Puget Sound Energy (PSE) and Pacific Power run robust utility rebate programs. Washington's electricity grid is very clean (hydropower), making electrification extra impactful.",
    rentersNote: "Washington's HEEHRA program is available to renters. PSE has renter rebates for heat pumps and appliances. Community solar widely available. The Bonneville Environmental Foundation also offers community solar specifically for low-income households.",
    programs: [
      { name: "WA State Home Energy Rebates (HEEHRA)", type: "state-rebate", upgradeTypes: ["heatpump","appliances","insulation"], maxAmount: 14000, url: "https://www.commerce.wa.gov/energy-incentives/ira-home-energy-rebates/", renterEligible: true },
      { name: "Puget Sound Energy Rebates", type: "utility-rebate", upgradeTypes: ["heatpump","insulation","appliances","solar"], maxAmount: 4000, url: "https://pse.com/en/efficiency/Incentives", renterEligible: true },
      { name: "Pacific Power Blue Sky Rebates", type: "utility-rebate", upgradeTypes: ["heatpump","insulation","appliances"], maxAmount: 2500, url: "https://www.pacificpower.net/savings-energy-choices/home/rebates.html", renterEligible: false },
      { name: "WAP Washington (Income-Eligible)", type: "grant", upgradeTypes: ["insulation","heatpump"], maxAmount: 9000, url: "https://www.commerce.wa.gov/growing-the-economy/energy/weatherization/", renterEligible: true }
    ]
  },
  WV: {
    name: "West Virginia",
    abbr: "WV",
    region: "Mid-Atlantic",
    stateAgencyName: "WV Office of Energy",
    stateAgencyUrl: "https://energywv.org/",
    programStrength: 3,
    notes: "West Virginia has limited programs. Appalachian Power and Mon Power run limited utility rebate programs. The WAP program is the strongest resource available.",
    rentersNote: "WAP available for income-eligible renters. Very limited other options.",
    programs: [
      { name: "Appalachian Power Efficiency Programs (WV)", type: "utility-rebate", upgradeTypes: ["heatpump","insulation","appliances"], maxAmount: 1500, url: "https://www.appalachianpower.com/home/save/", renterEligible: false },
      { name: "WAP West Virginia (Income-Eligible)", type: "grant", upgradeTypes: ["insulation","heatpump"], maxAmount: 7500, url: "https://energywv.org/", renterEligible: true }
    ]
  },
  WI: {
    name: "Wisconsin",
    abbr: "WI",
    region: "Midwest",
    stateAgencyName: "Focus on Energy (PSC Wisconsin)",
    stateAgencyUrl: "https://focusonenergy.com/",
    programStrength: 9,
    notes: "Wisconsin's Focus on Energy is one of the strongest statewide programs in the Midwest. It offers heat pump rebates, insulation rebates, and special income-qualified programs. Available to customers of participating electric and natural gas utilities.",
    rentersNote: "Focus on Energy has income-qualified programs accessible to renters. WAP available for income-eligible renters. Community solar available through some utilities.",
    programs: [
      { name: "Focus on Energy Heat Pump Rebates", type: "state-rebate", upgradeTypes: ["heatpump"], maxAmount: 8000, url: "https://focusonenergy.com/residential/heating-cooling/heat-pumps", renterEligible: false },
      { name: "Focus on Energy Insulation Rebates", type: "state-rebate", upgradeTypes: ["insulation"], maxAmount: 1500, url: "https://focusonenergy.com/residential/weatherization", renterEligible: false },
      { name: "Wisconsin HEEHRA Program", type: "state-rebate", upgradeTypes: ["heatpump","appliances","insulation"], maxAmount: 14000, url: "https://focusonenergy.com/", renterEligible: true },
      { name: "Focus on Energy Income-Qualified (Renters)", type: "state-grant", upgradeTypes: ["heatpump","insulation","appliances"], maxAmount: 10000, url: "https://focusonenergy.com/residential/income-qualified", renterEligible: true }
    ]
  },
  WY: {
    name: "Wyoming",
    abbr: "WY",
    region: "Mountain West",
    stateAgencyName: "Wyoming Energy Authority",
    stateAgencyUrl: "https://wyomingenergyauthority.org/",
    programStrength: 3,
    notes: "Wyoming has limited state programs. Rocky Mountain Power (PacifiCorp) offers Wattsmart rebates in Wyoming. Black Hills Energy also offers some rebates.",
    rentersNote: "WAP available for income-eligible renters through Wyoming Department of Family Services.",
    programs: [
      { name: "Rocky Mountain Power Wattsmart (WY)", type: "utility-rebate", upgradeTypes: ["heatpump","insulation","appliances"], maxAmount: 2500, url: "https://www.rockymountainpower.net/savings-energy-choices/home-energy-efficiency/wattsmart-rebates.html", renterEligible: false },
      { name: "WAP Wyoming (Income-Eligible)", type: "grant", upgradeTypes: ["insulation","heatpump"], maxAmount: 7500, url: "https://dfs.wyo.gov/community-services/weatherization/", renterEligible: true }
    ]
  }
};

// ============================================================
// HELPER DATA
// ============================================================
const PROGRAM_TYPE_LABELS = {
  "utility-rebate": "Utility Rebate",
  "state-rebate": "State Rebate",
  "state-grant": "Grant (No Repayment)",
  "state-tax-credit": "State Tax Credit",
  "state-loan": "Low-Interest Loan",
  "grant": "Federal/State Grant"
};

const UPGRADE_TYPE_LABELS = {
  insulation: "Insulation & Air Sealing",
  heatpump: "Heat Pumps & HVAC",
  solar: "Solar & Battery",
  appliances: "Appliances & Water Heating"
};

const REGIONS = ["Northeast","Mid-Atlantic","Southeast","South Central","Midwest","Mountain West","Southwest","Pacific Northwest","Pacific"];

// Payback period descriptions
function getPaybackDescription(low, high) {
  const avg = (low + high) / 2;
  if (avg <= 4) return "Very Fast";
  if (avg <= 7) return "Fast";
  if (avg <= 10) return "Moderate";
  return "Long-Term Investment";
}

// Get all states as sorted array
function getAllStates() {
  return Object.values(STATES).sort((a, b) => a.name.localeCompare(b.name));
}

// Get programs for a state filtered by upgrade type and renter eligibility
function getProgramsForState(stateAbbr, upgradeType, renterOnly) {
  const state = STATES[stateAbbr];
  if (!state) return [];
  return state.programs.filter(p => {
    const matchUpgrade = !upgradeType || p.upgradeTypes.includes(upgradeType);
    const matchRenter = !renterOnly || p.renterEligible;
    return matchUpgrade && matchRenter;
  });
}

// Calculate a composite score based on priority (0 = all affordability, 1 = all decarbonization)
function getCompositeScore(upgrade, priority) {
  return (upgrade.affordabilityScore * (1 - priority)) + (upgrade.decarbScore * priority);
}
