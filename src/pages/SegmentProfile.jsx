import { useState, useMemo } from "react";

// ─── SEGMENTS ──────────────────────────────────────────────────────────────
const SEGMENTS = [
  { id:1, code:"TSP", name:"TRUST THE SCIENCE PRAGMATISTS", party:"GOP", pop:2, tier:2,
    roi:0.90, highRoi:20, supporters:62, activation:23, influence:23,
    persuadability:[20,0,27,17,37],
    demo:{male:"53%",medAge:54,nonwhite:"12%",hhi:"$99K",college:"39%",rural:"31%",cenDiv:"West South Central",cenPct:"29%",pharmaTrust:3.71,corpTrust:3.98,govtTrust:4.26,m4a:"24%",vaxAvoid:"18%"},
    persona:{quote:"Free markets work best, but I defer to FDA and CDC experts on safety and innovation. I want solutions to improving access for rural America.",
      believe:"America must remain a leader in science and medicine. Rural patients deserve earlier access to innovation. Rural healthcare infrastructure is unraveling and government support is essential.",
      want:"Rural subsidies to stabilize hospitals. Faster FDA approvals, expanded right-to-try, strong NIH funding. Balance: accountability and transparency without undercutting research.",
      doWhat:"Vaccinate more than most GOP peers, trust hospitals and providers. Consistently elevate rural hospital access as a priority. Advocate for reforms balancing competition with public investment.",
      whoAre:"Predominantly white, male-leaning. Most rural GOP cluster—anchored in communities facing healthcare decline. Less religious than Traditional Conservatives, pragmatic in tone."}},
  { id:2, code:"CEC", name:"CONSUMER EMPOWERMENT CHAMPIONS", party:"GOP", pop:7, tier:1,
    roi:1.07, highRoi:28, supporters:60, activation:12, influence:7,
    persuadability:[14,13,43,2,28],
    demo:{male:"61%",medAge:58,nonwhite:"8%",hhi:"$105K",college:"44%",rural:"14%",cenDiv:"South Atlantic",cenPct:"25%",pharmaTrust:3.57,corpTrust:3.79,govtTrust:4.07,m4a:"22%",vaxAvoid:"18%"},
    persona:{quote:"Prices are too high and we need reform. We don't need more government programs—we need to empower consumers with transparency and choice.",
      believe:"America's health care system is broken by middlemen, hidden costs, and corporate profiteering—but government expansion would make it worse. Competition, transparency, and consumer empowerment are the real answers.",
      want:"Health care reform through market forces: price transparency mandates, medical record portability, right-to-try policies. Employer-based coverage that works, not Washington takeover.",
      doWhat:"Less likely than other Republicans to avoid vaccines. Trust hospitals and providers but insist on accountability. Gravitate toward Fox and WSJ. Civic participation through professional networks and policy advocacy.",
      whoAre:"Older, affluent, white, married, suburban. Long-standing Republicans who see themselves as fixers—angry at the system but constructive about solutions."}},
  { id:3, code:"TC", name:"TRADITIONAL CONSERVATIVES", party:"GOP", pop:6, tier:2,
    roi:1.13, highRoi:35, supporters:70, activation:26, influence:18,
    persuadability:[27,9,23,11,31],
    demo:{male:"68%",medAge:58,nonwhite:"12%",hhi:"$113K",college:"64%",rural:"11%",cenDiv:"East North Central",cenPct:"20%",pharmaTrust:3.94,corpTrust:4.01,govtTrust:4.04,m4a:"17%",vaxAvoid:"29%"},
    persona:{quote:"A strong America means limited government that defends the family, while ensuring healthcare is driven by the free market—not ideology.",
      believe:"America works best when government is limited, families are strong, and individuals take responsibility. Cultural change on the left has distorted healthcare priorities.",
      want:"Healthcare policy that reinforces responsibility and stability. Employer-based coverage, competition, conscience protections for providers, and opposition to mandates.",
      doWhat:"Reliably back Republican leaders fighting cultural progressivism in healthcare. Elevate restrictions on gender-transition care for minors, limits on abortion services, opposition to ESG/DEI.",
      whoAre:"Predominantly white, married, religiously observant (evangelical/Catholic). Financially stable, clustered in rural and exurban areas. Cultural guardians as much as policy advocates."}},
  { id:4, code:"WE", name:"WELLNESS EVANGELISTS", party:"GOP", pop:9, tier:3,
    roi:1.08, highRoi:24, supporters:51, activation:13, influence:11,
    persuadability:[14,10,47,11,19],
    demo:{male:"54%",medAge:59,nonwhite:"11%",hhi:"$98K",college:"52%",rural:"17%",cenDiv:"South Atlantic",cenPct:"23%",pharmaTrust:3.11,corpTrust:3.52,govtTrust:3.57,m4a:"14%",vaxAvoid:"29%"},
    persona:{quote:"I believe in small government that defends traditional values and makes America healthy again through clean food and natural living.",
      believe:"America has been weakened by corrupt elites who profit from dependency and sickness. Health is earned through discipline and responsibility, not pills or handouts. Wellness is patriotism.",
      want:"Break the power of corporations and government institutions profiting from decline. Accountability for Big Pharma, recognition of natural medicine, Medicaid work requirements.",
      doWhat:"Many self-employed, homeschool children, live wellness values daily. Deeply engaged in MAGA networks—rallies, Facebook groups, alternative media.",
      whoAre:"Largest GOP segment (~20% of GOP). Middle-aged, modest to middle income, suburban/exurban, often homeschooling mothers. See Trump and MAGA as a wellness movement."}},
  { id:5, code:"PP", name:"PRICE POPULISTS", party:"GOP", pop:3, tier:2,
    roi:1.02, highRoi:27, supporters:45, activation:7, influence:5,
    persuadability:[12,15,43,10,21],
    demo:{male:"39%",medAge:54,nonwhite:"12%",hhi:"$86K",college:"52%",rural:"10%",cenDiv:"Mountain",cenPct:"13%",pharmaTrust:3.07,corpTrust:3.39,govtTrust:4.07,m4a:"29%",vaxAvoid:"28%"},
    persona:{quote:"Drug and hospital prices are crushing people. I don't care who fixes it, or how—just bring costs down.",
      believe:"The healthcare system is broken by unchecked corporate greed. High prices crush ordinary families while corporations profit at workers' expense.",
      want:"Aggressive action to rein in costs: crack down on drug pricing, protect union health plans, support rural hospitals, resist privatization.",
      doWhat:"Politically active: leading union locals, attending rallies, mobilizing coworkers. Many were lifelong Democrats—Obama voters—who shifted to Trump after economic betrayal.",
      whoAre:"Often union households, white with notable Hispanic presence. Economically less secure, rural and small-town. Trades and service industries. Hardline populists on economics."}},
  { id:6, code:"HF", name:"HEALTH FUTURISTS", party:"GOP", pop:2, tier:3,
    roi:0.88, highRoi:17, supporters:56, activation:19, influence:29,
    persuadability:[14,3,19,17,47],
    demo:{male:"61%",medAge:46,nonwhite:"28%",hhi:"$81K",college:"52%",rural:"4%",cenDiv:"Pacific",cenPct:"17%",pharmaTrust:3.67,corpTrust:4.05,govtTrust:4.16,m4a:"47%",vaxAvoid:"30%"},
    persona:{quote:"Gene therapies, AI, and big data can revolutionize health. Let's embrace innovation boldly—so everyone benefits.",
      believe:"America's survival depends on leading the next wave of science and technology. Innovation is national security.",
      want:"Government to unleash innovation—fuel bold R&D, cut red tape, give patients and entrepreneurs freedom to experiment.",
      doWhat:"Highly active online—podcast listeners, Substack subscribers. Follow biohackers, futurist thinkers, MAGA-friendly technologists.",
      whoAre:"Youngest GOP segment, male-skewed, higher income, urban/suburban professionals and entrepreneurs."}},
  { id:7, code:"PFF", name:"PALEO FREEDOM FIGHTERS", party:"GOP", pop:4, tier:3,
    roi:0.95, highRoi:20, supporters:33, activation:14, influence:17,
    persuadability:[15,4,38,10,33],
    demo:{male:"48%",medAge:55,nonwhite:"16%",hhi:"$90K",college:"39%",rural:"16%",cenDiv:"Pacific",cenPct:"16%",pharmaTrust:2.75,corpTrust:3.24,govtTrust:3.32,m4a:"27%",vaxAvoid:"41%"},
    persona:{quote:"Don't trust the system. Don't submit to mandates. Don't believe mainstream science. Do your own research.",
      believe:"The American people are being intentionally misled about health—poisoned by bad science, processed food, and corrupted institutions.",
      want:"Freedom to live outside the system—eat clean, train hard, reject mandates.",
      doWhat:"Voracious content consumers and producers: Facebook, Telegram, X. Listen to Rogan, Saladino, Peterson, Tucker.",
      whoAre:"More female than male, less white than many GOP segments. Midlife, suburban/exurban, middle-income."}},
  { id:8, code:"HHN", name:"HOLISTIC HEALTH NATURALISTS", party:"GOP", pop:3, tier:3,
    roi:1.05, highRoi:25, supporters:63, activation:29, influence:24,
    persuadability:[22,3,34,11,31],
    demo:{male:"46%",medAge:44,nonwhite:"17%",hhi:"$73K",college:"32%",rural:"17%",cenDiv:"South Atlantic",cenPct:"29%",pharmaTrust:3.28,corpTrust:3.48,govtTrust:3.77,m4a:"41%",vaxAvoid:"42%"},
    persona:{quote:"Modern medicine ignores the whole person and natural order. Natural and alternative therapies deserve equal respect and coverage.",
      believe:"True health comes from nature—clean food, herbs, supplements, spiritual balance. The pharmaceutical industry is corrupt.",
      want:"Healthcare to recognize natural and alternative therapies. Transparency about chemicals, GMOs, processed foods.",
      doWhat:"Grow their own food, shop organic, practice yoga and meditation. Many newcomers to the GOP—drawn in by RFK Jr.",
      whoAre:"More female, younger than Wellness Evangelists, more racially diverse. Urban and suburban. Ex-Democrats or independents."}},
  { id:9, code:"MFL", name:"MEDICAL FREEDOM LIBERTARIANS", party:"GOP", pop:5, tier:1,
    roi:1.07, highRoi:26, supporters:53, activation:8, influence:11,
    persuadability:[19,7,38,11,25],
    demo:{male:"46%",medAge:55,nonwhite:"12%",hhi:"$96K",college:"36%",rural:"9%",cenDiv:"South Atlantic",cenPct:"27%",pharmaTrust:2.88,corpTrust:3.32,govtTrust:3.65,m4a:"26%",vaxAvoid:"35%"},
    persona:{quote:"My body, my choice—whether mandates, supplements, or experimental drugs, I want minimal government involvement.",
      believe:"Health is about liberty and personal responsibility. COVID and vaccine mandates radicalized them.",
      want:"Preserve personal autonomy: right to refuse vaccines, access supplements and alternative therapies.",
      doWhat:"Use supplements heavily, lean into organic/clean food. Consume libertarian media: Rogan, Megyn Kelly, Peterson.",
      whoAre:"More female than male, married with kids. Mostly suburban and rural."}},
  { id:10, code:"VS", name:"VACCINE SKEPTICS", party:"GOP", pop:5, tier:3,
    roi:0.89, highRoi:16, supporters:24, activation:12, influence:6,
    persuadability:[10,6,36,16,32],
    demo:{male:"48%",medAge:52,nonwhite:"8%",hhi:"$84K",college:"29%",rural:"16%",cenDiv:"East South Central",cenPct:"10%",pharmaTrust:2.3,corpTrust:2.78,govtTrust:3.07,m4a:"24%",vaxAvoid:"45%"},
    persona:{quote:"I am opposed to vaccines and mandates and don't trust government or pharmaceutical companies.",
      believe:"Vaccines are unsafe, ineffective, and part of a broader system of coercion and corruption.",
      want:"Total freedom from mandates, transparency about vaccine risks, accountability for perceived cover-ups.",
      doWhat:"Organize rallies, attend alternative health summits, flood social media with anti-vaccine content.",
      whoAre:"Predominantly middle-aged, rural/exurban, white, working-class. Highest vaccine avoidance (45%)."}},
  { id:11, code:"UCP", name:"UNIVERSAL CARE PROGRESSIVES", party:"DEM", pop:11, tier:2,
    roi:1.05, highRoi:27, supporters:53, activation:13, influence:8,
    persuadability:[17,9,36,11,27],
    demo:{male:"35%",medAge:46,nonwhite:"35%",hhi:"$96K",college:"54%",rural:"13%",cenDiv:"Mountain",cenPct:"15%",pharmaTrust:2.06,corpTrust:2.51,govtTrust:4.52,m4a:"82%",vaxAvoid:"4%"},
    persona:{quote:"Health care is a human right. It's time for universal health care. We need Medicare-for-All.",
      believe:"Healthcare is a fundamental human right, not a benefit tied to employment or income.",
      want:"Medicare-for-All: universal coverage, eliminate private insurance middlemen, public bargaining.",
      doWhat:"Mobilize: organize rallies, canvass for progressive candidates, pressure Democratic leadership.",
      whoAre:"Largest DEM segment. Racially diverse, urban, highly educated but economically mixed."}},
  { id:12, code:"FJP", name:"FAITH & JUSTICE PROGRESSIVES", party:"DEM", pop:10, tier:2,
    roi:1.05, highRoi:24, supporters:59, activation:8, influence:6,
    persuadability:[16,8,28,12,35],
    demo:{male:"29%",medAge:44,nonwhite:"57%",hhi:"$74K",college:"44%",rural:"11%",cenDiv:"South Atlantic",cenPct:"21%",pharmaTrust:4.02,corpTrust:4.11,govtTrust:5.12,m4a:"59%",vaxAvoid:"13%"},
    persona:{quote:"My faith calls me to fight for justice. Racism and inequality drive poor health. Health equity must be a top priority.",
      believe:"Health is a moral ecosystem—families, congregations, clinics, and public institutions each bear obligations to the vulnerable.",
      want:"Bigger bets on science, tighter oversight, faster compassionate access. Equity as a design requirement.",
      doWhat:"Blend everyday wellness with faith practice. Civically present through churches, schools, and nonprofits.",
      whoAre:"Predominantly female (~71%). Most racially diverse DEM cohort (~59% White, ~29% Black). Suburban with strong urban presence."}},
  { id:13, code:"HCP", name:"HEALTH CARE PROTECTIONISTS", party:"DEM", pop:8, tier:2,
    roi:1.00, highRoi:27, supporters:53, activation:8, influence:6,
    persuadability:[5,22,28,12,32],
    demo:{male:"31%",medAge:47,nonwhite:"40%",hhi:"$81K",college:"53%",rural:"14%",cenDiv:"Pacific",cenPct:"24%",pharmaTrust:2.3,corpTrust:2.83,govtTrust:3.78,m4a:"40%",vaxAvoid:"13%"},
    persona:{quote:"Unions fought for good coverage, and we should protect those benefits, while restraining corporate excess.",
      believe:"Healthcare legitimacy is rooted in work, contribution, and earned benefits. Deeply skeptical of both corporate power and distant bureaucracy.",
      want:"Affordable care protecting existing coverage and American jobs. Crack down on price-gouging, strengthen collective bargaining.",
      doWhat:"Organize, vote, and mobilize through labor networks and community groups. Talk healthcare in concrete terms.",
      whoAre:"Union households—trades, manufacturing, transport, service. Economically stretched. More rural and small-town."}},
  { id:14, code:"HAD", name:"HEALTH ABUNDANCE DEMOCRATS", party:"DEM", pop:8, tier:3,
    roi:1.01, highRoi:24, supporters:60, activation:18, influence:9,
    persuadability:[19,5,31,14,31],
    demo:{male:"54%",medAge:48,nonwhite:"48%",hhi:"$85K",college:"52%",rural:"9%",cenDiv:"South Atlantic",cenPct:"31%",pharmaTrust:4.16,corpTrust:4.12,govtTrust:4.85,m4a:"51%",vaxAvoid:"10%"},
    persona:{quote:"Digital tools, AI, and start-ups can universalize care faster than big bureaucracies—let's remove red tape.",
      believe:"America's health crisis is a supply-and-access problem demanding more of everything that works.",
      want:"Capacity and affordability built at once: protect Medicaid and Medicare Advantage, public option.",
      doWhat:"Practice mainstream wellness without fads. Judge politics by what gets delivered.",
      whoAre:"Female-leaning, highly college-educated, suburban-urban. Most racially diverse among centrist DEM segments."}},
  { id:15, code:"HCI", name:"HEALTH CARE INCREMENTALISTS", party:"DEM", pop:7, tier:2,
    roi:0.95, highRoi:23, supporters:60, activation:7, influence:15,
    persuadability:[18,5,34,11,32],
    demo:{male:"44%",medAge:55,nonwhite:"44%",hhi:"$104K",college:"62%",rural:"8%",cenDiv:"Pacific",cenPct:"33%",pharmaTrust:4.09,corpTrust:4.17,govtTrust:5.02,m4a:"36%",vaxAvoid:"7%"},
    persona:{quote:"I prefer step-by-step reforms. That means strengthening the ACA, not abandoning it.",
      believe:"Healthcare should be dependable, fair, and earned through participation. The system needs to work consistently.",
      want:"Protect and improve Medicare, Medicare Advantage, ACA protections. Close gaps, lower out-of-pocket costs.",
      doWhat:"Vote at extremely high rates, contact lawmakers, engage through AARP.",
      whoAre:"Oldest DEM segment. Suburban, mixed income but risk-averse. United by entitlement to stability after a lifetime of work."}},
  { id:16, code:"GHI", name:"GLOBAL HEALTH INSTITUTIONALISTS", party:"DEM", pop:10, tier:1,
    roi:1.09, highRoi:31, supporters:59, activation:6, influence:10,
    persuadability:[17,14,23,9,36],
    demo:{male:"41%",medAge:57,nonwhite:"24%",hhi:"$95K",college:"63%",rural:"10%",cenDiv:"Mid Atlantic",cenPct:"15%",pharmaTrust:4.54,corpTrust:4.31,govtTrust:5.66,m4a:"67%",vaxAvoid:"6%"},
    persona:{quote:"America is better off as a leader in the global economy. To lead, we need to innovate to solve our biggest health threats.",
      believe:"Climate change is the most important health challenge of the 21st century. Science matters because it is embedded in institutions.",
      want:"Sustained funding for NIH, CDC, FDA. Drug-price oversight without undermining R&D. Expert-driven regulation.",
      doWhat:"Vaccinate, follow public-health guidance, defend expert agencies. Advocate through professional networks.",
      whoAre:"Highly educated, urban or close-in suburban. Many in policy, academia, or international development."}},
];

// ─── ADDITIONAL DEMOGRAPHIC DATA ─── (indexed by segment order)
// Order: TSP, CEC, TC, WE, PP, HF, PFF, HHN, MFL, VS, UCP, FJP, HCP, HAD, HCI, GHI
const MILITARY = [12.3, 12.6, 10.2, 18.0, 9.8, 7.5, 9.7, 9.0, 9.2, 4.0, 4.8, 3.4, 5.1, 4.6, 8.8, 5.7];
const UNION_HH = [6.2, 16.6, 19.5, 17.8, 9.3, 20.6, 17.6, 15.3, 16.1, 14.0, 25.8, 19.0, 22.6, 16.3, 15.1, 21.9];

const RELIGION_CATS = [
  { label:"White Evangelical", key:"wEvan" },
  { label:"Black Protestant", key:"bProt" },
  { label:"White Mainline", key:"wMain" },
  { label:"Catholic", key:"cath" },
  { label:"Jewish", key:"jew" },
  { label:"Other", key:"other" },
  { label:"None", key:"none" },
];

// data[segIdx] for each religion
const RELIGION_DATA = {
  wEvan: [26.0, 7.3, 22.2, 35.8, 15.7, 20.6, 28.5, 16.8, 12.4, 15.3, 1.4, 5.2, 3.2, 7.4, 3.7, 3.8],
  bProt: [0.0, 0.0, 0.5, 0.3, 0.0, 2.2, 2.7, 2.9, 1.5, 0.5, 3.6, 13.2, 3.5, 7.1, 5.1, 3.3],
  wMain: [15.2, 22.8, 18.0, 13.2, 21.4, 8.7, 9.9, 18.6, 17.3, 15.5, 5.9, 8.5, 10.4, 6.0, 10.8, 15.7],
  cath:  [21.4, 28.2, 31.1, 23.0, 28.4, 31.7, 23.4, 26.4, 24.9, 26.5, 10.8, 24.3, 24.6, 23.6, 23.2, 16.3],
  jew:   [3.9, 4.9, 3.0, 1.1, 0.2, 0.0, 2.7, 1.7, 4.8, 2.9, 4.1, 1.0, 2.6, 4.4, 2.9, 8.4],
  other: [27.2, 13.5, 14.5, 21.5, 13.3, 24.6, 22.5, 16.5, 13.5, 16.6, 13.1, 28.0, 19.3, 28.3, 15.7, 10.3],
  none:  [6.3, 23.2, 10.6, 5.2, 21.0, 12.2, 10.4, 17.0, 25.6, 22.7, 61.2, 19.9, 36.3, 23.1, 38.6, 42.1],
};

// Overindex markers (X) — segment indices where overindexed
const RELIGION_OVERINDEX = {
  wEvan: [3,6],        // WE, PFF
  bProt: [11],         // FJP
  wMain: [1],          // CEC
  cath:  [2,4,5,7,8,9],// TC, PP, HF, HHN, MFL, VS
  jew:   [],
  other: [0,13],       // TSP, HAD
  none:  [10,12,14,15],// UCP, HCP, HCI, GHI
};

// ─── PRE/POST DATA ───
const PREPOST = {
  TSP:{rank:[43.0,40.0],att1:[67.0,63.0],att2:[55.0,53.0],fav:[49.0,60.0]},
  CEC:{rank:[32.0,55.0],att1:[77.0,69.0],att2:[57.0,62.0],fav:[28.0,58.0]},
  TC:{rank:[37.0,52.0],att1:[74.0,71.0],att2:[68.0,70.0],fav:[58.0,77.0]},
  WE:{rank:[23.0,49.0],att1:[71.0,68.0],att2:[54.0,62.0],fav:[31.0,46.0]},
  PP:{rank:[36.0,53.0],att1:[55.0,62.0],att2:[48.0,55.0],fav:[21.0,51.0]},
  HF:{rank:[28.0,25.0],att1:[58.0,58.0],att2:[50.0,53.0],fav:[56.0,56.0]},
  PFF:{rank:[24.0,32.0],att1:[49.0,60.0],att2:[42.0,44.0],fav:[29.0,32.0]},
  HHN:{rank:[35.0,48.0],att1:[74.0,62.0],att2:[68.0,66.0],fav:[60.0,83.0]},
  MFL:{rank:[25.0,51.0],att1:[74.0,72.0],att2:[57.0,63.0],fav:[43.0,61.0]},
  VS:{rank:[24.0,36.0],att1:[56.0,54.0],att2:[44.0,46.0],fav:[4.0,13.0]},
  UCP:{rank:[43.0,60.0],att1:[57.0,55.0],att2:[56.0,57.0],fav:[30.0,48.0]},
  FJP:{rank:[54.0,74.0],att1:[62.0,62.0],att2:[53.0,51.0],fav:[31.0,52.0]},
  HCP:{rank:[46.0,66.0],att1:[57.0,53.0],att2:[38.0,54.0],fav:[39.0,45.0]},
  HAD:{rank:[49.0,54.0],att1:[54.0,59.0],att2:[52.0,53.0],fav:[51.0,60.0]},
  HCI:{rank:[48.0,50.0],att1:[50.0,63.0],att2:[53.0,57.0],fav:[54.0,67.0]},
  GHI:{rank:[53.0,66.0],att1:[53.0,55.0],att2:[47.0,52.0],fav:[31.0,48.0]},
};

// ─── VECTOR DATA ───
const GOP_VECTORS = {
  TSP: { trust:0.37, science:0.23, autonomy:-0.20, markets:-0.11 },
  CEC: { trust:0.24, science:0.26, autonomy:-0.30, markets:-0.01 },
  TC:  { trust:0.42, science:0.21, autonomy:-0.21, markets:0.29 },
  WE:  { trust:-0.02, science:-0.22, autonomy:0.16, markets:0.24 },
  PP:  { trust:-0.19, science:0.23, autonomy:-0.17, markets:-0.36 },
  HF:  { trust:0.04, science:0.29, autonomy:-0.29, markets:-0.34 },
  PFF: { trust:-0.43, science:-0.43, autonomy:0.41, markets:0.09 },
  HHN: { trust:-0.07, science:0.03, autonomy:-0.03, markets:-0.09 },
  MFL: { trust:-0.20, science:-0.06, autonomy:0.09, markets:-0.12 },
  VS:  { trust:-0.64, science:-0.46, autonomy:0.36, markets:-0.19 },
};
const DEM_VECTORS = {
  UCP: { reform:0.70, equity:0.46, domestic:-0.19, private:-0.53 },
  FJP: { reform:0.06, equity:0.31, domestic:0.16, private:-0.02 },
  HCP: { reform:-0.37, equity:-0.29, domestic:0.33, private:-0.12 },
  GHI: { reform:0.32, equity:0.22, domestic:-0.46, private:0.14 },
  HAD: { reform:-0.24, equity:-0.43, domestic:0.31, private:0.33 },
  HCI: { reform:-0.77, equity:-0.52, domestic:-0.01, private:0.40 },
};
const GOP_AXES = [
  { key:"trust",    pos:"Trust",    neg:"Cynicism" },
  { key:"science",  pos:"Science",  neg:"Purity" },
  { key:"autonomy", pos:"Autonomy", neg:"Public Health" },
  { key:"markets",  pos:"Markets",  neg:"Econ. Populism" },
];
const DEM_AXES = [
  { key:"reform",   pos:"Reform",   neg:"Status Quo" },
  { key:"equity",   pos:"Justice",  neg:"Individualism" },
  { key:"domestic", pos:"Leader",   neg:"Global Focus" },
  { key:"private",  pos:"Industry", neg:"Public Sector" },
];

// ─── IDEOLOGY DATA ───
const IDEOLOGY_GROUPS = [
  { label:"MARKETS", color:"#34d399", dims:[
    { key:"regulation", label:"Regulation",   lo:"Necessary",       hi:"Harmful" },
    { key:"sizeofgovt", label:"Size of Govt", lo:"Do more",         hi:"Spends too much" },
    { key:"profit",     label:"Profit",       lo:"Too much profit", hi:"Fair profit" },
  ]},
  { label:"MFA", color:"#f59e0b", dims:[
    { key:"mfa", label:"Health Care", lo:"Right / public system", hi:"Private market" },
  ]},
  { label:"PLANET", color:"#60a5fa", dims:[
    { key:"enviro",  label:"Environment",    lo:"Protect",        hi:"Gone too far" },
    { key:"climate", label:"Climate Change", lo:"Serious threat", hi:"Overblown" },
  ]},
  { label:"MORALITY", color:"#c084fc", dims:[
    { key:"homosexuals", label:"Homosexuality",   lo:"Acceptance",  hi:"Discouragement" },
    { key:"familystruc", label:"Family Structure", lo:"Diversity",   hi:"Traditional" },
    { key:"abortion",    label:"Abortion",         lo:"Pro-choice",  hi:"Pro-life" },
    { key:"religion",    label:"Religion",         lo:"Without God", hi:"Requires God" },
  ]},
  { label:"POPULISM", color:"#fb7185", dims:[
    { key:"immigration", label:"Immigration", lo:"Strengthens",     hi:"Threatens" },
    { key:"trade",       label:"Trade",       lo:"Free trade",      hi:"Protectionism" },
    { key:"globalism",   label:"Globalism",   lo:"Global leader",   hi:"America First" },
    { key:"patriotism",  label:"Patriotism",  lo:"Not proud",       hi:"Proud" },
    { key:"authority",   label:"Authority",   lo:"Strong measures", hi:"Trust system" },
  ]},
];
const IDEOLOGY_DATA = {
  regulation:  [4.76,4.78,5.28,5.34,4.49,4.08,4.91,4.73,5.26,4.67, 3.49,3.77,4.02,3.93,4.02,3.30],
  sizeofgovt:  [4.17,4.42,5.00,5.01,3.66,3.88,4.53,4.16,4.20,4.09, 2.39,3.17,3.15,3.31,4.02,2.66],
  profit:      [4.31,4.40,4.38,4.15,3.74,4.25,3.65,3.96,4.12,3.80, 3.29,3.62,3.53,3.94,3.84,3.53],
  mfa:         [3.98,4.26,4.42,4.54,3.81,3.40,4.56,4.01,4.06,4.47, 2.26,3.21,3.04,3.29,3.09,2.48],
  enviro:      [4.60,4.71,4.76,5.16,4.24,3.81,4.65,4.52,4.38,4.76, 2.48,3.29,2.85,3.19,2.86,2.28],
  climate:     [5.00,5.29,5.31,5.58,4.69,4.07,4.89,4.56,4.99,4.76, 3.01,3.73,3.97,4.17,3.99,3.49],
  homosexuals: [4.77,4.69,5.33,5.48,4.22,4.27,4.96,4.16,4.23,4.56, 3.00,3.70,3.59,4.35,3.77,2.84],
  familystruc: [4.87,3.43,5.01,5.59,3.75,4.04,4.85,4.54,4.04,4.19, 2.41,3.31,3.12,3.73,3.03,2.23],
  abortion:    [4.42,4.59,4.84,5.05,4.84,4.23,5.14,4.38,4.89,4.69, 2.60,3.07,3.66,3.73,3.39,2.51],
  religion:    [4.59,4.54,4.77,4.31,4.19,3.66,4.26,4.41,4.35,3.73, 3.07,4.17,3.39,3.65,3.14,2.80],
  immigration: [4.95,4.95,5.05,5.30,4.55,4.37,4.88,4.39,5.06,5.22, 2.48,3.14,3.39,3.61,3.43,2.68],
  trade:       [4.71,5.07,4.74,4.94,4.52,4.56,5.05,4.77,4.87,4.97, 3.15,3.86,4.21,4.17,3.53,2.60],
  globalism:   [5.29,5.30,5.45,5.34,4.65,4.35,4.90,5.04,4.92,5.21, 3.24,3.73,4.31,4.17,4.94,3.75],
  patriotism:  [4.48,4.31,4.83,4.62,4.30,3.82,4.45,4.21,4.26,4.35, 3.64,4.10,4.34,4.11,4.31,3.90],
  authority:   [4.75,3.40,4.58,4.95,3.88,3.78,4.82,4.41,3.70,3.83, 2.72,4.11,3.17,3.97,2.93,2.61],
};

// ─── TIER & COLOR CONSTANTS ───
const TIER_BG = {1:"#064e3b",2:"#854d0e",3:"#991b1b"};
const TIER_TEXT = {1:"#6ee7b7",2:"#fde047",3:"#fca5a5"};
const TIER_ACCENT = {1:"#34d399",2:"#eab308",3:"#ef4444"};
const TIER_LABELS = {1:"TIER 1",2:"TIER 2",3:"TIER 3"};
function getTierNum(r){return r>=1.07?1:r>=1.00?2:3}

// Color palette
const C = {
  bg:"#080c16", card:"#111620", border:"#1c2433",
  text1:"#dce4ed", text2:"#7b8da3", text3:"#3e4f63",
  accent:"#5b93c7", accentLight:"#7eb3e0",
  ring1:"#5b93c7", ring2:"#1c2433",
  mapActive:"#5b93c7", mapActiveBorder:"#7eb3e0",
  mapIdle:"#151c28", mapIdleBorder:"#222d3d",
};

// ─── US STATE PATHS for geography ───
const STATE_PATHS = {
  "Pacific":[
    "M 78,11 L 78,8 82,7 90,8 96,8 100,11 100,27 93,27 91,22 85,19 80,18 78,15 Z",
    "M 78,18 L 85,19 91,22 93,27 100,27 100,42 82,42 78,35 Z",
    "M 78,35 L 82,42 100,42 100,50 98,58 93,65 88,72 83,75 80,70 78,60 76,50 Z",
    "M 20,75 L 30,72 42,74 48,78 42,82 30,82 22,80 Z",
    "M 55,80 L 58,78 62,79 64,82 60,83 56,82 Z",
  ],
  "Mountain":[
    "M 100,8 L 130,8 148,10 148,25 100,25 Z",
    "M 100,25 L 100,11 96,8 100,25 108,42 100,42 Z",
    "M 108,25 L 148,25 148,40 108,40 Z",
    "M 100,42 L 108,42 108,60 100,65 98,58 100,50 Z",
    "M 108,42 L 128,42 128,60 108,60 Z",
    "M 128,42 L 160,42 160,58 128,58 Z",
    "M 108,60 L 128,60 128,78 108,78 105,72 Z",
    "M 128,60 L 155,60 155,78 128,78 Z",
  ],
  "West North Central":[
    "M 148,10 L 182,10 182,22 148,22 Z",
    "M 148,22 L 182,22 182,35 148,35 Z",
    "M 148,35 L 182,35 185,42 160,42 148,40 Z",
    "M 160,42 L 185,42 185,58 160,58 Z",
    "M 182,8 L 200,8 200,28 182,28 182,10 Z",
    "M 182,28 L 200,28 205,35 200,42 185,42 182,35 Z",
    "M 185,42 L 200,42 210,42 215,48 210,58 200,60 185,58 Z",
  ],
  "East North Central":[
    "M 200,8 L 218,10 222,22 215,28 200,28 Z",
    "M 218,8 L 235,10 240,18 238,28 228,22 222,22 218,10 Z",
    "M 200,28 L 215,28 215,48 210,50 200,42 Z",
    "M 215,28 L 228,28 228,48 215,48 Z",
    "M 228,28 L 245,25 248,38 240,48 228,48 Z",
  ],
  "West South Central":[
    "M 185,58 L 200,60 200,70 185,70 Z",
    "M 185,70 L 200,70 202,78 195,82 185,80 Z",
    "M 155,58 L 185,58 185,68 165,68 155,65 Z",
    "M 128,78 L 155,78 155,65 165,68 185,68 185,80 180,90 170,95 155,95 140,90 130,85 Z",
  ],
  "East South Central":[
    "M 210,42 L 215,48 228,48 240,48 248,42 252,45 245,50 225,52 210,52 Z",
    "M 210,52 L 225,52 245,50 255,52 255,58 210,58 Z",
    "M 200,60 L 210,58 210,75 202,78 200,70 Z",
    "M 210,58 L 225,58 228,75 220,78 210,75 Z",
  ],
  "South Atlantic":[
    "M 262,38 L 265,36 266,40 263,42 Z",
    "M 252,36 L 262,34 265,36 262,38 258,40 252,40 Z",
    "M 240,42 L 255,40 265,42 268,45 258,48 240,48 Z",
    "M 240,38 L 248,38 252,42 248,48 240,48 240,42 Z",
    "M 240,48 L 258,48 270,50 275,52 265,55 240,55 Z",
    "M 240,55 L 258,55 262,60 250,65 240,62 Z",
    "M 225,58 L 240,58 240,62 250,65 245,75 228,75 Z",
    "M 228,75 L 245,75 252,78 258,85 255,95 248,98 240,95 235,85 228,80 Z",
    "M 258,39 L 260,38 260,40 258,41 Z",
  ],
  "Mid Atlantic":[
    "M 245,15 L 265,12 275,15 272,22 265,28 255,28 248,25 Z",
    "M 265,28 L 270,26 272,32 268,36 265,34 Z",
    "M 240,25 L 255,25 265,28 265,34 252,36 240,35 Z",
  ],
  "New England":[
    "M 275,2 L 282,5 285,12 280,15 275,12 272,8 Z",
    "M 268,10 L 272,8 275,12 275,18 270,18 Z",
    "M 275,12 L 278,12 278,20 275,22 272,18 275,18 Z",
    "M 272,22 L 282,20 285,22 280,24 272,24 Z",
    "M 280,24 L 283,23 284,26 281,26 Z",
    "M 272,24 L 280,24 280,28 272,28 Z",
  ],
};
const ALL_STATES = Object.entries(STATE_PATHS).flatMap(([division, paths]) =>
  paths.map(d => ({ d, division }))
);

// ════════════════════════════════════════════════════════════════
// SHARED SMALL COMPONENTS
// ════════════════════════════════════════════════════════════════

function MiniDonut({value,size=44,color="#3b82f6",bg="#1e293b",strokeW=4}){
  const r=(size-strokeW)/2, c=2*Math.PI*r, o=c*(1-value/100);
  return(
    <svg width={size} height={size} style={{transform:"rotate(-90deg)"}}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={bg} strokeWidth={strokeW}/>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={strokeW}
        strokeDasharray={c} strokeDashoffset={o} strokeLinecap="round" style={{transition:"stroke-dashoffset 0.6s"}}/>
      <text x={size/2} y={size/2} textAnchor="middle" dominantBaseline="central" fill="#e2e8f0"
        fontSize={size<36?8:10} fontWeight={700} fontFamily="'Nunito',sans-serif"
        style={{transform:"rotate(90deg)",transformOrigin:"center"}}>{value}%</text>
    </svg>
  );
}

function Donut({ value, label, subLabel, size = 88, strokeW = 9 }) {
  const r = (size - strokeW) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - value / 100);
  return (
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center" }}>
      <div style={{ position:"relative", width:size, height:size }}>
        <svg width={size} height={size} style={{ transform:"rotate(-90deg)" }}>
          <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={C.ring2} strokeWidth={strokeW} />
          <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={C.ring1} strokeWidth={strokeW}
            strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round"
            style={{ transition:"stroke-dashoffset 0.6s" }} />
        </svg>
        <div style={{ position:"absolute", inset:0, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center" }}>
          <div style={{ fontSize:18, fontWeight:800, color:C.text1, fontFamily:"'Nunito',sans-serif", lineHeight:1 }}>{value}%</div>
        </div>
      </div>
      <div style={{ marginTop:6, textAlign:"center" }}>
        <div style={{ fontSize:9, fontWeight:700, color:C.accentLight, fontFamily:"'Nunito',sans-serif" }}>{label}</div>
        <div style={{ fontSize:7, color:C.text3, fontFamily:"'Nunito',sans-serif", marginTop:1 }}>{subLabel}</div>
      </div>
    </div>
  );
}

function SchemaBlock({label,text,color}){return(
  <div style={{display:"flex",gap:8,marginBottom:5}}>
    <div style={{width:3,background:color,borderRadius:2,flexShrink:0}}/>
    <div>
      <div style={{fontSize:8,fontWeight:700,color,fontFamily:"'Roboto Slab',serif",textTransform:"uppercase",letterSpacing:0.8,marginBottom:1}}>◆ {label}</div>
      <div style={{fontSize:10,color:"#94a3b8",lineHeight:1.5}}>{text}</div>
    </div>
  </div>
)}

function PrePostBar({pre,post,mw=75}){
  const d=post-pre;
  return(
    <div style={{display:"flex",flexDirection:"column",gap:2}}>
      {[{l:"PRE",v:pre,bc:"#475569",tc:"#94a3b8"},{l:"POST",v:post,bc:"#3b82f6",tc:"#e2e8f0"}].map((r,i)=>(
        <div key={i} style={{display:"flex",alignItems:"center",gap:5}}>
          <span style={{width:24,fontSize:8,color:i===0?"#64748b":"#60a5fa",textAlign:"right",fontFamily:"'Nunito',sans-serif"}}>{r.l}</span>
          <div style={{flex:1,height:11,background:"#1e293b",borderRadius:2}}>
            <div style={{width:`${(r.v/mw)*100}%`,height:"100%",background:r.bc,borderRadius:2,transition:"width 0.5s"}}/>
          </div>
          <span style={{width:34,fontSize:9,color:r.tc,fontFamily:"'Nunito',sans-serif",fontWeight:i===1?700:500}}>{r.v.toFixed(1)}</span>
        </div>
      ))}
      <div style={{textAlign:"right"}}>
        <span style={{fontSize:9,fontWeight:700,fontFamily:"'Nunito',sans-serif",color:d>0?"#34d399":d<0?"#f87171":"#64748b",padding:"1px 5px",borderRadius:6,background:d>0?"rgba(52,211,153,0.12)":d<0?"rgba(248,113,113,0.12)":"rgba(100,116,139,0.12)"}}>{d>0?"+":""}{d.toFixed(1)}</span>
      </div>
    </div>
  );
}
const PP_LABELS=[{key:"rank",label:"Industry Rank",sub:"Top-2 (1st/2nd)"},{key:"att1",label:"Domestic Mfg",sub:"Top-2 (6-7)"},{key:"att2",label:"Congress Support",sub:"Top-2 (6-7)"},{key:"fav",label:"Industry Fav",sub:"Top-4 (7-10)"}];

function TrustChart({pharma,corp,govt}){
  const max=7;const items=[{l:"Govt",v:govt,c:"#a78bfa"},{l:"Corp",v:corp,c:"#60a5fa"},{l:"Pharma",v:pharma,c:"#2dd4bf"}];
  return(<div style={{display:"flex",flexDirection:"column",gap:3}}>
    {items.map((it,i)=>(<div key={i} style={{display:"flex",alignItems:"center",gap:4}}>
      <span style={{width:34,fontSize:7,color:"#94a3b8",textAlign:"right",fontFamily:"'Nunito',sans-serif"}}>{it.l}</span>
      <div style={{flex:1,height:12,background:"#0f172a",borderRadius:3,position:"relative",overflow:"hidden"}}>
        <div style={{width:`${(it.v/max)*100}%`,height:"100%",background:it.c,borderRadius:3,opacity:0.85}}/>
        <div style={{position:"absolute",right:3,top:"50%",transform:"translateY(-50%)",fontSize:8,fontWeight:700,color:"#e2e8f0",fontFamily:"'Nunito',sans-serif"}}>{it.v.toFixed(1)}</div>
      </div>
    </div>))}
  </div>);
}

// ════════════════════════════════════════════════════════════════
// VECTOR RADAR (prominent, larger)
// ════════════════════════════════════════════════════════════════
function ProfileVectorRadar({ seg }) {
  const isGOP = seg.party === "GOP";
  const vectors = isGOP ? GOP_VECTORS[seg.code] : DEM_VECTORS[seg.code];
  const axes = isGOP ? GOP_AXES : DEM_AXES;
  if (!vectors) return null;

  const size = 260;
  const cx = size / 2, cy = size / 2, maxR = 90;
  const SCALE_MIN = -0.85, SCALE_MAX = 0.85, SCALE_RANGE = SCALE_MAX - SCALE_MIN;
  const valToR = (val) => ((val - SCALE_MIN) / SCALE_RANGE) * maxR;

  const partyColor = isGOP ? "#ef4444" : "#3b82f6";
  const fillColor = isGOP ? "rgba(239,68,68,0.22)" : "rgba(59,130,246,0.22)";
  const strokeColor = isGOP ? "#f87171" : "#60a5fa";
  const angles = [-Math.PI/2, 0, Math.PI/2, Math.PI];

  const getPoint = (angle, radius) => ({
    x: cx + Math.cos(angle) * radius,
    y: cy + Math.sin(angle) * radius,
  });

  const gridVals = [-0.6, -0.4, -0.2, 0, 0.2, 0.4, 0.6];
  const values = axes.map(a => vectors[a.key]);
  const polyPoints = values.map((v, i) => getPoint(angles[i], valToR(v)));
  const polyStr = polyPoints.map(p => `${p.x},${p.y}`).join(" ");
  const dots = values.map((v, i) => ({ ...getPoint(angles[i], valToR(v)), val: v }));

  return (
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center" }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ overflow:"visible" }}>
        {gridVals.map((gv, gi) => {
          const r = valToR(gv);
          const isZero = gv === 0;
          const isMajor = Math.abs(gv) === 0.4;
          return <circle key={gi} cx={cx} cy={cy} r={r} fill="none"
            stroke={isZero?"#475569":isMajor?"#1e293b":"#141a28"}
            strokeWidth={isZero?1.5:0.5}
            strokeDasharray={isZero?"none":isMajor?"3,3":"1,3"} />;
        })}
        <circle cx={cx} cy={cy} r={maxR} fill="none" stroke="#1e293b" strokeWidth={0.5} />
        {angles.map((a, i) => {
          const outer = getPoint(a, maxR);
          return <line key={i} x1={cx} y1={cy} x2={outer.x} y2={outer.y} stroke="#1e293b" strokeWidth={0.5} />;
        })}
        <polygon points={polyStr} fill={fillColor} stroke={strokeColor} strokeWidth={2.5} strokeLinejoin="round" />
        {dots.map((d, i) => (
          <g key={i}>
            <circle cx={d.x} cy={d.y} r={5} fill={strokeColor} stroke="#0a0e1a" strokeWidth={2} />
            <text
              x={d.x + (i===1?12:i===3?-12:0)}
              y={d.y + (i===0?-11:i===2?15:0)}
              textAnchor={i===1?"start":i===3?"end":"middle"}
              dominantBaseline={i===0?"auto":i===2?"hanging":"central"}
              fontSize={10} fontWeight={700} fill={strokeColor} fontFamily="'Nunito',sans-serif"
            >{d.val>0?"+":""}{d.val.toFixed(2)}</text>
          </g>
        ))}
        {axes.map((ax, i) => {
          const labelR = maxR + 24;
          const p = getPoint(angles[i], labelR);
          const anchor = i===1?"start":i===3?"end":"middle";
          const dy = i===0?-5:i===2?7:0;
          return (
            <g key={`label-${i}`}>
              <text x={p.x} y={p.y+dy} textAnchor={anchor} dominantBaseline="central"
                fontSize={9} fontWeight={700} fill="#e2e8f0" fontFamily="'Nunito',sans-serif" letterSpacing={0.3}>
                {ax.pos.toUpperCase()}
              </text>
              <text x={p.x} y={p.y+dy+11} textAnchor={anchor} dominantBaseline="central"
                fontSize={7} fontWeight={500} fill="#64748b" fontFamily="'Nunito',sans-serif">
                ← {ax.neg}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

// Diverging bar detail for vectors
function VectorBars({ seg }) {
  const isGOP = seg.party === "GOP";
  const vectors = isGOP ? GOP_VECTORS[seg.code] : DEM_VECTORS[seg.code];
  const axes = isGOP ? GOP_AXES : DEM_AXES;
  if (!vectors) return null;
  const barColor = isGOP ? "#f87171" : "#60a5fa";
  const barBg = "#111827";

  return (
    <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
      {axes.map((ax, i) => {
        const val = vectors[ax.key];
        const isPos = val >= 0;
        const absPct = Math.min(Math.abs(val) / 0.85 * 100, 100);
        return (
          <div key={ax.key}>
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:2 }}>
              <span style={{ fontSize:8, color:!isPos?barColor:"#475569", fontWeight:!isPos?700:400, fontFamily:"'Nunito',sans-serif" }}>← {ax.neg}</span>
              <span style={{ fontSize:8, color:isPos?barColor:"#475569", fontWeight:isPos?700:400, fontFamily:"'Nunito',sans-serif" }}>{ax.pos} →</span>
            </div>
            <div style={{ display:"flex", alignItems:"center", gap:0 }}>
              <div style={{ flex:1, height:22, background:barBg, borderRadius:"4px 0 0 4px", position:"relative", overflow:"hidden" }}>
                {!isPos && <div style={{ position:"absolute", right:0, top:0, height:"100%", width:`${absPct}%`, background:barColor, borderRadius:"4px 0 0 4px", opacity:0.7, transition:"width 0.5s" }} />}
                {!isPos && <div style={{ position:"absolute", right:6, top:"50%", transform:"translateY(-50%)", fontSize:11, fontWeight:800, color:"#fff", fontFamily:"'Nunito',sans-serif" }}>{val.toFixed(2)}</div>}
              </div>
              <div style={{ width:2, height:28, background:"#475569", flexShrink:0, zIndex:2 }} />
              <div style={{ flex:1, height:22, background:barBg, borderRadius:"0 4px 4px 0", position:"relative", overflow:"hidden" }}>
                {isPos && <div style={{ position:"absolute", left:0, top:0, height:"100%", width:`${absPct}%`, background:barColor, borderRadius:"0 4px 4px 0", opacity:0.7, transition:"width 0.5s" }} />}
                {isPos && <div style={{ position:"absolute", left:6, top:"50%", transform:"translateY(-50%)", fontSize:11, fontWeight:800, color:"#fff", fontFamily:"'Nunito',sans-serif" }}>+{val.toFixed(2)}</div>}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ════════════════════════════════════════════════════════════════
// GEOGRAPHY MAP (from demo-panels)
// ════════════════════════════════════════════════════════════════
function CensusDivisionMap({ division, pct }) {
  const [hover, setHover] = useState(null);
  const centers = {
    "Pacific":[88,45],"Mountain":[128,45],"West North Central":[185,30],
    "East North Central":[222,35],"West South Central":[165,78],
    "East South Central":[225,60],"South Atlantic":[250,60],
    "Mid Atlantic":[258,28],"New England":[278,18],
  };
  return (
    <div>
      <svg viewBox="10 -2 290 108" width="100%" style={{ maxHeight:160 }}>
        <rect x="10" y="-2" width="290" height="108" fill={C.bg} rx="4" />
        {ALL_STATES.map((state, i) => {
          const isActive = state.division === division;
          const isHov = hover === state.division && !isActive;
          return <path key={i} d={state.d}
            fill={isActive?C.mapActive:isHov?"#2a4a6a":C.mapIdle}
            stroke={isActive?C.mapActiveBorder:C.mapIdleBorder}
            strokeWidth={isActive?1.2:0.4}
            opacity={isActive?1:isHov?0.8:0.5}
            style={{ transition:"all 0.3s", cursor:"pointer" }}
            onMouseEnter={()=>setHover(state.division)}
            onMouseLeave={()=>setHover(null)} />;
        })}
        {(() => {
          const [cx, cy] = centers[division] || [150, 50];
          return <g>
            <rect x={cx-18} y={cy-8} width={36} height={16} rx={3} fill={C.accent} fillOpacity={0.95} stroke={C.accentLight} strokeWidth={0.5} />
            <text x={cx} y={cy+1} textAnchor="middle" dominantBaseline="central" fontSize={9} fontWeight={800} fill="#fff" fontFamily="'Nunito',sans-serif">{pct}</text>
          </g>;
        })()}
      </svg>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginTop:6 }}>
        <div style={{ fontSize:11, fontWeight:700, color:C.accentLight, fontFamily:"'Nunito',sans-serif" }}>{division}</div>
        <div style={{ display:"flex", alignItems:"center", gap:8 }}>
          <div style={{ display:"flex", alignItems:"center", gap:3 }}>
            <div style={{ width:8, height:8, borderRadius:2, background:C.mapActive, border:`1px solid ${C.mapActiveBorder}` }} />
            <span style={{ fontSize:7, color:C.text2, fontFamily:"'Nunito',sans-serif" }}>Dominant</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════
// DEMOGRAPHICS TAB
// ════════════════════════════════════════════════════════════════
function DemographicsPanel({ seg }) {
  const segIdx = seg.id - 1;
  const male = parseInt(seg.demo.male) || 50;
  const nw = parseInt(seg.demo.nonwhite) || 0;
  const white = 100 - nw;
  const pp = PREPOST[seg.code];

  // Religion data for this segment — find the max
  const relData = RELIGION_CATS.map(cat => ({
    label: cat.label,
    value: RELIGION_DATA[cat.key][segIdx],
    overindex: (RELIGION_OVERINDEX[cat.key] || []).includes(segIdx),
  }));
  const maxRel = Math.max(...relData.map(r => r.value));

  return (
    <div style={{ animation:"fadeIn 0.25s ease" }}>
      {/* Row 1: Core Demo + Geography */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:12 }}>
        {/* Core Demographics */}
        <div style={{ background:C.card, borderRadius:8, padding:18, border:`1px solid ${C.border}` }}>
          <div style={{ fontSize:9, fontWeight:700, color:C.text2, fontFamily:"'Roboto Slab',serif", textTransform:"uppercase", letterSpacing:2, marginBottom:16 }}>CORE DEMOGRAPHICS</div>
          <div style={{ display:"flex", justifyContent:"center", gap:32, marginBottom:18, paddingBottom:16, borderBottom:`1px solid ${C.border}` }}>
            <Donut value={male} label="Male" subLabel={`${100-male}% Female`} />
            <Donut value={white} label="White" subLabel={`${nw}% Nonwhite`} />
          </div>
          <div style={{ display:"flex", gap:0 }}>
            {[
              { label:"MEDIAN AGE", value:seg.demo.medAge },
              { label:"MEAN HHI", value:seg.demo.hhi },
              { label:"COLLEGE +", value:seg.demo.college },
            ].map((s, i) => (
              <div key={i} style={{ flex:1, textAlign:"center", borderRight:i<2?`1px solid ${C.border}`:"none", padding:"4px 0" }}>
                <div style={{ fontSize:20, fontWeight:800, color:C.text1, fontFamily:"'Nunito',sans-serif", lineHeight:1 }}>{s.value}</div>
                <div style={{ fontSize:7, color:C.text3, fontFamily:"'Nunito',sans-serif", textTransform:"uppercase", letterSpacing:1, marginTop:5 }}>{s.label}</div>
              </div>
            ))}
          </div>
          {/* M4A / Vax Avoid */}
          <div style={{ display:"flex", gap:16, marginTop:12, paddingTop:12, borderTop:`1px solid ${C.border}` }}>
            <div style={{ textAlign:"center", flex:1 }}>
              <div style={{ fontSize:6, color:"#475569", fontFamily:"'Nunito',sans-serif", marginBottom:2 }}>SUPPORT M4A</div>
              <div style={{ fontSize:18, fontWeight:800, color:"#94a3b8", fontFamily:"'Nunito',sans-serif" }}>{seg.demo.m4a}</div>
            </div>
            <div style={{ textAlign:"center", flex:1 }}>
              <div style={{ fontSize:6, color:"#475569", fontFamily:"'Nunito',sans-serif", marginBottom:2 }}>VAX AVOIDANT</div>
              <div style={{ fontSize:18, fontWeight:800, color:parseInt(seg.demo.vaxAvoid)>=30?"#f87171":"#94a3b8", fontFamily:"'Nunito',sans-serif" }}>{seg.demo.vaxAvoid}</div>
            </div>
          </div>
        </div>

        {/* Geography */}
        <div style={{ background:C.card, borderRadius:8, padding:18, border:`1px solid ${C.border}` }}>
          <div style={{ fontSize:9, fontWeight:700, color:C.text2, fontFamily:"'Roboto Slab',serif", textTransform:"uppercase", letterSpacing:2, marginBottom:16 }}>GEOGRAPHY</div>
          <CensusDivisionMap division={seg.demo.cenDiv} pct={seg.demo.cenPct} />
          <div style={{ marginTop:14, paddingTop:12, borderTop:`1px solid ${C.border}`, display:"flex", alignItems:"center", gap:14 }}>
            <div style={{ fontSize:24, fontWeight:800, color:C.text1, fontFamily:"'Nunito',sans-serif", minWidth:52, textAlign:"center" }}>{seg.demo.rural}</div>
            <div>
              <div style={{ fontSize:9, fontWeight:700, color:C.text1, fontFamily:"'Nunito',sans-serif" }}>Rural</div>
              <div style={{ fontSize:8, color:C.text3, fontFamily:"'Nunito',sans-serif" }}>Share residing in rural areas</div>
            </div>
          </div>
        </div>
      </div>

      {/* Row 2: Military / Union / Religion */}
      <div style={{ display:"grid", gridTemplateColumns:"200px 200px 1fr", gap:12, marginBottom:12 }}>
        {/* Military */}
        <div style={{ background:C.card, borderRadius:8, padding:16, border:`1px solid ${C.border}` }}>
          <div style={{ fontSize:9, fontWeight:700, color:C.text2, fontFamily:"'Roboto Slab',serif", textTransform:"uppercase", letterSpacing:2, marginBottom:12 }}>MILITARY</div>
          <div style={{ textAlign:"center" }}>
            <div style={{ fontSize:32, fontWeight:800, color:C.text1, fontFamily:"'Nunito',sans-serif" }}>
              {Math.round(MILITARY[segIdx])}%
            </div>
            <div style={{ fontSize:8, color:C.text3, fontFamily:"'Nunito',sans-serif", marginTop:4 }}>Active duty or veteran</div>
          </div>
          <div style={{ marginTop:10, paddingTop:8, borderTop:`1px solid ${C.border}` }}>
            <div style={{ height:6, background:"#0f172a", borderRadius:3, overflow:"hidden" }}>
              <div style={{ width:`${(MILITARY[segIdx]/20)*100}%`, height:"100%", background:"#5b93c7", borderRadius:3, transition:"width 0.5s" }} />
            </div>
            <div style={{ display:"flex", justifyContent:"space-between", fontSize:6, color:C.text3, marginTop:3, fontFamily:"'Nunito',sans-serif" }}>
              <span>0%</span><span>Pop avg ~9%</span><span>20%</span>
            </div>
          </div>
        </div>

        {/* Union */}
        <div style={{ background:C.card, borderRadius:8, padding:16, border:`1px solid ${C.border}` }}>
          <div style={{ fontSize:9, fontWeight:700, color:C.text2, fontFamily:"'Roboto Slab',serif", textTransform:"uppercase", letterSpacing:2, marginBottom:12 }}>UNION HOUSEHOLD</div>
          <div style={{ textAlign:"center" }}>
            <div style={{ fontSize:32, fontWeight:800, color:UNION_HH[segIdx]>=20?"#a78bfa":C.text1, fontFamily:"'Nunito',sans-serif" }}>
              {Math.round(UNION_HH[segIdx])}%
            </div>
            <div style={{ fontSize:8, color:C.text3, fontFamily:"'Nunito',sans-serif", marginTop:4 }}>Union household member</div>
          </div>
          <div style={{ marginTop:10, paddingTop:8, borderTop:`1px solid ${C.border}` }}>
            <div style={{ height:6, background:"#0f172a", borderRadius:3, overflow:"hidden" }}>
              <div style={{ width:`${(UNION_HH[segIdx]/30)*100}%`, height:"100%", background:UNION_HH[segIdx]>=20?"#a78bfa":"#5b93c7", borderRadius:3, transition:"width 0.5s" }} />
            </div>
            <div style={{ display:"flex", justifyContent:"space-between", fontSize:6, color:C.text3, marginTop:3, fontFamily:"'Nunito',sans-serif" }}>
              <span>0%</span><span>Pop avg ~16%</span><span>30%</span>
            </div>
          </div>
        </div>

        {/* Religion */}
        <div style={{ background:C.card, borderRadius:8, padding:16, border:`1px solid ${C.border}` }}>
          <div style={{ fontSize:9, fontWeight:700, color:C.text2, fontFamily:"'Roboto Slab',serif", textTransform:"uppercase", letterSpacing:2, marginBottom:12 }}>RELIGION</div>
          <div style={{ display:"flex", flexDirection:"column", gap:4 }}>
            {relData.map((r, i) => (
              <div key={i} style={{ display:"flex", alignItems:"center", gap:6 }}>
                <span style={{ width:90, fontSize:8, color:r.overindex?C.accentLight:C.text2, fontWeight:r.overindex?700:400, fontFamily:"'Nunito',sans-serif", textAlign:"right", flexShrink:0 }}>{r.label}</span>
                <div style={{ flex:1, height:14, background:"#0f172a", borderRadius:3, position:"relative", overflow:"hidden" }}>
                  <div style={{ width:`${(r.value/Math.max(maxRel,65))*100}%`, height:"100%", background:r.overindex?"#5b93c7":"#2a4a6a", borderRadius:3, transition:"width 0.5s", border:r.overindex?"1px solid #7eb3e0":"none" }} />
                </div>
                <span style={{ width:36, fontSize:9, fontWeight:r.overindex?800:500, color:r.overindex?"#7eb3e0":C.text2, fontFamily:"'Nunito',sans-serif", textAlign:"right" }}>
                  {r.value.toFixed(1)}%
                </span>
                {r.overindex && <span style={{ fontSize:7, fontWeight:800, color:"#fbbf24", fontFamily:"'Nunito',sans-serif" }}>↑</span>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════
// IDEOLOGY TAB (heatmap filtered for single segment, with all-seg context)
// ════════════════════════════════════════════════════════════════
function IdeologyPanel({ seg }) {
  const segIdx = seg.id - 1;
  const allDims = IDEOLOGY_GROUPS.flatMap(g => g.dims);
  const means = {};
  allDims.forEach(d => {
    const vals = IDEOLOGY_DATA[d.key];
    means[d.key] = vals.reduce((a,b)=>a+b,0)/vals.length;
  });

  function getColor(val){
    const t = Math.max(0,Math.min(1,(val-1.5)/5.0));
    if(t<0.35){ const s=t/0.35; return `rgba(59,130,246,${0.50-s*0.18})`; }
    else if(t<0.55){ const s=(t-0.35)/0.2; return `rgba(100,116,139,${0.08+s*0.04})`; }
    else { const s=(t-0.55)/0.45; return `rgba(239,68,68,${0.12+s*0.42})`; }
  }
  function getTC(val){ if(val>=5.3)return"#fecaca"; if(val>=4.8)return"#d1d5db"; if(val<=2.5)return"#bfdbfe"; if(val<=3.2)return"#c7d2db"; return"#8a95a5"; }

  // Show a single-column heatmap for this segment plus deviation from mean
  return (
    <div style={{ animation:"fadeIn 0.25s ease" }}>
      <div style={{ fontSize:11, color:"#94a3b8", marginBottom:12, lineHeight:1.5 }}>
        Segment means on 1–7 bipolar ideological scales. Deviation from the 16-segment mean shown alongside.
      </div>

      {/* Legend */}
      <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:14 }}>
        <div style={{ display:"flex", alignItems:"center", gap:0, borderRadius:4, overflow:"hidden" }}>
          {[2.0,2.5,3.0,3.5,4.0,4.5,5.0,5.5,6.0].map(v => (
            <div key={v} style={{ width:22, height:14, background:getColor(v), display:"flex", alignItems:"center", justifyContent:"center" }}>
              <span style={{ fontSize:6, color:getTC(v), fontWeight:600 }}>{v.toFixed(1)}</span>
            </div>
          ))}
        </div>
        <span style={{ fontSize:7, color:"#64748b", fontFamily:"'Nunito',sans-serif" }}>← Liberal pole · Conservative pole →</span>
      </div>

      <div style={{ background:C.card, borderRadius:8, border:`1px solid ${C.border}`, overflow:"hidden" }}>
        {IDEOLOGY_GROUPS.map((group, gi) => (
          <div key={group.label}>
            {group.dims.map((dim, di) => {
              const val = IDEOLOGY_DATA[dim.key][segIdx];
              const mean = means[dim.key];
              const dev = val - mean;
              return (
                <div key={dim.key} style={{
                  display:"grid", gridTemplateColumns:"36px 110px 80px 80px 1fr",
                  alignItems:"center", padding:"6px 8px",
                  borderBottom:`1px solid ${C.border}`,
                  background:di===0?`${group.color}08`:"transparent",
                }}>
                  {di===0 ? (
                    <div style={{ fontSize:7, fontWeight:700, color:group.color, fontFamily:"'Roboto Slab',serif", letterSpacing:1 }}>{group.label}</div>
                  ) : <div />}
                  <div style={{ fontSize:10, fontWeight:700, color:"#bfc8d4", letterSpacing:0.2 }}>{dim.label}</div>
                  <div>
                    <div style={{ fontSize:7, color:"#6b93c0", fontWeight:600 }}>{dim.lo}</div>
                    <div style={{ fontSize:7, color:"#c07b7b", fontWeight:600, marginTop:1 }}>{dim.hi}</div>
                  </div>
                  {/* Heatmap cell */}
                  <div style={{ display:"flex", justifyContent:"center" }}>
                    <div style={{
                      width:64, height:36, borderRadius:4, background:getColor(val),
                      display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center",
                    }}>
                      <div style={{ fontSize:14, fontWeight:700, color:getTC(val), lineHeight:1 }}>{val.toFixed(1)}</div>
                      <div style={{
                        fontSize:7, fontWeight:600, marginTop:1,
                        color:Math.abs(dev)>=0.7?(dev>0?"rgba(252,165,165,0.9)":"rgba(147,197,253,0.9)"):
                              Math.abs(dev)>=0.4?(dev>0?"rgba(252,165,165,0.6)":"rgba(147,197,253,0.6)"):"rgba(148,163,184,0.3)",
                      }}>{dev>0?"+":""}{dev.toFixed(1)}</div>
                    </div>
                  </div>
                  {/* Deviation bar */}
                  <div style={{ display:"flex", alignItems:"center", gap:6, paddingLeft:8 }}>
                    <div style={{ flex:1, height:12, display:"flex", alignItems:"center" }}>
                      <div style={{ flex:1, height:8, background:"#0f172a", borderRadius:3, position:"relative" }}>
                        {/* Center line */}
                        <div style={{ position:"absolute", left:"50%", top:-2, height:12, width:1, background:"#475569" }} />
                        {/* Dev bar */}
                        {dev !== 0 && (
                          <div style={{
                            position:"absolute",
                            left: dev<0 ? `${50 + (dev/2)*100}%` : "50%",
                            width: `${Math.abs(dev/2)*100}%`,
                            top:0, height:"100%",
                            background: dev>0 ? "rgba(239,68,68,0.5)" : "rgba(59,130,246,0.5)",
                            borderRadius:2,
                          }} />
                        )}
                      </div>
                    </div>
                    <span style={{ fontSize:8, fontWeight:700, color:dev>0?"#fca5a5":dev<0?"#93c5fd":"#64748b", fontFamily:"'Nunito',sans-serif", width:32, textAlign:"right" }}>
                      {dev>0?"+":""}{dev.toFixed(2)}
                    </span>
                  </div>
                </div>
              );
            })}
            {gi < IDEOLOGY_GROUPS.length - 1 && <div style={{ height:4, background:C.bg }} />}
          </div>
        ))}
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════
// MAIN PROFILE PAGE
// ════════════════════════════════════════════════════════════════
const PROFILE_TABS = [
  { id:"demo", label:"Demographics" },
  { id:"ideology", label:"Ideological Profile" },
];

export default function SegmentProfile() {
  const [segIdx, setSegIdx] = useState(0);
  const [profileTab, setProfileTab] = useState("demo");
  const seg = SEGMENTS[segIdx];
  const t = getTierNum(seg.roi);
  const tc = TIER_ACCENT[t];

  return (
    <div style={{ fontFamily:"'Nunito',-apple-system,sans-serif", background:"#080c16", color:"#e2e8f0", minHeight:"100vh", padding:"16px 14px" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800&family=Roboto:wght@400;500;700;800&family=Roboto+Slab:wght@400;500;600;700;800&display=swap');
        @keyframes fadeIn { from { opacity:0; transform:translateY(6px) } to { opacity:1; transform:translateY(0) } }
        * { font-variant-numeric: tabular-nums; }
      `}</style>

      <div style={{ maxWidth:1400, margin:"0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom:14 }}>
          <div style={{ fontFamily:"'Nunito',sans-serif", fontSize:9, letterSpacing:3, color:"#475569", marginBottom:3 }}>RESERVOIR HEALTH PRISM PULSE</div>
          <h1 style={{ fontFamily:"'Roboto',sans-serif", fontSize:22, fontWeight:800, color:"#f1f5f9", margin:0 }}>SEGMENT PROFILE</h1>
          <div style={{ fontFamily:"'Roboto',sans-serif", fontSize:13, fontWeight:600, color:"#a78bfa", marginTop:2 }}>16-SEGMENT BEHAVIORAL SEGMENTATION</div>
        </div>

        {/* Segment selector */}
        <div style={{ display:"flex", gap:3, marginBottom:14, flexWrap:"wrap", alignItems:"center" }}>
          <span style={{ fontSize:8, color:"#475569", fontFamily:"'Nunito',sans-serif", marginRight:4 }}>SEGMENT:</span>
          {SEGMENTS.map((s,i) => {
            const isSel = segIdx === i;
            const st = getTierNum(s.roi);
            return (
              <button key={s.id} onClick={()=>{setSegIdx(i);setProfileTab("demo")}}
                style={{
                  fontSize:8, padding:"3px 8px", borderRadius:3, cursor:"pointer",
                  border:isSel?`1px solid ${TIER_ACCENT[st]}`:"1px solid #1e293b",
                  background:isSel?(s.party==="GOP"?"#2a1015":"#0f1a2e"):"transparent",
                  color:s.party==="GOP"?"#fca5a5":"#93c5fd",
                  fontFamily:"'Nunito',sans-serif",
                  fontWeight:isSel?700:400, transition:"all 0.15s",
                }}>
                {s.code}
              </button>
            );
          })}
        </div>

        {/* ═══ PROFILE HEADER ═══ */}
        <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:14 }}>
          <div style={{ width:56, height:56, borderRadius:"50%", background:"#1e293b", border:`3px solid ${tc}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:16, fontWeight:700, color:tc, fontFamily:"'Nunito',sans-serif" }}>{seg.code.slice(0,2)}</div>
          <div>
            <div style={{ display:"flex", alignItems:"center", gap:6, flexWrap:"wrap" }}>
              <h3 style={{ fontFamily:"'Roboto',sans-serif", fontSize:18, color:"#f1f5f9", fontWeight:700, margin:0, textTransform:"uppercase" }}>{seg.name}</h3>
              <span style={{ fontSize:8, fontWeight:700, padding:"2px 6px", borderRadius:3, background:TIER_BG[t], color:TIER_TEXT[t], fontFamily:"'Nunito',sans-serif" }}>{TIER_LABELS[t]}</span>
              <span style={{ fontSize:8, padding:"2px 6px", borderRadius:3, background:seg.party==="GOP"?"#7f1d1d":"#1e3a5f", color:seg.party==="GOP"?"#fca5a5":"#93c5fd", fontFamily:"'Nunito',sans-serif", fontWeight:600 }}>{seg.party}</span>
              <span style={{ fontSize:8, padding:"2px 6px", borderRadius:3, background:"#1e293b", color:"#94a3b8", fontFamily:"'Nunito',sans-serif" }}>{seg.pop}% of electorate</span>
            </div>
          </div>
        </div>

        {/* Quote */}
        <div style={{ background:"#111827", borderRadius:6, padding:"10px 14px", borderLeft:`3px solid ${tc}`, marginBottom:14 }}>
          <div style={{ fontFamily:"'Nunito',sans-serif", fontSize:13, color:"#e2e8f0", fontStyle:"italic", lineHeight:1.55 }}>"{seg.persona.quote}"</div>
        </div>

        {/* ═══ MAIN LAYOUT: Vector Radar + Persona + ROI ═══ */}
        <div style={{ display:"grid", gridTemplateColumns:"320px 1fr 220px", gap:14, marginBottom:20 }}>
          {/* Vector Radar Column */}
          <div style={{ background:"#0a0e1a", borderRadius:10, border:`1px solid ${C.border}`, padding:"14px 10px 10px", display:"flex", flexDirection:"column", alignItems:"center" }}>
            <div style={{ fontSize:9, fontWeight:700, color:"#a78bfa", fontFamily:"'Roboto Slab',serif", textTransform:"uppercase", letterSpacing:2, marginBottom:8 }}>VECTOR FINGERPRINT</div>
            <ProfileVectorRadar seg={seg} />
            <div style={{ width:"100%", marginTop:8, paddingTop:8, borderTop:`1px solid ${C.border}` }}>
              <VectorBars seg={seg} />
            </div>
          </div>

          {/* Persona Narrative */}
          <div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"4px 16px" }}>
              <SchemaBlock label="What They Believe" text={seg.persona.believe} color="#60a5fa" />
              <SchemaBlock label="What They Want" text={seg.persona.want} color="#34d399" />
              <SchemaBlock label="What They Do" text={seg.persona.doWhat} color="#fbbf24" />
              <SchemaBlock label="Who They Are" text={seg.persona.whoAre} color="#a78bfa" />
            </div>
          </div>

          {/* ROI Panel */}
          <div style={{ background:"#111827", borderRadius:8, padding:12, border:"1px solid #1e293b" }}>
            <div style={{ fontSize:8, fontWeight:700, color:"#94a3b8", fontFamily:"'Roboto Slab',serif", textTransform:"uppercase", letterSpacing:1.5, textAlign:"center", marginBottom:6 }}>PRISM ROI</div>
            <div style={{ textAlign:"center", marginBottom:4 }}>
              <span style={{ fontSize:10, fontWeight:700, padding:"3px 14px", borderRadius:4, background:TIER_BG[t], color:TIER_TEXT[t], fontFamily:"'Nunito',sans-serif", letterSpacing:1.5 }}>{TIER_LABELS[t]}</span>
            </div>
            <div style={{ textAlign:"center", padding:"6px 0", borderBottom:"1px solid #1e293b", marginBottom:6 }}>
              <div style={{ fontSize:28, fontWeight:800, color:tc, fontFamily:"'Nunito',sans-serif" }}>{seg.roi.toFixed(2)}</div>
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
              <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                <MiniDonut value={seg.highRoi} size={36} color={tc} />
                <div><div style={{ fontSize:9, color:"#e2e8f0", fontWeight:600 }}>% High ROI</div><div style={{ fontSize:7, color:"#64748b" }}>High-return respondents</div></div>
              </div>
              <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                <MiniDonut value={seg.supporters} size={36} color="#3b82f6" />
                <div><div style={{ fontSize:9, color:"#e2e8f0", fontWeight:600 }}>% Supporters</div><div style={{ fontSize:7, color:"#64748b" }}>Base industry support</div></div>
              </div>
              <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                <MiniDonut value={seg.activation} size={36} color="#34d399" />
                <div><div style={{ fontSize:9, color:"#e2e8f0", fontWeight:600 }}>Activation</div><div style={{ fontSize:7, color:"#64748b" }}>Engagement probability</div></div>
              </div>
              <div style={{ display:"flex", alignItems:"center", gap:8, paddingTop:4, borderTop:"1px solid #1e293b" }}>
                <div style={{ width:36, textAlign:"center" }}><div style={{ fontSize:14, fontWeight:800, color:seg.influence>=10?"#fbbf24":"#64748b", fontFamily:"'Nunito',sans-serif" }}>{seg.influence}%</div></div>
                <div><div style={{ fontSize:9, color:"#e2e8f0", fontWeight:600 }}>Influence<sup style={{ fontSize:6 }}>360</sup></div></div>
              </div>
            </div>
          </div>
        </div>

        {/* ═══ TABBED SECTION ═══ */}
        <div style={{ display:"flex", gap:2, marginBottom:14, borderBottom:`1px solid ${C.border}`, paddingBottom:0 }}>
          {PROFILE_TABS.map(tab => (
            <button key={tab.id} onClick={()=>setProfileTab(tab.id)} style={{
              padding:"8px 18px", borderRadius:"6px 6px 0 0", border:"none", cursor:"pointer",
              fontSize:11, fontWeight:profileTab===tab.id?700:500, fontFamily:"'Roboto',sans-serif",
              background:profileTab===tab.id?C.card:"transparent",
              color:profileTab===tab.id?"#fff":"#7b8da3",
              borderBottom:profileTab===tab.id?`2px solid ${C.accent}`:"2px solid transparent",
              transition:"all .15s",
            }}>{tab.label}</button>
          ))}
        </div>

        {/* Tab Content */}
        {profileTab === "demo" && <DemographicsPanel seg={seg} />}
        {profileTab === "ideology" && <IdeologyPanel seg={seg} />}

        {/* Footer */}
        <div style={{ marginTop:16, padding:"8px 0", borderTop:"1px solid #1e293b", fontSize:8, color:"#475569", fontFamily:"'Nunito',sans-serif", display:"flex", justifyContent:"space-between" }}>
          <span>PRISM V3.1 · RESERVOIR COMMUNICATIONS GROUP · CONFIDENTIAL & PROPRIETARY</span>
          <span>16-SEGMENT BEHAVIORAL SEGMENTATION · PRISM PROFILE</span>
        </div>
      </div>
    </div>
  );
}
