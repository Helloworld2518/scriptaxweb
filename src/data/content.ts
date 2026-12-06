// Semua data di sini dummy. Ganti dengan data dari database/API Anda.
export interface Link { label: string; href: string }
export interface Article { slug: string; title: string; date: string; image: string; href: string }
export interface Service { title: string; text: string; href: string; image: string }
export interface Office { city: string; address: string }
export interface Expert { slug: string; name: string; role: string; founder?: boolean; image: string; bio: string }
export interface Audience {
  path: string; title: string; image: string; intro: string[]; clientCount: number;
  focus: string[]; method: string[]; expertSlugs: string[]; infographic: string;
  quote: { text: string; name: string; role: string };
}
export interface StaticPage { title: string; intro: string; sections: { heading: string; text: string }[]; list?: string[]; showClients?: boolean }

export const img = (seed: string, w = 768, h = 512) => `https://picsum.photos/seed/${seed}/${w}/${h}`;

export const mainNav: Link[] = [
  { label: "Insights", href: "/insights" },
  { label: "About us", href: "/about-us" },
  { label: "Our Method & Rates", href: "/our-method" },
  { label: "Our experts", href: "/experts" },
  { label: "Clients", href: "/clients" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export const audienceNav: Link[] = [
  { label: "Home", href: "/" },
  { label: "Multinationals & Corporates", href: "/multinationals-corporates" },
  { label: "Start-ups & Scale-ups", href: "/startups-scaleups" },
  { label: "MidCap & Family Owned Business", href: "/midcap-family-owned-business" },
  { label: "Private Clients", href: "/high-net-worth-individuals" },
  { label: "M&A", href: "/mergers-and-acquisitions" },
];

const mk = (slug: string, title: string, date: string): Article => ({ slug, title, date, href: `/insights/${slug}`, image: img(slug, 768, 576) });
export const articles: Article[] = [
  mk("overdrachtsbelasting-4brv-hvj", "Overdrachtsbelasting op aandelen in vastgoedlichamen na Nova Iberomoldes: Europese begrenzing van de Nederlandse Regeling?", "3 weeks ago"),
  mk("substance-or-involvement", "From Substance to Involvement: Lessons from Recent EU Dividend Withholding Tax Cases", "4 weeks ago"),
  mk("zakelijke-kosten-aftrekbaar", "Zakelijke vs. Niet-Zakelijke Kosten. Een Deep-Dive na “Ogér”.", "2 months ago"),
  mk("geruisloze-omzetting", "De Geruisloze Omzetting: van Uitvinding naar BV zonder Belastingheffing.", "3 months ago"),
  mk("dutch-budget-day-2026", "Dutch Budget Day 2026 in Plain English", "3 months ago"),
  mk("ma-essentials-transactiekosten", "M&A Essentials #3: Transactiekosten", "3 months ago"),
];

export const services: Service[] = [
  { title: "Startups & Scaleups", href: "/startups-scaleups", image: img("startups"), text: "Let us help you find the room in your cashflow for growth, and the leverage in your tax functions to optimize your company value." },
  { title: "Private clients", href: "/high-net-worth-individuals", image: img("private"), text: "Deep dive into your personal achievements and future plans with us. We’d love to help you design the landscape if you tell us what’s on your horizon." },
  { title: "Multinationals & Corporates", href: "/multinationals-corporates", image: img("corporates"), text: "Choose the boutique approach for your organization’s tax positions. Our experienced team promises you direct lines and refreshing advice." },
  { title: "MidCap & Family Owned Business", href: "/midcap-family-owned-business", image: img("family"), text: "Let’s join tables and talk taxes. With our positive and swift approach to tax services, we support your focus on all things else." },
  { title: "M&A", href: "/mergers-and-acquisitions", image: img("mna"), text: "In deals, tax is a driver, not an afterthought. We bring clarity, speed, and strategy to help you close with confidence." },
];

export const methodItems = [
  "Mergers and acquisitions",
  "Tax returns and consolidation",
  "Transfer pricing strategies and compliance",
  "Corporate structuring, restructuring or rationalization",
];

export const offices: Office[] = [
  { city: "Den Haag", address: "Grote Marktstraat 43, 2511 BH" },
  { city: "Maastricht", address: "Stationsplein 8-M, 6221 BT" },
  { city: "Amsterdam", address: "Roemer Visscherstraat 43-45, 1054 EW" },
];

export const experts: Expert[] = [
  { slug: "bas-jorissen", name: "Bas Jorissen", role: "Tax Partner", founder: true, image: img("bas", 768, 1024), bio: "Bas advises growth companies and their shareholders on structuring, incentives and international expansion." },
  { slug: "cees-jorissen", name: "Cees Jorissen", role: "Tax Partner", founder: true, image: img("cees", 768, 1024), bio: "Cees leads our corporate and M&A practice and is the first call for complex, time-sensitive tax questions." },
  { slug: "max-regtuit", name: "Max Regtuit", role: "Tax Manager", image: img("max", 768, 1024), bio: "Max supports owner-managed and family businesses with recurring taxation, returns and payroll tax." },
  { slug: "matthew-van-zijl", name: "Matthew van Zijl", role: "Tax Director", image: img("matthew", 768, 1024), bio: "Matthew guides private clients on wealth planning, succession and international lifestyles." },
  { slug: "pieter-van-tilburg", name: "Pieter van Tilburg", role: "Tax Director", image: img("pieter", 768, 1024), bio: "Pieter leads tax due diligence and deal structuring on both the buy and sell side." },
];

export const audiences: Audience[] = [
  {
    path: "/multinationals-corporates", title: "Multinationals & Corporates", image: img("corporates"), clientCount: 12,
    intro: [
      "Large organizations drive economies and innovation, which is why governments watch them closely. The tax rules around them are shaped by many legal systems, directives and treaties.",
      "That calls for careful steps, but it also creates real opportunities. Our corporate tax group knows Dutch and international taxation in outline and in detail.",
      "Together with our Compliance team we design your tax structure and translate it into an optimal positions report for the Tax Authorities. High quality, tailor-made services and efficient use of your time.",
    ],
    focus: ["Mergers and acquisitions", "Tax returns and consolidation", "Transfer pricing strategies and compliance", "Corporate structuring, restructuring or rationalization"],
    method: ["Inbound or outbound corporate structuring, restructuring or rationalization", "Mergers and acquisitions", "Tax returns and consolidation", "Transfer pricing strategies and compliance", "International trading taxes", "HR taxes and international mobility"],
    expertSlugs: ["bas-jorissen", "cees-jorissen"], infographic: img("info-corp", 900, 700),
    quote: { text: "We found a partner and a network for complex fiscal and legal matters, with the depth of expertise a global scale-up needs. Large-firm expertise with real dedication to clients like us.", name: "Sal Bosman & Daan Kuitenbrouwer", role: "Founders of DelfCircuits" },
  },
  {
    path: "/startups-scaleups", title: "Start-ups & Scale-ups", image: img("startups"), clientCount: 12,
    intro: [
      "Start-ups and scale-ups are valued for their role in innovation and jobs, and the Dutch government supports them, partly through taxes.",
      "We help you identify opportunities and prioritize what is urgent. The right incentives can lower your burn rate and extend your runway in the R&D phase, then reduce your effective tax rate once you are profitable.",
      "No aggressive tricks: we look for supporting regimes and a good balance between taxes and cashflow. We are a tax scale-up ourselves, so we know where to look.",
    ],
    focus: ["Tax-efficient structure for funding and IP development", "Securing grants, benefits and incentives", "Employee incentive plans and HR strategies", "Tax support for domestic or international expansion", "Business valuations", "Tax authority communications"],
    method: ["Strong, efficient structure for funding and IP", "Tax returns and consolidation", "Transfer pricing strategies and compliance", "Corporate structuring, restructuring or rationalization"],
    expertSlugs: ["bas-jorissen", "cees-jorissen"], infographic: img("info-start", 900, 700),
    quote: { text: "Clear, to-the-point advice with a point of view and direction we can use in practice. A pleasant team that thinks along, switches fast and is very skilled.", name: "Gert-Jan Strik", role: "ANP" },
  },
  {
    path: "/midcap-family-owned-business", title: "MidCap & Family Owned Business", image: img("family"), clientCount: 12,
    intro: [
      "An owner-run business is a matter of pride and loyalty, tightly knit with its owners, staff and their families. Taxes are an inextricable part of keeping it healthy.",
      "Our group helps you spot optimization opportunities and the events that trigger tax becoming payable, to preserve working capital and open new business opportunities.",
      "We help you quarterback your finance and tax functions, so your positions are covered daily and your interests are served in the event of scrutiny.",
    ],
    focus: ["Optimization of your recurrent taxation", "Tax returns and consolidation", "Support in investment rounds, acquisitions, expansions or rationalizations", "Corporate structuring for asset protection and ownership streamlining", "Payroll tax and international mobility support", "Transfer pricing and profit allocation strategies"],
    method: ["Optimization of your recurrent taxation", "Tax returns and consolidation", "Support in one-off or major events", "Payroll tax and international mobility support"],
    expertSlugs: ["max-regtuit", "cees-jorissen"], infographic: img("info-family", 900, 700),
    quote: { text: "After a few good chats we saw many things we could do better. A year later we run our company in a tax-smarter way, and Archipel is our go-to for complex issues.", name: "Wouter Vonk", role: "Founder of Bitgild" },
  },
  {
    path: "/high-net-worth-individuals", title: "Private clients", image: img("private"), clientCount: 12,
    intro: [
      "Your personal wealth was carefully built. It is up to you what purpose it serves. We help you establish your realm of possibilities and oversee what tax and law do.",
      "A long-term wealth plan is a blueprint for your financial future: comfortable returns, asset security, and confidence that family and passions are taken care of.",
      "We help you choose the tax regime that suits you and optimize transfers of assets, paired with well thought-out legal documentation. Come by for a cup of coffee.",
    ],
    focus: ["Designing a personal wealth and asset allocation plan", "Gift plans and multigenerational frameworks", "Real estate investments", "Tax elements of an international lifestyle", "Succession plans", "Support in investments and investment decisions"],
    method: ["Designing a wealth and asset location plan", "Implementing a gift plan or multigenerational framework", "Tax elements of an international lifestyle", "Support in investments and investment decisions"],
    expertSlugs: ["matthew-van-zijl"], infographic: img("info-private", 900, 700),
    quote: { text: "Professional, efficient and personal. Always thinking ten steps ahead, with full respect for the law. Traditional values, yet modern and progressive.", name: "Yenly Anbeek", role: "Founder of Mulan AG" },
  },
  {
    path: "/mergers-and-acquisitions", title: "Mergers & Acquisitions", image: img("mna", 768, 576), clientCount: 12,
    intro: [
      "In M&A, tax is not just a detail. It is a dealmaker. A proper assessment of tax risks gives comfort, and an overview of optimizations shows where the opportunities lie.",
      "We work fast but never cut corners: thorough, grounded and aligned with the pace of the deal. Pragmatic when it matters, firm when it counts.",
      "From LOI to closing we work closely with your team to keep things moving, sharp and on point.",
    ],
    focus: ["Structuring acquisitions and divestments", "Tax due diligence, buy and sell-side", "Tax-efficient holding and financing structures", "Management participation and earn-out mechanisms", "Post-deal reorganizations and carve-outs", "Anti-abuse rules and reporting requirements"],
    method: ["Optimizing your tax file ahead of an exit", "Upgrading your Tax Control Framework", "Establishing a valuation and rational bid and ask pricing", "Structuring your deal to optimize net results"],
    expertSlugs: ["pieter-van-tilburg", "cees-jorissen"], infographic: img("info-mna", 900, 700),
    quote: { text: "Pro-active, fast-paced and always up to date on new developments. Archipel is our go-to for complex issues, and fun folk to have a drink with too.", name: "Wouter Vonk", role: "Founder of Bitgild" },
  },
];

export const staticPages: Record<string, StaticPage> = {
  "about-us": { title: "About us", intro: "Your boutique tax firm, mixing industry best practices and resourceful experts with current day technologies.", sections: [
    { heading: "Who we are", text: "We are driven professionals who enjoy the field we chose: tax law. Taxes are meant to serve the greater good, and can guide and support building something great." },
    { heading: "What we do", text: "We help you prevent unwanted effects, oversee your obligations and seize the opportunities that tax law offers, so you can move forward." }] },
  "our-method": { title: "Our Method & Rates", intro: "Clear deliverables, fast-moving projects and a portal that makes everything transparent.", list: ["Intake and scoping", "Fixed-scope proposal within 24 hours", "Delivery through the MyArchipel portal", "Evaluation and follow-up"], sections: [
    { heading: "Rates", text: "Rates depend on the seniority of the team and the scope of the project. Ask for a non-binding offer and receive it within 24 hours." }] },
  clients: { title: "Clients", intro: "Multinationals, scale-ups, family businesses and private clients trust us with their tax positions.", showClients: true, sections: [] },
  careers: { title: "Careers at Archipel Tax Advice", intro: "Ready to start yours? We are always looking for driven tax professionals.", list: ["Tax Advisor – Den Haag", "Tax Manager – Amsterdam", "Junior Tax Consultant – Maastricht"], sections: [
    { heading: "Working at Archipel", text: "Direct lines, quick decisions and room to grow in a boutique setting." }] },
  vacancies: { title: "Vacancies", intro: "Open positions at our offices in Den Haag, Maastricht and Amsterdam.", list: ["Tax Advisor – Den Haag", "Tax Manager – Amsterdam", "Junior Tax Consultant – Maastricht"], sections: [] },
  "privacy-policy": { title: "Privacy Policy", intro: "How Archipel Tax Advice handles your personal data.", sections: [
    { heading: "Data we collect", text: "Placeholder text. Replace with your own privacy policy." }] },
  "algemene-voorwaarden": { title: "Algemene voorwaarden", intro: "General terms and conditions.", sections: [
    { heading: "Terms", text: "Placeholder text. Replace with your own terms and conditions." }] },
};

export const company = {
  name: "Archipel Tax Advice",
  phone: "+31 (0)85 40 10 580",
  email: "info@archipeltaxadvice.nl",
  socials: [
    { label: "Facebook", href: "https://www.facebook.com/ArchipelTaxAdvice/" },
    { label: "Instagram", href: "https://www.instagram.com/archipeltaxadvice/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/archipel-tax-advice/" },
  ] as Link[],
  legal: [
    { label: "Privacy Policy for Archipel Tax Advice", href: "/privacy-policy" },
    { label: "Algemene voorwaarden", href: "/algemene-voorwaarden" },
  ] as Link[],
};

export const images = {
  office: img("office", 768, 1024),
  team: img("team", 768, 576),
  method: img("infographic", 900, 700),
  award: img("award", 400, 90),
  alliance: img("alliance", 300, 90),
};
