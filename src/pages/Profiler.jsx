import { useState } from "react";

// ─── SEGMENTS ────────────────────────────────────────────────────────────────
const SEGMENTS = [
  { code:"TSP", name:"Trust the Science Pragmatists",   party:"GOP", pop:0.02 },
  { code:"CEC", name:"Consumer Empowerment Champions",  party:"GOP", pop:0.07 },
  { code:"TC",  name:"Traditional Conservatives",       party:"GOP", pop:0.06 },
  { code:"WE",  name:"Wellness Evangelists",             party:"GOP", pop:0.09 },
  { code:"PP",  name:"Price Populists",                  party:"GOP", pop:0.03 },
  { code:"HF",  name:"Health Futurists",                 party:"GOP", pop:0.02 },
  { code:"PFF", name:"Paleo Freedom Fighters",           party:"GOP", pop:0.04 },
  { code:"HHN", name:"Holistic Health Naturalists",      party:"GOP", pop:0.03 },
  { code:"MFL", name:"Medical Freedom Libertarians",     party:"GOP", pop:0.05 },
  { code:"VS",  name:"Vaccine Skeptics",                 party:"GOP", pop:0.05 },
  { code:"UCP", name:"Universal Care Progressives",      party:"DEM", pop:0.11 },
  { code:"FJP", name:"Faith & Justice Progressives",     party:"DEM", pop:0.10 },
  { code:"HCP", name:"Health Care Protectionists",       party:"DEM", pop:0.08 },
  { code:"HAD", name:"Health Abundance Democrats",       party:"DEM", pop:0.08 },
  { code:"HCI", name:"Health Care Incrementalists",      party:"DEM", pop:0.06 },
  { code:"GHI", name:"Global Health Institutionalists",  party:"DEM", pop:0.10 },
];

// ─── COLORS ──────────────────────────────────────────────────────────────────
const C = {
  bg:"#0f1a2e", card:"#162036", cardBorder:"#1e3050", steel:"#5b93c7",
  amber:"#d4915e", text:"#e2e8f0", textMuted:"#8194a8", textDim:"#4a5f78",
  green:"#4ade80", red:"#f87171", white:"#ffffff", govtBlue:"#6ba3d6",
  corpAmber:"#d4915e", dotStrip:"#1a2940", partyGOP:"#cf4040", partyDEM:"#4080cf",
  cyan:"#22d3ee", violet:"#a78bfa", rose:"#fb7185", teal:"#2dd4bf",
};

// ─── TRUST DATA ──────────────────────────────────────────────────────────────
const TRUST_DATA = {
  GOVT:[4.26,4.07,4.04,3.57,4.07,4.16,3.32,3.77,3.65,3.07,4.52,5.12,3.78,4.85,5.02,5.66],
  CORP:[3.96,3.79,4.01,3.52,3.39,4.05,3.24,3.48,3.32,2.78,2.51,4.11,2.71,4.12,4.17,4.31],
  GAP:[0.30,0.28,0.03,0.05,0.68,0.11,0.08,0.29,0.33,0.29,2.01,1.01,1.07,0.73,0.85,1.35],
};
const GAP_AVG=0.5912;
const POP_T=SEGMENTS.reduce((s,g)=>s+g.pop,0);
const AVG_G=SEGMENTS.reduce((s,g,i)=>s+g.pop*TRUST_DATA.GOVT[i],0)/POP_T;
const AVG_C=SEGMENTS.reduce((s,g,i)=>s+g.pop*TRUST_DATA.CORP[i],0)/POP_T;

const ENTITIES = {
  PHARMA:{l:"Pharma",g:"corp",v:[3.71,3.57,3.94,3.11,3.07,3.67,2.75,3.28,2.88,2.30,2.06,4.02,2.30,4.16,4.09,4.54],a:3.34},
  INSURER:{l:"Insurers",g:"corp",v:[4.04,3.63,4.11,3.58,3.19,4.09,3.46,3.66,3.23,2.81,2.10,4.23,2.74,4.01,4.27,4.33],a:3.59},
  HOSPITAL:{l:"Hospitals",g:"corp",v:[5.20,4.74,5.02,4.58,4.31,4.64,4.00,4.39,4.42,3.76,4.30,5.22,3.96,5.14,5.11,5.76],a:4.66},
  PROVIDER:{l:"Providers",g:"corp",v:[5.07,4.99,5.10,4.70,4.46,4.38,4.18,4.25,4.41,3.58,4.43,5.27,4.00,5.19,5.33,5.94],a:4.71},
  FED:{l:"FDA / CDC",g:"govt",v:[4.21,3.94,3.92,3.24,3.91,4.02,2.92,3.60,3.24,2.63,4.29,4.92,3.64,4.75,4.94,5.35],a:3.97},
  NIH:{l:"NIH",g:"govt",v:[4.02,3.92,3.89,3.29,4.01,4.13,3.10,3.52,3.47,2.84,4.64,5.09,3.90,4.88,5.13,5.71],a:4.10},
  MEDICARE:{l:"Medicare",g:"govt",v:[4.80,4.61,4.63,4.27,4.36,4.42,3.96,4.16,4.23,3.66,4.58,5.36,3.86,5.10,5.13,6.01],a:4.57},
  ACADEMIA:{l:"Academia",g:"govt",v:[4.22,4.27,4.16,3.63,4.42,4.40,3.45,4.02,3.98,3.31,5.30,5.42,4.36,5.05,5.34,6.01],a:4.46},
  BIGAG:{l:"Big Ag",g:"o",v:[4.19,3.97,4.10,3.84,3.69,4.12,3.39,3.61,3.47,3.10,2.66,4.09,2.91,4.10,4.21,4.16],a:3.73},
  FARMER:{l:"Farmers",g:"o",v:[5.70,5.54,5.44,5.63,5.30,5.11,5.33,5.55,5.42,5.25,4.89,5.47,4.76,5.40,5.24,5.64],a:5.35},
  CONSUMERS:{l:"Consumers",g:"o",v:[4.42,4.15,4.17,4.12,4.05,4.32,4.03,4.16,4.16,3.82,3.84,4.64,3.68,4.42,4.48,4.56],a:4.19},
  PBM:{l:"PBMs",g:"o",v:[3.50,3.28,3.58,3.14,3.12,3.78,2.95,3.39,2.98,2.58,2.33,3.94,2.56,3.70,3.87,3.93],a:3.29},
  EPA:{l:"EPA",g:"o",v:[3.96,3.80,3.69,3.28,3.97,4.05,3.03,3.61,3.47,2.81,4.64,5.12,3.79,4.76,5.05,5.58],a:4.04},
  BIGTECH:{l:"Big Tech",g:"o",v:[3.43,3.51,3.66,3.04,3.16,3.95,3.00,2.93,3.04,2.36,2.01,3.63,2.28,3.92,3.83,3.69],a:3.22},
  BIOTECH:{l:"Biotech",g:"o",v:[3.92,3.85,3.99,3.61,3.44,4.24,3.41,3.47,3.54,3.08,3.17,4.27,2.98,4.16,4.20,4.44],a:3.74},
  BIGFOOD:{l:"Big Food",g:"o",v:[4.46,4.20,4.29,3.95,3.78,4.25,3.46,3.92,3.73,3.07,3.04,4.42,3.03,4.38,4.45,4.69],a:3.95},
};

// ─── BELIEFS DATA (top-3-box) ────────────────────────────────────────────────
const BELIEFS = [
{v:"CHOICE",ty:"ATT",t:"Individuals should have more autonomy in making personal health decisions without government interference.",t3b:[0.8550,0.9170,0.9040,0.9080,0.8910,0.7460,0.9330,0.8130,0.9130,0.8970,0.8250,0.8810,0.7910,0.8190,0.7810,0.8010],a:0.8543},
  {v:"PROFIT",ty:"ATT",t:"Big pharma put profits over patients.",t3b:[0.8820,0.9190,0.7420,0.9070,0.9680,0.8760,0.9480,0.8150,0.9710,0.9220,0.9720,0.9300,0.9270,0.8450,0.7870,0.8710],a:0.8967},
  {v:"INDIVID_RESP",ty:"ATT",t:"People's health is mostly determined by their own choices, not their environment or circumstances.",t3b:[0.6270,0.6020,0.6690,0.7160,0.4760,0.7100,0.7700,0.6710,0.6120,0.6690,0.1740,0.3490,0.2230,0.4930,0.4050,0.2580],a:0.4688},
  {v:"IMMUNITY",ty:"ATT",t:"Natural immunity should count for more than vaccine mandates when setting public",t3b:[0.5620,0.5490,0.5520,0.7340,0.5090,0.5860,0.8620,0.7210,0.6490,0.8140,0.1180,0.3450,0.2350,0.3150,0.2040,0.1540],a:0.4285},
  {v:"ELITES",ty:"ATT",t:"Medical experts and scientists often ignore what ordinary people know from experience and should not dictate public policy health rules in future pandemics.",t3b:[0.6550,0.5390,0.5510,0.7240,0.5920,0.6870,0.8430,0.6370,0.6140,0.7730,0.1740,0.3710,0.2930,0.3900,0.3220,0.2110],a:0.4586},
  {v:"EQUITY_FUNDING",ty:"ATT",t:"The federal government should invest extra funds in communities of color that have suffered historic health injustices, even if it means higher taxes.",t3b:[0.3250,0.1580,0.1200,0.1230,0.1970,0.3460,0.2430,0.2900,0.1900,0.1960,0.9040,0.7280,0.4990,0.4220,0.5000,0.8080],a:0.4476},
  {v:"REFUSAL",ty:"ATT",t:"Patients have the right to refuse any medical intervention, even when experts say their decision could endanger public health.",t3b:[0.5270,0.6480,0.5890,0.7460,0.6420,0.6420,0.8450,0.7060,0.6490,0.7840,0.1680,0.5470,0.4210,0.4800,0.3560,0.2730],a:0.5162},
  {v:"RWE",ty:"ATT",t:"The FDA should allow conditional approvals that rely on real world evidence collected after a drug reaches the market, rather than insisting on full randomized trials first",t3b:[0.6130,0.4870,0.5230,0.5590,0.4760,0.4950,0.6580,0.5510,0.5520,0.5620,0.3540,0.5530,0.3220,0.4850,0.4460,0.4040],a:0.4815},
  {v:"INFLUENCE",ty:"ATT",t:"Big corporations have too much influence over public health policies.",t3b:[0.8040,0.8440,0.7030,0.8600,0.9480,0.8460,0.9140,0.7530,0.8770,0.8720,0.9680,0.8920,0.8920,0.8080,0.7680,0.8830],a:0.8614},
  {v:"CLINICIAN_AUTONOMY",ty:"ATT",t:"Clinicians should never be forced by law to provide treatments that violate their religious or moral beliefs.",t3b:[0.8470,0.7630,0.7840,0.8790,0.6260,0.7400,0.8950,0.7650,0.7300,0.7670,0.1600,0.4830,0.4130,0.5170,0.4430,0.2190],a:0.558},
  {v:"DATA_PORT",ty:"ATT",t:"Health care companies should be required to let patients move their medical records and insurance information easily to any doctor, app, or service they want.",t3b:[0.9640,0.9690,0.9710,0.9600,0.9670,0.8130,0.9520,0.9580,0.9570,0.9420,0.9790,0.9780,0.9370,0.9280,0.9370,0.9820],a:0.9575},
  {v:"PRO_MARRIAGE",ty:"ATT",t:"Government should offer financial incentives for married couples to have and raise children in stable families.",t3b:[0.4720,0.3070,0.3780,0.4550,0.3280,0.4400,0.5750,0.4840,0.3360,0.5200,0.2140,0.4410,0.2740,0.3830,0.2430,0.2410],a:0.356},
  {v:"MED_LIBERTY",ty:"ATT",t:"Mandating any medical treatment violates personal liberty.",t3b:[0.6290,0.6900,0.7070,0.8330,0.7640,0.6060,0.9210,0.6960,0.8420,0.8390,0.2640,0.5520,0.5010,0.4360,0.3710,0.2950],a:0.5718},
  {v:"PHARMA_IP",ty:"ATT",t:"Pharma companies abuse the patent system to prevent competition and delay generic drugs.",t3b:[0.7420,0.7600,0.6510,0.7870,0.9170,0.7570,0.8070,0.6630,0.8890,0.8230,0.9080,0.7540,0.8370,0.6970,0.7160,0.7680],a:0.7839},
  {v:"GENDER",ty:"ATT",t:"Medical treatments that permanently alter a minor's sex characteristics should be restricted until the patient reaches adulthood.",t3b:[0.9300,0.9510,0.9290,0.9650,0.9050,0.9030,0.9530,0.8700,0.9650,0.9620,0.4140,0.7130,0.7660,0.7950,0.7570,0.4110],a:0.7695},
  {v:"FLUORIDE",ty:"ATT",t:"Fluoride should be removed from tap water.",t3b:[0.3440,0.2830,0.2610,0.5110,0.3100,0.4470,0.6670,0.5190,0.4550,0.6330,0.0840,0.2480,0.1970,0.2210,0.1770,0.0900],a:0.2933},
  {v:"BUILD_THAT",ty:"ATT",t:"Most breakthroughs in medicines are not made by pharmaceutical companies but are by scientists at NIH and universities.",t3b:[0.4200,0.3810,0.3350,0.3440,0.5370,0.4610,0.4560,0.4650,0.5180,0.5390,0.9000,0.7900,0.6830,0.6440,0.5730,0.8140],a:0.6025},
  {v:"WOKE",ty:"ATT",t:"Health care companies focus too much on woke capitalism issues like \"ESG\" (environmental, social and governance) and \"DEI\" (diversity, equity and inclusion).",t3b:[0.7660,0.7290,0.7690,0.8230,0.6940,0.5400,0.8050,0.6430,0.8020,0.8120,0.0650,0.2630,0.2420,0.3970,0.2950,0.1220],a:0.4695},
  {v:"RED_MEAT",ty:"ATT",t:"Red meat is healthier than plant-based protein for most people.",t3b:[0.5380,0.5020,0.5310,0.6820,0.4620,0.5030,0.7260,0.6210,0.6150,0.7290,0.1300,0.3030,0.2470,0.3180,0.3120,0.1750],a:0.408},
  {v:"BODY_SANCTITY",ty:"ATT",t:"I would feel deeply uncomfortable if medical research used human body parts in ways I consider disrespectful.",t3b:[0.7370,0.6370,0.6400,0.7870,0.6950,0.6840,0.8490,0.7270,0.7400,0.7460,0.3140,0.7110,0.5680,0.5830,0.4790,0.4720],a:0.6129},
  {v:"AI_REG",ty:"ATT",t:"Artificial intelligence systems that diagnose disease ought to be regulated with the same strict standards as traditional medical devices.",t3b:[0.8650,0.8370,0.8710,0.9300,0.9350,0.8210,0.9180,0.7300,0.9170,0.8950,0.9300,0.9330,0.8490,0.8650,0.8660,0.9370],a:0.8928},
  {v:"MRNA",ty:"ATT",t:"The science behind new therapies, like mRNA used in the Covid vaccines, has not been fully tested or proven safe.",t3b:[0.5760,0.5510,0.5400,0.7600,0.5620,0.5590,0.8890,0.6880,0.7470,0.8030,0.1060,0.3000,0.3060,0.3090,0.2040,0.1170],a:0.4317},
  {v:"NATURAL_ORDER",ty:"ATT",t:"Even if no one is harmed, practices that go against the natural order of the human body are morally wrong.",t3b:[0.6830,0.5510,0.6420,0.7670,0.5140,0.6490,0.8250,0.6920,0.6320,0.7210,0.1290,0.4050,0.3730,0.4270,0.2860,0.1830],a:0.4684},
  {v:"VAX_SAFETY",ty:"ATT",t:"Vaccines may do more harm than good, potentially causing other health problems.",t3b:[0.2930,0.1890,0.2620,0.4540,0.2440,0.4080,0.6630,0.4940,0.4690,0.6780,0.0740,0.2150,0.1320,0.2330,0.1380,0.0800],a:0.2676},
  {v:"OPIOIDS",ty:"ATT",t:"Big pharma is primarily responsible for the opioid epidemic.",t3b:[0.4670,0.5440,0.4200,0.5840,0.7320,0.5650,0.7190,0.5470,0.7830,0.7630,0.9190,0.7200,0.7590,0.5780,0.5510,0.7050],a:0.6712},
  {v:"EXPERIMENTAL_RX",ty:"ATT",t:"Terminally ill patients should have automatic access to experimental drugs once Phase I testing shows they are safe.",t3b:[0.9080,0.8990,0.9150,0.9190,0.9460,0.7890,0.8910,0.8600,0.8900,0.8650,0.9580,0.9150,0.8360,0.8850,0.7710,0.9470],a:0.8965},
  {v:"CLINICAL_TRIALS",ty:"ATT",t:"Clinical trial research gets hidden and misrepresented regularly.",t3b:[0.5670,0.5420,0.5250,0.6670,0.6560,0.7140,0.8100,0.6310,0.6790,0.7740,0.3930,0.4880,0.5160,0.3770,0.3460,0.2940],a:0.5176},
  {v:"NATUROPATHIC",ty:"ATT",t:"Herbal and naturopathic remedies can be just as effective as pharmaceuticals for many long-term illnesses",t3b:[0.4450,0.4110,0.3660,0.5490,0.4840,0.5260,0.7610,0.6760,0.6050,0.7530,0.2580,0.4320,0.4100,0.4460,0.2900,0.2220],a:0.4367},
  {v:"SDOH",ty:"ATT",t:"Addressing housing, food and other social drivers of health should receive higher priority than paying hospitals for new high-tech procedures",t3b:[0.4430,0.4190,0.3530,0.4490,0.5960,0.6200,0.7170,0.6110,0.6590,0.5940,0.8330,0.7920,0.7140,0.6040,0.4980,0.6900],a:0.6211},
  {v:"UNION_PLAN",ty:"POL",t:"Union health plans that workers fought for should be protected.",t3b:[0.7110,0.6140,0.5840,0.5920,0.7600,0.7120,0.6620,0.6590,0.6630,0.6330,0.9560,0.9510,0.8610,0.7810,0.7570,0.9600],a:0.7744},
  {v:"MED_NEGOT",ty:"POL",t:"Medicare should negotiate prescription",t3b:[0.7280,0.6780,0.6070,0.6590,0.7100,0.6750,0.7280,0.5920,0.7160,0.6380,0.8510,0.7790,0.6850,0.7760,0.6630,0.8140],a:0.7239},
  {v:"WORK_REQ",ty:"POL",t:"Medicaid should require able",t3b:[0.9050,0.8750,0.8600,0.9040,0.8140,0.6750,0.8840,0.7220,0.8490,0.7880,0.3580,0.5760,0.5640,0.6650,0.6210,0.4090],a:0.6693},
  {v:"MANDATE_POLICY",ty:"POL",t:"Public health rules for future pandemics should rely on natural immunity status rather than vaccine mandates.",t3b:[0.5030,0.4670,0.4690,0.6440,0.3930,0.4760,0.7850,0.5830,0.5650,0.6860,0.1210,0.2620,0.1870,0.2890,0.1920,0.1320],a:0.3676},
  {v:"NIH_FUND",ty:"POL",t:"Budgets for NIH and CDC should be increased, not cut.",t3b:[0.3750,0.2980,0.2750,0.1800,0.3850,0.4470,0.2370,0.3670,0.2860,0.1680,0.9370,0.8230,0.6600,0.7060,0.7710,0.9550],a:0.5668},
  {v:"MA",ty:"POL",t:"Medicare Advantage should be protected from funding cuts.",t3b:[0.7150,0.6860,0.6810,0.6360,0.7210,0.6430,0.7430,0.7570,0.7330,0.7080,0.9380,0.9130,0.8260,0.7970,0.8240,0.9360],a:0.7947},
  {v:"EARLY_ACCESS",ty:"POL",t:"Terminally ill patients should get automatic access to experimental drugs once Phase I safety is shown.",t3b:[0.8840,0.8600,0.8840,0.8880,0.9030,0.7940,0.8670,0.8860,0.8640,0.8280,0.9710,0.8950,0.7730,0.8570,0.7400,0.9230],a:0.8718},
  {v:"DATA_OWNERSHIP",ty:"POL",t:"Patients should own and be able to profit from their own personal health",t3b:[0.6570,0.6590,0.6530,0.6350,0.6550,0.5850,0.7360,0.6640,0.6400,0.6580,0.8300,0.7600,0.6660,0.6890,0.6500,0.7850],a:0.7014},
  {v:"LONGEVITY_POLICY",ty:"POL",t:"Public policy should support research aimed at extending the human lifespan beyond 120 years.",t3b:[0.2750,0.2010,0.2230,0.2110,0.1950,0.4450,0.3390,0.3950,0.2140,0.2030,0.2990,0.4610,0.2340,0.3780,0.2230,0.3810],a:0.2953},
  {v:"GMO_LABEL",ty:"POL",t:"Foods containing genetically modified ingredients should carry warning labels.",t3b:[0.8120,0.7760,0.7500,0.8890,0.7830,0.8060,0.9330,0.8260,0.9030,0.8730,0.8530,0.9090,0.8470,0.8170,0.7910,0.8370],a:0.8435},
  {v:"WHO_POLICY",ty:"POL",t:"The United States should leave the World Health Organization if it threatens national sovereignty over health policy.",t3b:[0.6490,0.6090,0.6650,0.7940,0.5200,0.4760,0.8380,0.6540,0.6280,0.7440,0.0760,0.2560,0.1640,0.2700,0.2110,0.1280],a:0.4121},
  {v:"HEALTH_DISC",ty:"POL",t:"Health insurance should cost less for people who take steps to stay healthy.",t3b:[0.8080,0.8720,0.8010,0.7970,0.7350,0.7050,0.8210,0.7900,0.8660,0.7800,0.8150,0.8180,0.7170,0.7860,0.7810,0.7590],a:0.7944},
  {v:"MEDICAID",ty:"POL",t:"Medicaid should be protected from budget cuts.",t3b:[0.6180,0.5200,0.5180,0.4960,0.7170,0.6540,0.5300,0.7220,0.6340,0.6580,0.9890,0.9780,0.8540,0.8730,0.8240,0.9770],a:0.7661},
  {v:"RURAL_SUBSIDY",ty:"POL",t:"The federal government should subsidize rural hospitals, even if that increases overall spending.",t3b:[0.5830,0.4290,0.4800,0.3600,0.5510,0.4250,0.3860,0.4470,0.4670,0.3430,0.9310,0.8260,0.6650,0.7070,0.7000,0.8970],a:0.63},
  {v:"GENDER_CARE",ty:"POL",t:"Insurance should be required to cover gender",t3b:[0.1850,0.1720,0.0930,0.0690,0.0940,0.3190,0.1750,0.2430,0.0870,0.0950,0.8440,0.5820,0.1920,0.3170,0.2660,0.7660],a:0.3479},
  {v:"NATAL_POLICY",ty:"POL",t:"Government should offer tax bonuses or cash allowances to married couples who have children.",t3b:[0.4870,0.3810,0.3590,0.4570,0.3910,0.4540,0.5530,0.5080,0.3890,0.4990,0.3690,0.5430,0.3120,0.4010,0.2840,0.3480],a:0.4095},
  {v:"IMMIG",ty:"POL",t:"Immigration policy should protect American health care jobs and workers.",t3b:[0.7260,0.7150,0.8060,0.7800,0.7650,0.5470,0.8060,0.6590,0.8230,0.7880,0.7960,0.8260,0.6540,0.7900,0.7090,0.8290],a:0.7684},
  {v:"MENTAL1",ty:"POL",t:"The government should expand funding for community",t3b:[0.4580,0.3080,0.3060,0.3100,0.4140,0.4360,0.3310,0.3760,0.3970,0.2900,0.9490,0.8900,0.6650,0.6730,0.6150,0.9300],a:0.5933},
  {v:"MENTAL2",ty:"POL",t:"Local governments should be allowed to mandate treatment for homeless individuals with severe mental illness or addiction.",t3b:[0.6110,0.5110,0.4960,0.5070,0.5890,0.5260,0.6400,0.5590,0.5550,0.4890,0.7670,0.7710,0.5670,0.7010,0.5940,0.7740],a:0.6284},
  {v:"M4A",ty:"POL",t:"Health insurance should be provided through a single national health insurance system run by the government.",t3b:[0.2390,0.2230,0.1730,0.1440,0.2860,0.4700,0.2680,0.4060,0.2680,0.2440,0.8150,0.5920,0.4020,0.5070,0.3580,0.6670],a:0.4242},
];

// ─── EXPERIENTIAL DATA ───────────────────────────────────────────────────────
const EXP_DATA = [
  {l:"Any UM Experience",v:[0.211,0.129,0.147,0.117,0.182,0.240,0.204,0.201,0.184,0.184,0.204,0.242,0.239,0.196,0.221,0.153]},
  {l:"Claim Denied",v:[0.075,0.074,0.118,0.095,0.109,0.140,0.104,0.119,0.148,0.156,0.152,0.190,0.154,0.130,0.149,0.120]},
  {l:"Prior Auth Delay",v:[0.152,0.100,0.066,0.090,0.158,0.184,0.147,0.180,0.088,0.113,0.123,0.162,0.192,0.131,0.156,0.097]},
  {l:"Surprise Bill",v:[0.248,0.261,0.249,0.230,0.287,0.283,0.275,0.326,0.302,0.329,0.316,0.310,0.276,0.226,0.268,0.202]},
  {l:"Hospital Closure",v:[0.077,0.051,0.041,0.042,0.016,0.118,0.027,0.115,0.060,0.097,0.070,0.050,0.026,0.065,0.079,0.040]},
  {l:"Telehealth Used",v:[0.278,0.292,0.346,0.233,0.332,0.313,0.308,0.272,0.261,0.272,0.426,0.360,0.289,0.328,0.295,0.348]},
  {l:"Recent Diagnosis",v:[0.117,0.128,0.141,0.127,0.123,0.152,0.127,0.172,0.128,0.144,0.164,0.155,0.132,0.136,0.235,0.144]},
];

// ─── INSURANCE COVERAGE DATA ────────────────────────────────────────────────
const INSURANCE_TYPE = [
  {l:"Employer",       v:[0.398,0.522,0.512,0.434,0.511,0.404,0.473,0.438,0.415,0.479,0.550,0.426,0.465,0.467,0.416,0.403]},
  {l:"Individual/Exchange",v:[0.165,0.109,0.125,0.137,0.114,0.220,0.153,0.150,0.167,0.145,0.110,0.141,0.151,0.142,0.168,0.148]},
  {l:"Medicaid",       v:[0.096,0.051,0.032,0.068,0.083,0.149,0.122,0.188,0.088,0.137,0.133,0.179,0.180,0.166,0.075,0.113]},
  {l:"Medicare (traditional)",v:[0.156,0.089,0.075,0.106,0.082,0.083,0.068,0.042,0.081,0.072,0.054,0.050,0.045,0.078,0.137,0.105]},
  {l:"Medicare Advantage",  v:[0.100,0.118,0.194,0.155,0.129,0.123,0.120,0.118,0.151,0.081,0.078,0.138,0.063,0.107,0.146,0.161]},
  {l:"Other",          v:[0.085,0.112,0.061,0.100,0.080,0.021,0.064,0.064,0.098,0.086,0.075,0.067,0.097,0.040,0.057,0.069]},
];
const GOP_PODS = [
  {l:"Joe Rogan",v:[0.165,0.194,0.173,0.198,0.146,0.220,0.152,0.145,0.156,0.148,0.039,0.079,0.084,0.095,0.083,0.024]},
  {l:"Dan Bongino",v:[0.169,0.048,0.077,0.107,0.029,0.077,0.073,0.053,0.064,0.103,0,0,0,0,0,0]},
  {l:"Charlie Kirk",v:[0.188,0.088,0.075,0.177,0.044,0.135,0.110,0.074,0.102,0.163,0,0,0,0,0,0]},
  {l:"Megyn Kelly",v:[0.186,0.080,0.069,0.109,0.032,0.088,0.107,0.081,0.043,0.098,0,0,0,0,0,0]},
  {l:"Daily Wire",v:[0.090,0.094,0.069,0.088,0.035,0.080,0.078,0.085,0.063,0.065,0,0,0,0,0,0]},
  {l:"Mark Levin",v:[0.102,0.048,0.113,0.122,0.021,0.045,0.074,0.060,0.063,0.055,0,0,0,0,0,0]},
  {l:"Matt Walsh",v:[0.093,0.072,0.050,0.073,0.005,0.027,0.040,0.078,0.072,0.059,0,0,0,0,0,0]},
  {l:"Jordan Peterson",v:[0.047,0.025,0.061,0.047,0.027,0.097,0.059,0.031,0.054,0.033,0,0,0,0,0,0]},
  {l:"Del Bigtree",v:[0.009,0.013,0.006,0.005,0.009,0.011,0.087,0.044,0.009,0.086,0,0,0,0,0,0]},
];
const DEM_PODS = [
  {l:"Rachel Maddow",v:[0,0,0,0,0,0,0,0,0,0,0.127,0.070,0.048,0.060,0.028,0.114]},
  {l:"NPR Up First",v:[0,0,0,0,0,0,0,0,0,0,0.097,0.048,0.042,0.063,0.055,0.067]},
  {l:"Joe Rogan",v:[0,0,0,0,0,0,0,0,0,0,0.039,0.079,0.084,0.095,0.083,0.024]},
  {l:"David Pakman",v:[0,0,0,0,0,0,0,0,0,0,0.070,0.029,0.018,0.041,0.023,0.043]},
  {l:"Pod Save America",v:[0,0,0,0,0,0,0,0,0,0,0.067,0.065,0.010,0.057,0.069,0.100]},
  {l:"The Daily (NYT)",v:[0,0,0,0,0,0,0,0,0,0,0.063,0.045,0.040,0.073,0.064,0.053]},
  {l:"Majority Report",v:[0,0,0,0,0,0,0,0,0,0,0.042,0.045,0.005,0.008,0.024,0.029]},
  {l:"Ezra Klein",v:[0,0,0,0,0,0,0,0,0,0,0.036,0.019,0.003,0.029,0.018,0.032]},
];
const NEWS = [
  {l:"Fox News",v:[0.530,0.605,0.602,0.564,0.448,0.495,0.538,0.293,0.511,0.454,0.026,0.148,0.126,0.202,0.136,0.075]},
  {l:"CNN",v:[0.172,0.172,0.167,0.113,0.194,0.286,0.171,0.223,0.142,0.130,0.379,0.506,0.359,0.488,0.453,0.537]},
  {l:"MSNBC",v:[0.071,0.080,0.071,0.074,0.170,0.223,0.089,0.099,0.110,0.090,0.326,0.320,0.216,0.258,0.222,0.432]},
  {l:"NYT",v:[0.110,0.114,0.072,0.058,0.090,0.187,0.131,0.146,0.110,0.155,0.305,0.235,0.200,0.217,0.245,0.322]},
  {l:"WSJ",v:[0.203,0.137,0.143,0.126,0.156,0.125,0.116,0.137,0.132,0.111,0.131,0.125,0.127,0.133,0.208,0.163]},
  {l:"Newsmax",v:[0.149,0.171,0.139,0.237,0.084,0.215,0.208,0.100,0.204,0.224,0.000,0.015,0.013,0.031,0.019,0.043]},
  {l:"Politico",v:[0.083,0.045,0.031,0.047,0.050,0.121,0.037,0.059,0.047,0.046,0.176,0.105,0.075,0.092,0.123,0.160]},
  {l:"Breitbart",v:[0.076,0.029,0.037,0.069,0.032,0.096,0.053,0.021,0.069,0.122,0.001,0.006,0.003,0.000,0.010,0.005]},
  {l:"The Atlantic",v:[0.025,0.012,0.023,0.031,0.015,0.135,0.027,0.092,0.028,0.036,0.148,0.096,0.045,0.058,0.088,0.153]},
];

// ─── WELLNESS ORIENTATION DATA ───────────────────────────────────────────────
const WELL_ORIENT = [
  {l:"US much less healthy than others",v:[0.121,0.096,0.081,0.229,0.166,0.098,0.261,0.134,0.204,0.349,0.481,0.312,0.321,0.148,0.190,0.234]},
  {l:"Nutrition access barrier",v:[0.250,0.204,0.177,0.178,0.400,0.286,0.146,0.394,0.287,0.188,0.269,0.407,0.298,0.264,0.291,0.361]},
  {l:"Culture doesn't encourage health",v:[0.452,0.378,0.651,0.430,0.269,0.314,0.238,0.250,0.292,0.207,0.402,0.237,0.312,0.481,0.573,0.474]},
  {l:"Big Pharma causing chronic disease",v:[0.183,0.127,0.093,0.274,0.094,0.173,0.238,0.122,0.263,0.305,0.191,0.125,0.168,0.123,0.057,0.102]},
  {l:"Big Food selling unhealthy products",v:[0.250,0.356,0.167,0.236,0.279,0.237,0.296,0.302,0.251,0.297,0.399,0.249,0.359,0.283,0.364,0.263]},
  {l:"Food additives harming health",v:[0.544,0.563,0.495,0.557,0.576,0.429,0.570,0.529,0.521,0.574,0.369,0.557,0.499,0.408,0.428,0.335]},
  {l:"GMOs harming long-term health",v:[0.173,0.151,0.070,0.072,0.202,0.144,0.264,0.168,0.153,0.187,0.055,0.115,0.086,0.083,0.047,0.040]},
];
const WELL_LIFE = [
  {l:"Buy organic food regularly",v:[0.322,0.225,0.276,0.339,0.253,0.305,0.427,0.482,0.343,0.510,0.480,0.395,0.416,0.343,0.439,0.493]},
  {l:"Take dietary supplements",v:[0.751,0.771,0.767,0.787,0.714,0.703,0.718,0.528,0.763,0.735,0.731,0.727,0.700,0.619,0.691,0.793]},
  {l:"Follow a named diet plan",v:[0.158,0.107,0.099,0.125,0.110,0.174,0.225,0.234,0.080,0.177,0.128,0.148,0.136,0.090,0.142,0.149]},
  {l:"Go to a gym regularly",v:[0.293,0.297,0.320,0.269,0.240,0.422,0.259,0.268,0.291,0.321,0.253,0.249,0.302,0.255,0.377,0.277]},
  {l:"Wear a fitness tracker",v:[0.408,0.389,0.420,0.393,0.417,0.362,0.339,0.405,0.314,0.340,0.396,0.423,0.435,0.385,0.397,0.400]},
  {l:"Meditate or pray for health",v:[0.492,0.334,0.463,0.639,0.321,0.340,0.594,0.457,0.431,0.454,0.328,0.588,0.422,0.337,0.399,0.292]},
  {l:"Read ingredient labels",v:[0.587,0.588,0.607,0.697,0.577,0.584,0.717,0.660,0.662,0.750,0.720,0.660,0.651,0.557,0.672,0.717]},
  {l:"Use alternative medicine",v:[0.046,0.071,0.061,0.096,0.025,0.179,0.130,0.179,0.047,0.148,0.049,0.068,0.098,0.055,0.149,0.078]},
  {l:"Follow nutrition social media",v:[0.139,0.116,0.117,0.150,0.159,0.346,0.236,0.230,0.147,0.233,0.125,0.205,0.127,0.155,0.229,0.131]},
  {l:"Spend money on alternative therapies",v:[0.126,0.105,0.158,0.211,0.157,0.252,0.205,0.235,0.208,0.218,0.174,0.209,0.191,0.097,0.153,0.134]},
];

// ─── HBIS INDEX (avg count of health behavior activities) ───────────────────
const HBIS_SUM = [3.32,3.00,3.29,3.71,2.97,3.67,3.85,3.68,3.29,3.88,3.38,3.67,3.48,2.89,3.65,3.46];

// ─── HELPERS ─────────────────────────────────────────────────────────────────
function popAvg(arr) {
  return SEGMENTS.reduce((s,g,i) => s+g.pop*arr[i], 0) / POP_T;
}

// ─── BLENDED DISTINCTIVENESS SCORING ─────────────────────────────────────────
// Precompute party-level stats for each belief item
const GOP_IDX = SEGMENTS.map((s,i)=>[s,i]).filter(([s])=>s.party==="GOP").map(([,i])=>i);
const DEM_IDX = SEGMENTS.map((s,i)=>[s,i]).filter(([s])=>s.party==="DEM").map(([,i])=>i);
const GOP_POP = GOP_IDX.reduce((s,i)=>s+SEGMENTS[i].pop,0);
const DEM_POP = DEM_IDX.reduce((s,i)=>s+SEGMENTS[i].pop,0);

function weightedMean(arr, idxs, pops) {
  const tot = idxs.reduce((s,i) => s + pops[i], 0);
  return idxs.reduce((s,i) => s + pops[i] * arr[i], 0) / tot;
}
function weightedSD(arr, idxs, pops, mean) {
  const tot = idxs.reduce((s,i) => s + pops[i], 0);
  const variance = idxs.reduce((s,i) => s + pops[i] * (arr[i] - mean) ** 2, 0) / tot;
  return Math.sqrt(variance) || 0.001; // floor to avoid div/0
}
const SD_FLOOR = 0.05; // prevent tiny-SD items from inflating z-scores

const BELIEF_STATS = BELIEFS.map(b => {
  const popW = SEGMENTS.map(s => s.pop);
  // All-population stats
  const allMean = b.a;
  const allSD = weightedSD(b.t3b, SEGMENTS.map((_,i)=>i), popW, allMean);
  // Party stats
  const gopMean = weightedMean(b.t3b, GOP_IDX, popW);
  const gopSD = Math.max(weightedSD(b.t3b, GOP_IDX, popW, gopMean), SD_FLOOR);
  const demMean = weightedMean(b.t3b, DEM_IDX, popW);
  const demSD = Math.max(weightedSD(b.t3b, DEM_IDX, popW, demMean), SD_FLOOR);
  return { allMean, allSD, gopMean, gopSD, demMean, demSD };
});

// ─── CURATED DISCRIMINATING ITEMS PER SEGMENT ───────────────────────────────
const SEGMENT_BELIEFS = {
  TSP: ["RURAL_SUBSIDY","OPIOIDS","WORK_REQ","CLINICIAN_AUTONOMY"],
  CEC: ["EQUITY_FUNDING","MEDICAID","VAX_SAFETY","HEALTH_DISC"],
  TC:  ["WOKE","GENDER","PROFIT","OPIOIDS"],
  WE:  ["WHO_POLICY","MANDATE_POLICY","CLINICIAN_AUTONOMY","IMMIG"],
  PP:  ["PROFIT","PHARMA_IP","INFLUENCE","OPIOIDS"],
  HF:  ["AI_REG","DATA_PORT","GENDER_CARE","LONGEVITY_POLICY"],
  PFF: ["RED_MEAT","MANDATE_POLICY","FLUORIDE","ELITES"],
  HHN: ["IMMUNITY","NATUROPATHIC","REFUSAL","MRNA"],
  MFL: ["MED_LIBERTY","GENDER_CARE","EQUITY_FUNDING","NIH_FUND"],
  VS:  ["VAX_SAFETY","MANDATE_POLICY","ELITES","MRNA"],
  UCP: ["GENDER_CARE","MEDICAID","MENTAL1","INFLUENCE"],
  FJP: ["EQUITY_FUNDING","NATAL_POLICY","VAX_SAFETY","SDOH"],
  HCP: ["PROFIT","UNION_PLAN","BUILD_THAT","OPIOIDS"],
  HAD: ["LONGEVITY_POLICY","INDIVID_RESP","PROFIT","AI_REG"],
  HCI: ["NIH_FUND","MRNA","EXPERIMENTAL_RX","M4A"],
  GHI: ["WOKE","WHO_POLICY","ELITES","GENDER_CARE"],
};

const BELIEFS_BY_VAR = {};
BELIEFS.forEach(b => { BELIEFS_BY_VAR[b.v] = b; });

function getTopBeliefs(segIdx) {
  const seg = SEGMENTS[segIdx];
  const party = seg.party;
  const varCodes = SEGMENT_BELIEFS[seg.code] || [];
  return varCodes.map(vc => {
    const b = BELIEFS_BY_VAR[vc];
    if (!b) return null;
    const bi = BELIEFS.indexOf(b);
    const st = BELIEF_STATS[bi];
    const val = b.t3b[segIdx];
    const deltaAll = val - st.allMean;
    const partyMean = party === "GOP" ? st.gopMean : st.demMean;
    const deltaParty = val - partyMean;
    return { ...b, delta: deltaAll, deltaParty };
  }).filter(Boolean);
}

function getDistinctive(segIdx) {
  return Object.entries(ENTITIES)
    .map(([k,e]) => ({ k, l:e.l, val:e.v[segIdx], avg:e.a, delta:+(e.v[segIdx]-e.a).toFixed(2) }))
    .sort((a,b) => Math.abs(b.delta)-Math.abs(a.delta))
    .slice(0,3);
}

// ─── SEGMENT SELECTOR ────────────────────────────────────────────────────────
function SegSel({ sel, onChange }) {
  const gop = SEGMENTS.map((s,i)=>[s,i]).filter(([s])=>s.party==="GOP").map(([,i])=>i);
  const dem = SEGMENTS.map((s,i)=>[s,i]).filter(([s])=>s.party==="DEM").map(([,i])=>i);
  const btn = i => {
    const s=SEGMENTS[i], act=i===sel, pc=s.party==="GOP"?C.partyGOP:C.partyDEM;
    return <button key={s.code} onClick={()=>onChange(i)} style={{
      padding:"5px 10px",borderRadius:6,border:"none",cursor:"pointer",fontSize:11,
      fontWeight:act?700:500,fontFamily:"'DM Sans',sans-serif",
      background:act?`${pc}22`:"transparent",color:act?pc:C.textMuted,
      outline:act?`1.5px solid ${pc}55`:"1px solid transparent",transition:"all .15s",
    }}>{s.code}</button>;
  };
  return <div>
    <div style={{display:"flex",flexWrap:"wrap",gap:4,marginBottom:4}}>
      <span style={{fontSize:9,color:C.partyGOP,fontWeight:700,letterSpacing:1,textTransform:"uppercase",lineHeight:"28px",marginRight:4}}>GOP</span>
      {gop.map(btn)}
    </div>
    <div style={{display:"flex",flexWrap:"wrap",gap:4}}>
      <span style={{fontSize:9,color:C.partyDEM,fontWeight:700,letterSpacing:1,textTransform:"uppercase",lineHeight:"28px",marginRight:4}}>DEM</span>
      {dem.map(btn)}
    </div>
  </div>;
}

// ─── HORIZONTAL BAR ──────────────────────────────────────────────────────────
function HBar({ label, value, avg, color, maxVal=1 }) {
  const pct = v => Math.max(0, Math.min(100, (v/maxVal)*100));
  const delta = value - avg;
  return <div style={{marginBottom:10}}>
    <div style={{display:"flex",justifyContent:"space-between",marginBottom:3,alignItems:"baseline"}}>
      <span style={{fontSize:11,fontWeight:600,color:C.text}}>{label}</span>
      <span style={{fontSize:11}}>
        <span style={{color:C.white,fontWeight:700}}>{(value*100).toFixed(0)}%</span>
        {" "}
        <span style={{fontSize:9,color:delta>=0?C.green:C.red}}>
          {delta>=0?"+":""}{(delta*100).toFixed(0)} vs avg
        </span>
      </span>
    </div>
    <div style={{position:"relative",height:18,background:C.dotStrip,borderRadius:3}}>
      <div style={{position:"absolute",top:0,left:0,height:14,width:`${pct(value)}%`,
        background:`${color}88`,borderRadius:3}} />
      <div style={{position:"absolute",top:0,left:`${pct(avg)}%`,width:2,height:14,
        background:C.steel,opacity:0.5,transform:"translateX(-1px)"}} />
      <div style={{position:"absolute",top:14,left:`${pct(avg)}%`,transform:"translateX(-50%)",
        fontSize:7,color:C.textDim,whiteSpace:"nowrap"}}>avg {(avg*100).toFixed(0)}%</div>
    </div>
  </div>;
}

// ─── NICE VARIABLE NAMES ─────────────────────────────────────────────────────
const NICE_NAMES = {
  CHOICE:"Health Autonomy", PROFIT:"Pharma Profits Over Patients", INDIVID_RESP:"Individual Responsibility",
  IMMUNITY:"Natural Immunity", ELITES:"Anti-Expert Sentiment", EQUITY_FUNDING:"Health Equity Funding",
  REFUSAL:"Right to Refuse Treatment", INFLUENCE:"Corporate Influence", CLINICIAN_AUTONOMY:"Clinician Conscience",
  DATA_PORT:"Data Portability", MED_LIBERTY:"Medical Liberty", GENDER:"Minor Gender Restrictions",
  WOKE:"Anti-Woke / ESG", MRNA:"mRNA Safety Doubts", FLUORIDE:"Fluoride Removal",
  VAX_SAFETY:"Vaccine Safety Doubts", OPIOIDS:"Pharma Opioid Blame", RWE:"Real-World Evidence",
  BODY_SANCTITY:"Body Sanctity", AI_REG:"AI Regulation", NATURAL_ORDER:"Natural Order",
  BUILD_THAT:"NIH Built Breakthroughs", PRO_MARRIAGE:"Pro-Marriage Incentives", PHARMA_IP:"Patent Abuse",
  RED_MEAT:"Red Meat Healthier", CLINICAL_TRIALS:"Clinical Trial Distrust", NATUROPATHIC:"Naturopathic Remedies",
  SDOH:"Social Determinants", EXPERIMENTAL_RX:"Right to Try",
  M4A:"Medicare for All", WORK_REQ:"Work Requirements", NIH_FUND:"NIH / CDC Funding",
  ESI_REQ:"Employer Insurance Mandate", PUBLIC_OPTION:"Public Option", WHO_POLICY:"Leave the WHO",
  MEDICAID:"Protect Medicaid", GENDER_CARE:"Gender-Affirming Coverage", GMO_LABEL:"GMO Labeling",
  MENTAL1:"Community Mental Health Funding", MANDATE_POLICY:"Pandemic Immunity Policy",
  UNION_PLAN:"Protect Union Plans", MED_NEGOT:"Medicare Drug Negotiation",
  ANTI_ESI:"End Employer Insurance", MA:"Protect Medicare Advantage", EARLY_ACCESS:"Terminally Ill Access",
  DATA_OWNERSHIP:"Health Data Ownership", LONGEVITY_POLICY:"Longevity Research", HEALTH_DISC:"Healthy Behavior Discount",
  RURAL_SUBSIDY:"Rural Hospital Subsidies", NATAL_POLICY:"Pro-Natalist Policy", IMMIG:"Immigration Health Jobs",
  MENTAL2:"Mandated Mental Health Treatment",
};

// ─── DONUT CHART ─────────────────────────────────────────────────────────────
function Donut({ value, avg, color, size=96 }) {
  const r = 34, cx=48, cy=48, sw=8;
  const circ = 2 * Math.PI * r;
  const filled = circ * Math.max(0, Math.min(1, value));
  const gap = circ - filled;
  // Avg tick position on the arc (from 12 o'clock)
  const avgFrac = Math.max(0, Math.min(1, avg));
  const avgAng = (-90 + avgFrac * 360) * (Math.PI / 180);
  const tx = cx + r * Math.cos(avgAng);
  const ty = cy + r * Math.sin(avgAng);
  return (
    <svg width={size} height={size} viewBox="0 0 96 96" style={{display:"block",flexShrink:0}}>
      {/* Track */}
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={C.dotStrip} strokeWidth={sw} />
      {/* Filled arc */}
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={color} strokeWidth={sw}
        strokeDasharray={`${filled} ${gap}`} strokeLinecap="round"
        transform={`rotate(-90 ${cx} ${cy})`}
        style={{transition:"stroke-dasharray 0.4s ease"}} />
      {/* Avg marker */}
      <circle cx={tx} cy={ty} r={4} fill={C.bg} stroke={C.steel} strokeWidth={1.5} />
      {/* Center percentage */}
      <text x={cx} y={cy+1} textAnchor="middle" dominantBaseline="central"
        fill={C.white} fontSize="19" fontWeight="800"
        style={{fontFamily:"'DM Sans',sans-serif"}}>{(value * 100).toFixed(0)}%</text>
    </svg>
  );
}

// ─── INSURANCE REFORM PREFERENCE DATA ────────────────────────────────────────
const INS_REFORM = [
  {l:"Single Payer",   v:[0.151,0.195,0.133,0.126,0.255,0.424,0.209,0.360,0.205,0.195,0.592,0.443,0.346,0.402,0.299,0.520], score:1, color:"#a78bfa"},
  {l:"Public Option",  v:[0.254,0.161,0.104,0.112,0.180,0.137,0.182,0.151,0.229,0.153,0.355,0.357,0.305,0.301,0.230,0.341], score:2, color:"#22d3ee"},
  {l:"ESI Mandatory",  v:[0.338,0.385,0.441,0.488,0.376,0.149,0.399,0.233,0.373,0.353,0.049,0.135,0.195,0.138,0.349,0.108], score:3, color:"#d4915e"},
  {l:"Status Quo",     v:[0.257,0.258,0.322,0.275,0.189,0.289,0.210,0.256,0.194,0.299,0.004,0.065,0.155,0.160,0.122,0.031], score:4, color:"#8194a8"},
];

// ─── TAB: BELIEFS ────────────────────────────────────────────────────────────
function BeliefsPanel({ segIdx }) {
  const top4 = getTopBeliefs(segIdx);
  const colors = [C.cyan, C.violet, C.rose, C.amber];
  const party = SEGMENTS[segIdx].party;
  const partyColor = party === "GOP" ? C.partyGOP : C.partyDEM;

  // Insurance reform spectrum
  const expandPct = INS_REFORM[0].v[segIdx] + INS_REFORM[1].v[segIdx];
  const preservePct = INS_REFORM[2].v[segIdx] + INS_REFORM[3].v[segIdx];
  const leanLabel = expandPct > preservePct + 0.10 ? "Leans Expand"
    : preservePct > expandPct + 0.10 ? "Leans Preserve"
    : "Mixed / Split";
  const leanColor = expandPct > preservePct + 0.10 ? "#a78bfa"
    : preservePct > expandPct + 0.10 ? "#d4915e"
    : C.steel;

  return (
    <div>
      {/* ═══ WHAT THEY WANT — Own Panel ═══ */}
      <div style={{padding:"24px 28px",background:C.card,borderRadius:10,border:`1px solid ${C.cardBorder}`,marginBottom:12}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"baseline",marginBottom:4}}>
          <div style={{fontSize:16,fontWeight:800,color:C.white,letterSpacing:0.5}}>
            WHAT THEY WANT
          </div>
          <div style={{fontSize:12,fontWeight:700,color:leanColor}}>{leanLabel}</div>
        </div>
        <div style={{fontSize:11,color:C.textMuted,fontWeight:500,marginBottom:16}}>
          Preferred direction for U.S. health insurance reform
        </div>

        {/* Legend — prominent, above bars */}
        <div style={{display:"flex",gap:16,marginBottom:14}}>
          {INS_REFORM.map((cat, ci) => (
            <div key={ci} style={{display:"flex",alignItems:"center",gap:5}}>
              <div style={{width:12,height:12,borderRadius:3,background:cat.color}} />
              <span style={{fontSize:11,fontWeight:600,color:cat.color}}>{cat.l}</span>
            </div>
          ))}
        </div>

        {/* Segment bar */}
        <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:6}}>
          <div style={{fontSize:9,fontWeight:700,color:C.white,width:50,textAlign:"right",flexShrink:0}}>Segment</div>
          <div style={{flex:1,display:"flex",height:32,borderRadius:6,overflow:"hidden"}}>
            {INS_REFORM.map((cat, ci) => {
              const pct = cat.v[segIdx] * 100;
              return <div key={ci} style={{
                width:`${pct}%`,height:"100%",background:cat.color,
                display:"flex",alignItems:"center",justifyContent:"center",
              }}>
                {pct >= 8 && <span style={{fontSize:11,fontWeight:700,color:"#0f1a2e",
                  textShadow:"0 0 4px rgba(255,255,255,0.3)"}}>{pct.toFixed(0)}%</span>}
              </div>;
            })}
          </div>
        </div>

        {/* Population bar */}
        <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:14}}>
          <div style={{fontSize:9,fontWeight:600,color:C.textDim,width:50,textAlign:"right",flexShrink:0}}>Pop avg</div>
          <div style={{flex:1,display:"flex",height:16,borderRadius:4,overflow:"hidden",opacity:0.55}}>
            {INS_REFORM.map((cat, ci) => {
              const pct = popAvg(cat.v) * 100;
              return <div key={ci} style={{
                width:`${pct}%`,height:"100%",background:cat.color,
                display:"flex",alignItems:"center",justifyContent:"center",
              }}>
                {pct >= 10 && <span style={{fontSize:8,fontWeight:700,color:"#0f1a2e"}}>{pct.toFixed(0)}%</span>}
              </div>;
            })}
          </div>
        </div>

        {/* Spectrum endpoints */}
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",
          paddingTop:8,borderTop:`1px solid ${C.cardBorder}`}}>
          <div style={{display:"flex",alignItems:"center",gap:6}}>
            <span style={{fontSize:9,color:"#a78bfa",fontWeight:600}}>← Expand Coverage</span>
            <span style={{fontSize:8,color:C.textDim}}>({(expandPct*100).toFixed(0)}%)</span>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:6}}>
            <span style={{fontSize:8,color:C.textDim}}>({(preservePct*100).toFixed(0)}%)</span>
            <span style={{fontSize:9,color:"#d4915e",fontWeight:600}}>Preserve Market →</span>
          </div>
        </div>
      </div>

      {/* ═══ WHAT THEY BELIEVE — Cards Panel ═══ */}
      <div style={{padding:"24px 28px",background:C.card,borderRadius:10,border:`1px solid ${C.cardBorder}`}}>
        <div style={{marginBottom:20}}>
          <div style={{fontSize:16,fontWeight:800,color:C.white,letterSpacing:0.5,marginBottom:2}}>
            WHAT THEY BELIEVE
          </div>
          <div style={{fontSize:11,color:C.textMuted,fontWeight:500}}>
            Top discriminating attitudes &amp; policies
          </div>
        </div>
      <div style={{display:"flex",flexWrap:"wrap",gap:16}}>
        {top4.map((b, i) => {
          const isUp = b.delta > 0;
          const ac = isUp ? C.green : C.red;
          const niceName = NICE_NAMES[b.v] || b.v;
          const isPartyUp = b.deltaParty > 0;
          const pac = isPartyUp ? C.green : C.red;
          return (
            <div key={i} style={{
              flex:"1 1 220px", minWidth:220, maxWidth:"100%",
              padding:"20px 18px 16px", borderRadius:10,
              background:C.bg, border:`1px solid ${colors[i]}30`,
              position:"relative", display:"flex", flexDirection:"column",
            }}>
              {/* Left accent bar */}
              <div style={{position:"absolute",top:8,left:0,width:3,height:"calc(100% - 16px)",
                background:colors[i],borderRadius:3}} />

              {/* Title */}
              <div style={{fontSize:13,fontWeight:700,color:colors[i],marginBottom:14,lineHeight:1.3,
                paddingLeft:4}}>
                {niceName}
              </div>

              {/* Donut + dual deltas */}
              <div style={{display:"flex",alignItems:"center",gap:14,marginBottom:14,paddingLeft:4}}>
                <Donut value={b.t3b[segIdx]} avg={b.a} color={colors[i]} />
                <div>
                  {/* vs all population */}
                  <div style={{display:"flex",alignItems:"center",gap:5,marginBottom:5}}>
                    <svg width="12" height="12" viewBox="0 0 14 14"
                      style={{transform:isUp?"none":"rotate(180deg)",flexShrink:0}}>
                      <path d="M7 1 L13 11 L1 11 Z" fill={ac} />
                    </svg>
                    <span style={{fontSize:19,fontWeight:800,color:ac,fontFamily:"'DM Sans',sans-serif"}}>
                      {isUp ? "+" : ""}{(b.delta * 100).toFixed(0)}
                    </span>
                    <span style={{fontSize:9,color:C.textDim}}>vs pop</span>
                  </div>
                  {/* vs own party */}
                  <div style={{display:"flex",alignItems:"center",gap:5}}>
                    <svg width="10" height="10" viewBox="0 0 14 14"
                      style={{transform:isPartyUp?"none":"rotate(180deg)",flexShrink:0}}>
                      <path d="M7 1 L13 11 L1 11 Z" fill={pac} />
                    </svg>
                    <span style={{fontSize:13,fontWeight:700,color:pac,fontFamily:"'DM Sans',sans-serif"}}>
                      {isPartyUp ? "+" : ""}{(b.deltaParty * 100).toFixed(0)}
                    </span>
                    <span style={{fontSize:9,color:C.textDim}}>vs {party}</span>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div style={{fontSize:10.5,color:C.textMuted,lineHeight:1.5,flex:1,paddingLeft:4}}>
                {b.t}
              </div>

              {/* T2B footnote */}
              <div style={{fontSize:8,color:C.textDim,marginTop:10,paddingTop:8,
                borderTop:`1px solid ${C.cardBorder}`,paddingLeft:4}}>
                Top-3-box · Somewhat Agree + Agree + Strongly Agree on 7-pt scale
              </div>
            </div>
          );
        })}
      </div>
    </div>
    </div>
  );
}

// ─── TAB: TRUST ──────────────────────────────────────────────────────────────
function TrustPanel({ segIdx }) {
  const govt=TRUST_DATA.GOVT[segIdx], corp=TRUST_DATA.CORP[segIdx], gap=TRUST_DATA.GAP[segIdx];
  const pct=v=>((v-1)/6)*100;
  const gP=pct(govt), cP=pct(corp), aG=pct(AVG_G), aC=pct(AVG_C);
  const lo=Math.min(gP,cP), hi=Math.max(gP,cP);
  const mid=(govt+corp)/2, aMid=(AVG_G+AVG_C)/2;
  const posture=mid>aMid+.25?"High-trust":mid<aMid-.25?"Low-trust":"Moderate-trust";
  const gapLbl=gap>GAP_AVG+.3?"wide gap":gap<GAP_AVG-.2?"narrow gap":"typical gap";
  const pC=mid>aMid+.25?C.green:mid<aMid-.25?C.red:C.textMuted;

  const DotStrip2 = ({title,color,ents}) => <div style={{flex:1,padding:"14px 18px",background:C.bg,borderRadius:8,border:`1px solid ${C.cardBorder}`}}>
    <div style={{fontSize:9,fontWeight:700,textTransform:"uppercase",letterSpacing:1.5,color,marginBottom:12,display:"flex",alignItems:"center",gap:5}}>
      <div style={{width:6,height:6,borderRadius:3,background:color}} />{title}
    </div>
    {ents.map(k => {
      const e=ENTITIES[k]; const sv=e.v[segIdx]; const d=sv-e.a;
      return <div key={k} style={{marginBottom:12}}>
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:3,alignItems:"baseline"}}>
          <span style={{fontSize:11,fontWeight:600,color:C.text}}>{e.l}</span>
          <span style={{fontSize:10}}>
            <span style={{color:C.white,fontWeight:700}}>{sv.toFixed(1)}</span>{" "}
            <span style={{fontSize:9,color:d>=0?C.green:C.red}}>{d>=0?"+":""}{d.toFixed(2)}</span>
          </span>
        </div>
        <div style={{position:"relative",height:16}}>
          <div style={{position:"absolute",top:6,left:0,right:0,height:4,borderRadius:2,background:C.dotStrip}} />
          <div style={{position:"absolute",top:2,left:`${pct(e.a)}%`,transform:"translateX(-50%)",width:1.5,height:12,background:C.steel,opacity:.3}} />
          <div style={{position:"absolute",top:3,left:`${pct(sv)}%`,transform:"translateX(-50%)",width:10,height:10,borderRadius:5,background:color,border:`2px solid ${C.white}`,boxShadow:`0 0 6px ${color}55`}} />
        </div>
      </div>;
    })}
    <div style={{display:"flex",justifyContent:"space-between",fontSize:8,color:C.textDim,marginTop:4,paddingTop:4,borderTop:`1px solid ${C.cardBorder}`}}>
      <span>1 No trust</span><span>7 High trust</span>
    </div>
  </div>;

  return <div>
    {/* Dumbbell */}
    <div style={{padding:"18px 22px",background:C.card,borderRadius:10,border:`1px solid ${C.cardBorder}`,marginBottom:12}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"baseline",marginBottom:4}}>
        <div style={{fontSize:10,fontWeight:700,textTransform:"uppercase",letterSpacing:1.5,color:C.textMuted}}>Trust Posture</div>
        <div style={{fontSize:10,color:pC,fontWeight:600}}>{posture} · {gapLbl}</div>
      </div>
      <div style={{display:"flex",alignItems:"baseline",gap:14,marginBottom:14,flexWrap:"wrap"}}>
        <div style={{display:"flex",alignItems:"center",gap:5}}>
          <div style={{width:8,height:8,borderRadius:4,background:C.govtBlue}} />
          <span style={{fontSize:12,color:C.textMuted}}>Govt</span>
          <span style={{fontSize:24,fontWeight:800,color:C.white,fontFamily:"'DM Sans',sans-serif"}}>{govt.toFixed(2)}</span>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:5}}>
          <div style={{width:8,height:8,borderRadius:4,background:C.corpAmber}} />
          <span style={{fontSize:12,color:C.textMuted}}>Corp</span>
          <span style={{fontSize:24,fontWeight:800,color:C.white,fontFamily:"'DM Sans',sans-serif"}}>{corp.toFixed(2)}</span>
        </div>
        <span style={{fontSize:12,color:C.textMuted}}>Gap <span style={{fontSize:16,fontWeight:700,color:C.steel}}>{gap.toFixed(2)}</span>
          <span style={{fontSize:10,color:C.textDim,marginLeft:4}}>avg {GAP_AVG.toFixed(2)}</span></span>
      </div>
      <div style={{position:"relative",height:50,marginBottom:6}}>
        <div style={{position:"absolute",top:18,left:0,right:0,height:8,borderRadius:4,background:C.dotStrip,border:`1px solid ${C.cardBorder}`}} />
        <div style={{position:"absolute",top:20,left:`${Math.min(aG,aC)}%`,width:`${Math.abs(aG-aC)}%`,height:4,borderRadius:2,background:`${C.steel}20`}} />
        <div style={{position:"absolute",top:16,left:`${aG}%`,transform:"translateX(-50%)",width:10,height:10,borderRadius:5,background:`${C.govtBlue}30`,border:`1.5px dashed ${C.govtBlue}50`}} />
        <div style={{position:"absolute",top:16,left:`${aC}%`,transform:"translateX(-50%)",width:10,height:10,borderRadius:5,background:`${C.corpAmber}30`,border:`1.5px dashed ${C.corpAmber}50`}} />
        <div style={{position:"absolute",top:20,left:`${lo}%`,width:`${hi-lo}%`,height:4,borderRadius:2,background:`linear-gradient(to right,${C.corpAmber}88,${C.govtBlue}88)`}} />
        <div style={{position:"absolute",top:13,left:`${cP}%`,transform:"translateX(-50%)",width:16,height:16,borderRadius:8,background:C.corpAmber,border:`2px solid ${C.white}`,boxShadow:`0 0 8px ${C.corpAmber}55`,zIndex:3}} />
        <div style={{position:"absolute",top:1,left:`${cP}%`,transform:"translateX(-50%)",fontSize:9,fontWeight:700,color:C.corpAmber}}>{corp.toFixed(1)}</div>
        <div style={{position:"absolute",top:13,left:`${gP}%`,transform:"translateX(-50%)",width:16,height:16,borderRadius:8,background:C.govtBlue,border:`2px solid ${C.white}`,boxShadow:`0 0 8px ${C.govtBlue}55`,zIndex:3}} />
        <div style={{position:"absolute",top:1,left:`${gP}%`,transform:"translateX(-50%)",fontSize:9,fontWeight:700,color:C.govtBlue}}>{govt.toFixed(1)}</div>
      </div>
      <div style={{display:"flex",justifyContent:"space-between",fontSize:8,color:C.textDim}}>
        <span>1 No trust</span><span>7 High trust</span>
      </div>
    </div>
    {/* Entity strips */}
    <div style={{display:"flex",gap:12,marginBottom:12}}>
      <DotStrip2 title="Corporate / Market" color={C.corpAmber} ents={["PHARMA","INSURER","HOSPITAL","PROVIDER"]} />
      <DotStrip2 title="Government / Institutional" color={C.govtBlue} ents={["MEDICARE","NIH","FED","ACADEMIA"]} />
    </div>
    {/* Distinctive institutions */}
    {(() => {
      const top3 = getDistinctive(segIdx);
      const dColors = [C.cyan, C.violet, C.rose];
      return <div style={{padding:"18px 22px",background:C.card,borderRadius:10,border:`1px solid ${C.cardBorder}`}}>
        <div style={{fontSize:10,fontWeight:700,textTransform:"uppercase",letterSpacing:1.5,color:C.textMuted,marginBottom:14}}>
          Most Distinctive Trust Gaps
        </div>
        <div style={{display:"flex",gap:12}}>
          {top3.map((d, i) => {
            const isUp = d.delta >= 0;
            const ac = isUp ? C.green : C.red;
            return <div key={d.k} style={{flex:1,padding:"14px 16px",background:C.bg,borderRadius:8,border:`1px solid ${dColors[i]}30`,position:"relative"}}>
              <div style={{position:"absolute",top:6,left:0,width:3,height:"calc(100% - 12px)",background:dColors[i],borderRadius:3}} />
              <div style={{fontSize:12,fontWeight:700,color:dColors[i],marginBottom:8,paddingLeft:4}}>{d.l}</div>
              <div style={{display:"flex",alignItems:"baseline",gap:6,paddingLeft:4}}>
                <span style={{fontSize:22,fontWeight:800,color:C.white,fontFamily:"'DM Sans',sans-serif"}}>{d.val.toFixed(2)}</span>
                <svg width="10" height="10" viewBox="0 0 14 14" style={{transform:isUp?"none":"rotate(180deg)",flexShrink:0}}>
                  <path d="M7 1 L13 11 L1 11 Z" fill={ac} />
                </svg>
                <span style={{fontSize:14,fontWeight:700,color:ac}}>{isUp?"+":""}{d.delta.toFixed(2)}</span>
                <span style={{fontSize:9,color:C.textDim}}>vs pop avg {d.avg.toFixed(2)}</span>
              </div>
            </div>;
          })}
        </div>
      </div>;
    })()}
  </div>;
}

// ─── TAB: EXPERIENTIAL ───────────────────────────────────────────────────────
function ExpPanel({ segIdx }) {
  const um = EXP_DATA[0]; // Any UM
  const deny = EXP_DATA[1]; // Claim Denied
  const prior = EXP_DATA[2]; // Prior Auth
  const surprise = EXP_DATA[3];
  const closure = EXP_DATA[4];
  const tele = EXP_DATA[5];
  const diag = EXP_DATA[6];

  const cards = [
    { d: tele, label: "Telehealth", accent: C.cyan },
    { d: closure, label: "Hospital Closure", accent: C.rose },
    { d: diag, label: "Recent Diagnosis", accent: C.violet },
  ];

  // Semi-circle gauge for UM
  function UMGauge({ value, avg }) {
    const r = 52, cx = 60, cy = 58, sw = 10;
    const halfCirc = Math.PI * r;
    const filled = halfCirc * Math.min(1, value / 0.4);
    const gap = halfCirc - filled;
    const avgFrac = Math.min(1, avg / 0.4);
    const avgAng = Math.PI + avgFrac * Math.PI;
    const tx = cx + r * Math.cos(avgAng);
    const ty = cy + r * Math.sin(avgAng);
    return (
      <svg width={120} height={70} viewBox="0 0 120 70" style={{display:"block",flexShrink:0}}>
        {/* Track */}
        <path d={`M ${cx-r} ${cy} A ${r} ${r} 0 0 1 ${cx+r} ${cy}`}
          fill="none" stroke={C.dotStrip} strokeWidth={sw} strokeLinecap="round" />
        {/* Filled arc */}
        <path d={`M ${cx-r} ${cy} A ${r} ${r} 0 0 1 ${cx+r} ${cy}`}
          fill="none" stroke={C.teal} strokeWidth={sw} strokeLinecap="round"
          strokeDasharray={`${filled} ${gap}`} />
        {/* Avg marker */}
        <circle cx={tx} cy={ty} r={4} fill="none" stroke={C.steel} strokeWidth={1.5} />
        {/* Center text */}
        <text x={cx} y={cy-4} textAnchor="middle" fill={C.white} fontSize="22" fontWeight="800"
          fontFamily="'DM Sans',sans-serif">{(value*100).toFixed(0)}%</text>
      </svg>
    );
  }

  // Sub-bar for claim denial / prior auth / surprise bill
  function SubBar({ label, value, avg, color }) {
    const pct = v => Math.max(0, Math.min(100, (v/0.4)*100));
    const delta = value - avg;
    return (
      <div style={{marginBottom:10}}>
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:3,alignItems:"baseline"}}>
          <span style={{fontSize:10,fontWeight:600,color:C.textMuted}}>{label}</span>
          <span style={{fontSize:10}}>
            <span style={{color:C.white,fontWeight:700}}>{(value*100).toFixed(0)}%</span>
            {" "}
            <span style={{fontSize:9,color:delta>=0?C.rose:C.green}}>
              {delta>=0?"+":""}{(delta*100).toFixed(0)} vs avg
            </span>
          </span>
        </div>
        <div style={{position:"relative",height:14,background:C.dotStrip,borderRadius:4}}>
          <div style={{position:"absolute",top:0,left:0,height:10,width:`${pct(value)}%`,
            background:`${color}88`,borderRadius:4}} />
          <div style={{position:"absolute",top:-2,left:`${pct(avg)}%`,width:2,height:14,
            background:C.steel,opacity:0.6,transform:"translateX(-1px)",borderRadius:1}} />
          <div style={{position:"absolute",top:11,left:`${pct(avg)}%`,transform:"translateX(-50%)",
            fontSize:7,color:C.textDim,whiteSpace:"nowrap"}}>avg {(avg*100).toFixed(0)}%</div>
        </div>
      </div>
    );
  }

  return (
    <div style={{padding:"24px 28px",background:C.card,borderRadius:10,border:`1px solid ${C.cardBorder}`,maxWidth:900}}>
      {/* Header */}
      <div style={{marginBottom:20}}>
        <div style={{fontSize:16,fontWeight:800,color:C.white,letterSpacing:0.5,marginBottom:2}}>
          HEALTH COVERAGE
        </div>
        <div style={{fontSize:11,color:C.textMuted,fontWeight:500}}>
          Primary insurance type · segment vs. population average
        </div>
      </div>

      {/* Insurance Coverage HBars */}
      <div style={{background:C.bg,borderRadius:10,border:`1px solid ${C.steel}25`,
        padding:"20px 22px",marginBottom:16}}>
        <div style={{fontSize:10,fontWeight:700,textTransform:"uppercase",letterSpacing:1.5,color:C.steel,marginBottom:14}}>
          Primary Insurance Type
        </div>
        {INSURANCE_TYPE.map((cat, ci) => {
          const val = cat.v[segIdx];
          const avg = popAvg(cat.v);
          const delta = val - avg;
          const maxVal = 0.60;
          const pct = v => Math.max(0, Math.min(100, (v/maxVal)*100));
          return <div key={ci} style={{marginBottom:10}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:3,alignItems:"baseline"}}>
              <span style={{fontSize:11,fontWeight:600,color:C.text}}>{cat.l}</span>
              <span style={{fontSize:11}}>
                <span style={{color:C.white,fontWeight:700}}>{(val*100).toFixed(0)}%</span>
                {" "}
                <span style={{fontSize:9,color:delta>=0?C.green:C.red}}>
                  {delta>=0?"+":""}{(delta*100).toFixed(0)} vs avg
                </span>
              </span>
            </div>
            <div style={{position:"relative",height:18,background:C.dotStrip,borderRadius:3}}>
              <div style={{position:"absolute",top:0,left:0,height:14,width:`${pct(val)}%`,
                background:`${C.steel}88`,borderRadius:3}} />
              <div style={{position:"absolute",top:0,left:`${pct(avg)}%`,width:2,height:14,
                background:C.steel,opacity:0.5,transform:"translateX(-1px)"}} />
              <div style={{position:"absolute",top:14,left:`${pct(avg)}%`,transform:"translateX(-50%)",
                fontSize:7,color:C.textDim,whiteSpace:"nowrap"}}>avg {(avg*100).toFixed(0)}%</div>
            </div>
          </div>;
        })}
      </div>

      {/* UM Feature Card */}
      <div style={{background:C.bg,borderRadius:10,border:`1px solid ${C.teal}25`,
        padding:"20px 22px",marginBottom:16}}>
        <div style={{display:"flex",alignItems:"center",gap:20,marginBottom:16}}>
          <UMGauge value={um.v[segIdx]} avg={popAvg(um.v)} />
          <div>
            <div style={{fontSize:13,fontWeight:700,color:C.teal,marginBottom:4}}>
              Insurance Friction
            </div>
            <div style={{fontSize:10,color:C.textMuted,lineHeight:1.4,maxWidth:260}}>
              Negative experience with insurer in past year
            </div>
            <div style={{fontSize:9,color:C.textDim,marginTop:6}}>
              ○ Pop avg {(popAvg(um.v)*100).toFixed(0)}%
            </div>
          </div>
        </div>
        {/* Sub-components */}
        <div style={{borderTop:`1px solid ${C.cardBorder}`,paddingTop:12}}>
          <SubBar label="Claim Denied" value={deny.v[segIdx]} avg={popAvg(deny.v)} color={C.teal} />
          <SubBar label="Prior Auth Delay" value={prior.v[segIdx]} avg={popAvg(prior.v)} color={C.teal} />
          <SubBar label="Surprise Bill" value={surprise.v[segIdx]} avg={popAvg(surprise.v)} color={C.teal} />
        </div>
      </div>

      {/* Four individual cards */}
      <div style={{display:"flex",flexWrap:"wrap",gap:12}}>
        {cards.map((c, i) => {
          const val = c.d.v[segIdx];
          const avg = popAvg(c.d.v);
          const delta = val - avg;
          const isUp = delta >= 0;
          return (
            <div key={i} style={{
              flex:"1 1 140px",minWidth:140,
              background:C.bg,borderRadius:10,border:`1px solid ${c.accent}20`,
              padding:"16px 14px",display:"flex",flexDirection:"column",alignItems:"center",
              position:"relative",
            }}>
              {/* Top accent line */}
              <div style={{position:"absolute",top:0,left:16,right:16,height:2,
                background:`linear-gradient(90deg,transparent,${c.accent}60,transparent)`,borderRadius:2}} />
              
              {/* Donut */}
              <Donut value={val} avg={avg} color={c.accent} size={80} />
              
              {/* Label */}
              <div style={{fontSize:11,fontWeight:700,color:c.accent,marginTop:10,textAlign:"center"}}>
                {c.label}
              </div>
              
              {/* Delta */}
              <div style={{display:"flex",alignItems:"center",gap:4,marginTop:6}}>
                <svg width="9" height="9" viewBox="0 0 14 14"
                  style={{transform:isUp?"none":"rotate(180deg)",flexShrink:0}}>
                  <path d="M7 1 L13 11 L1 11 Z" fill={isUp?C.rose:C.green} />
                </svg>
                <span style={{fontSize:12,fontWeight:700,color:isUp?C.rose:C.green}}>
                  {isUp?"+":""}{(delta*100).toFixed(0)}pp vs avg
                </span>
              </div>
              
              {/* Pop avg */}
              <div style={{fontSize:8,color:C.textDim,marginTop:4}}>
                pop avg {(avg*100).toFixed(0)}%
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── TAB: MEDIA ──────────────────────────────────────────────────────────────
function MediaPanel({ segIdx }) {
  const seg = SEGMENTS[segIdx];
  const pods = seg.party==="GOP" ? GOP_PODS : DEM_PODS;
  const podLabel = seg.party==="GOP" ? "GOP Podcasts" : "DEM Podcasts";
  const podColor = seg.party==="GOP" ? C.partyGOP : C.partyDEM;
  // Sort by this segment's value
  const sortedPods = [...pods].sort((a,b) => b.v[segIdx]-a.v[segIdx]).filter(p => p.v[segIdx]>0);
  const sortedNews = [...NEWS].sort((a,b) => b.v[segIdx]-a.v[segIdx]);
  return <div style={{display:"flex",gap:12}}>
    <div style={{flex:1,padding:"16px 20px",background:C.card,borderRadius:10,border:`1px solid ${C.cardBorder}`}}>
      <div style={{fontSize:10,fontWeight:700,textTransform:"uppercase",letterSpacing:1.5,color:podColor,marginBottom:14}}>
        {podLabel}
      </div>
      {sortedPods.length===0 ? <div style={{fontSize:11,color:C.textDim,fontStyle:"italic"}}>No podcast data for {seg.party==="GOP"?"DEM":"GOP"} segments</div>
        : sortedPods.map((d,i) => <HBar key={i} label={d.l} value={d.v[segIdx]} avg={popAvg(d.v)} color={podColor} maxVal={0.3} />)}
    </div>
    <div style={{flex:1,padding:"16px 20px",background:C.card,borderRadius:10,border:`1px solid ${C.cardBorder}`}}>
      <div style={{fontSize:10,fontWeight:700,textTransform:"uppercase",letterSpacing:1.5,color:C.steel,marginBottom:14}}>
        News Sources
      </div>
      {sortedNews.map((d,i) => <HBar key={i} label={d.l} value={d.v[segIdx]} avg={popAvg(d.v)} color={C.steel} maxVal={0.7} />)}
    </div>
  </div>;
}

// ─── TAB: WELLNESS ───────────────────────────────────────────────────────────
function WellnessPanel({ segIdx }) {
  const headline = WELL_ORIENT[0]; // "US much less healthy"
  const reasons = WELL_ORIENT.slice(1);
  const hVal = headline.v[segIdx];
  const hAvg = popAvg(headline.v);
  const hDelta = hVal - hAvg;
  const hbis = HBIS_SUM[segIdx];
  const hbisAvg = popAvg(HBIS_SUM);

  return <div style={{maxWidth:900}}>
    {/* Row 1: Health Pessimism donut + Why bars */}
    <div style={{display:"flex",gap:12,marginBottom:12}}>
      {/* Headline donut */}
      <div style={{width:220,flexShrink:0,padding:"20px 18px",background:C.card,borderRadius:10,
        border:`1px solid ${C.cardBorder}`,display:"flex",flexDirection:"column",alignItems:"center"}}>
        <div style={{fontSize:10,fontWeight:700,textTransform:"uppercase",letterSpacing:1.5,color:C.rose,
          marginBottom:14,textAlign:"center"}}>America's Health</div>
        <Donut value={hVal} avg={hAvg} color={C.rose} size={110} />
        <div style={{fontSize:11,fontWeight:700,color:C.rose,marginTop:12,textAlign:"center",lineHeight:1.3}}>
          "America is much less healthy than other countries"
        </div>
        <div style={{display:"flex",alignItems:"center",gap:4,marginTop:8}}>
          <svg width="9" height="9" viewBox="0 0 14 14"
            style={{transform:hDelta>=0?"none":"rotate(180deg)",flexShrink:0}}>
            <path d="M7 1 L13 11 L1 11 Z" fill={hDelta>=0?C.rose:C.green} />
          </svg>
          <span style={{fontSize:12,fontWeight:700,color:hDelta>=0?C.rose:C.green}}>
            {hDelta>=0?"+":""}{(hDelta*100).toFixed(0)}pp vs avg
          </span>
        </div>
        <div style={{fontSize:8,color:C.textDim,marginTop:4}}>
          pop avg {(hAvg*100).toFixed(0)}%
        </div>
      </div>
      {/* Reasons bars */}
      <div style={{flex:1,padding:"16px 20px",background:C.card,borderRadius:10,border:`1px solid ${C.cardBorder}`}}>
        <div style={{fontSize:10,fontWeight:700,textTransform:"uppercase",letterSpacing:1.5,color:C.rose,marginBottom:14}}>
          Why Is America Sick? · Top Reasons
        </div>
        {reasons.map((d,i) => <HBar key={i} label={d.l} value={d.v[segIdx]} avg={popAvg(d.v)} color={C.rose} maxVal={0.7} />)}
      </div>
    </div>

    {/* Row 2: HBIS Gauge + Wellness Lifestyles */}
    <div style={{display:"flex",gap:12}}>
      {/* HBIS Gauge */}
      <div style={{width:220,flexShrink:0,padding:"20px 18px",background:C.card,borderRadius:10,
        border:`1px solid ${C.cardBorder}`,display:"flex",flexDirection:"column",alignItems:"center"}}>
        <div style={{fontSize:10,fontWeight:700,textTransform:"uppercase",letterSpacing:1.5,color:C.teal,
          marginBottom:14,textAlign:"center"}}>Wellness Behavior Index</div>
        {/* Semi-circle gauge */}
        {(() => {
          const maxScale = 6;
          const r = 52, cx = 60, cy = 58, sw = 10;
          const halfCirc = Math.PI * r;
          const frac = Math.min(1, hbis / maxScale);
          const filled = halfCirc * frac;
          const gap = halfCirc - filled;
          const avgFrac = Math.min(1, hbisAvg / maxScale);
          const avgAng = Math.PI + avgFrac * Math.PI;
          const tx = cx + r * Math.cos(avgAng);
          const ty = cy + r * Math.sin(avgAng);
          return <svg width={120} height={70} viewBox="0 0 120 70" style={{display:"block"}}>
            <path d={`M ${cx-r} ${cy} A ${r} ${r} 0 0 1 ${cx+r} ${cy}`}
              fill="none" stroke={C.dotStrip} strokeWidth={sw} strokeLinecap="round" />
            <path d={`M ${cx-r} ${cy} A ${r} ${r} 0 0 1 ${cx+r} ${cy}`}
              fill="none" stroke={C.teal} strokeWidth={sw} strokeLinecap="round"
              strokeDasharray={`${filled} ${gap}`} />
            <circle cx={tx} cy={ty} r={4} fill="none" stroke={C.steel} strokeWidth={1.5} />
            <text x={cx} y={cy-4} textAnchor="middle" fill={C.white} fontSize="22" fontWeight="800"
              fontFamily="'DM Sans',sans-serif">{hbis.toFixed(1)}</text>
          </svg>;
        })()}
        <div style={{fontSize:11,fontWeight:600,color:C.teal,marginTop:6,textAlign:"center",lineHeight:1.3}}>
          Avg activities out of 10
        </div>
        <div style={{display:"flex",alignItems:"center",gap:4,marginTop:8}}>
          {(() => {
            const d = hbis - hbisAvg;
            const dc = d>=0?C.green:C.red;
            return <>
              <svg width="9" height="9" viewBox="0 0 14 14"
                style={{transform:d>=0?"none":"rotate(180deg)",flexShrink:0}}>
                <path d="M7 1 L13 11 L1 11 Z" fill={dc} />
              </svg>
              <span style={{fontSize:12,fontWeight:700,color:dc}}>
                {d>=0?"+":""}{d.toFixed(2)} vs avg
              </span>
            </>;
          })()}
        </div>
        <div style={{fontSize:8,color:C.textDim,marginTop:4}}>
          pop avg {hbisAvg.toFixed(1)}
        </div>
        <div style={{display:"flex",justifyContent:"space-between",width:"100%",fontSize:7,color:C.textDim,
          marginTop:10,paddingTop:6,borderTop:`1px solid ${C.cardBorder}`}}>
          <span>0 None</span><span>6 High engagement</span>
        </div>
      </div>
      {/* Wellness Lifestyles bars */}
      <div style={{flex:1,padding:"16px 20px",background:C.card,borderRadius:10,border:`1px solid ${C.cardBorder}`}}>
        <div style={{fontSize:10,fontWeight:700,textTransform:"uppercase",letterSpacing:1.5,color:C.teal,marginBottom:14}}>
          Wellness Lifestyles · "What do you do?"
        </div>
        {WELL_LIFE.map((d,i) => <HBar key={i} label={d.l} value={d.v[segIdx]} avg={popAvg(d.v)} color={C.teal} maxVal={0.85} />)}
      </div>
    </div>
  </div>;
}

// ─── TAB SYSTEM ──────────────────────────────────────────────────────────────
const TABS = [
  { id:"beliefs", label:"What They Believe" },
  { id:"trust", label:"Trust Architecture" },
  { id:"exp", label:"Health Coverage" },
  { id:"media", label:"Media Footprint" },
  { id:"wellness", label:"Wellness" },
];

// ─── MAIN ────────────────────────────────────────────────────────────────────
export default function PRISMDashboard() {
  const [segIdx, setSegIdx] = useState(0);
  const [tab, setTab] = useState("beliefs");
  const seg = SEGMENTS[segIdx];
  const pc = seg.party==="GOP"?C.partyGOP:C.partyDEM;

  return <div style={{background:C.bg,minHeight:"100vh",padding:"24px 28px",fontFamily:"'DM Sans',sans-serif",color:C.text}}>
    <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />

    {/* Header */}
    <div style={{marginBottom:18}}>
      <div style={{fontSize:9,fontWeight:700,textTransform:"uppercase",letterSpacing:2,color:C.steel,marginBottom:3}}>
        PRISM 16 · Segment Profiler
      </div>
      <div style={{display:"flex",alignItems:"baseline",gap:10,marginBottom:14,flexWrap:"wrap"}}>
        <span style={{display:"inline-block",width:10,height:10,borderRadius:5,background:pc}} />
        <span style={{fontSize:20,fontWeight:800,color:C.white}}>{seg.name}</span>
        <span style={{fontSize:12,color:C.textMuted,fontWeight:500}}>
          {seg.code} · {(seg.pop*100).toFixed(0)}% of population
        </span>
      </div>
      <SegSel sel={segIdx} onChange={setSegIdx} />
    </div>

    {/* Tabs */}
    <div style={{display:"flex",gap:2,marginBottom:16,borderBottom:`1px solid ${C.cardBorder}`,paddingBottom:0}}>
      {TABS.map(t => <button key={t.id} onClick={()=>setTab(t.id)} style={{
        padding:"8px 16px",borderRadius:"6px 6px 0 0",border:"none",cursor:"pointer",
        fontSize:11,fontWeight:tab===t.id?700:500,fontFamily:"'DM Sans',sans-serif",
        background:tab===t.id?C.card:"transparent",
        color:tab===t.id?C.white:C.textMuted,
        borderBottom:tab===t.id?`2px solid ${C.steel}`:"2px solid transparent",
        transition:"all .15s",
      }}>{t.label}</button>)}
    </div>

    {/* Panel */}
    {tab==="beliefs" && <BeliefsPanel segIdx={segIdx} />}
    {tab==="trust" && <TrustPanel segIdx={segIdx} />}
    {tab==="exp" && <ExpPanel segIdx={segIdx} />}
    {tab==="media" && <MediaPanel segIdx={segIdx} />}
    {tab==="wellness" && <WellnessPanel segIdx={segIdx} />}
  </div>;
}
