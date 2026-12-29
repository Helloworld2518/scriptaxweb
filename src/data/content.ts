import mergersAcquisitions from "../assets/Mergers & Acquisitions.svg";
import midCapFamilyBusiness from "../assets/MidCap & Family Owned Business.svg";
import multinationalsCorporates from "../assets/Multinationals & Corporates.svg";
import privateClients from "../assets/Private clients.svg";
import startupsScaleups from "../assets/Startups and scaleups .svg";
import img7 from "../assets/7.svg";
import img8 from "../assets/8.svg";
import img10 from "../assets/10.svg";
import img13 from "../assets/13.svg";
import img16 from "../assets/16.svg";
import img17 from "../assets/17.svg";
import img19 from "../assets/19.svg";
import aboutUsPict from "../assets/about-us pict.jpg";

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
export interface StaticPage { title: string; intro: string; image?: string; sections: { heading: string; text: string }[]; list?: string[]; showClients?: boolean; showCareers?: boolean }

export const img = (seed: string, w = 768, h = 512) => ``;

export const imgAssets = {
  multinationalsCorporates,
  startupsScaleups,
  midCapFamilyBusiness,
  privateClients,
  mergersAcquisitions,
  img7,
  img8,
  img10,
  img13,
  img16,
  img17,
  img19,
};

export const mainNav: Link[] = [
  { label: "Insights", href: "/insights" },
  { label: "About us", href: "/about-us" },
  { label: "Our Method & Rates", href: "/our-method" },
  { label: "Our experts", href: "/experts" },
  { label: "Our Focus", href: "/OurFocus" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export const audienceNav: Link[] = [
  { label: "Home", href: "/" },
  { label: "Multinationals & Corporates", href: "/multinationals-corporates" },
  { label: "Start-ups & Scale-ups", href: "/startups-scaleups" },
  { label: "MidCap & Family Owned Business", href: "/midcap-family-owned-business" },
  { label: "Private Clients", href: "/private-client" },
  { label: "Mergers & Acquisitions", href: "/mergers-and-acquisitions" },
];

const mk = (slug: string, title: string, date: string): Article => ({ slug, title, date, href: `/insights/${slug}`, image: img(slug, 768, 576) });
export const articles: Article[] = [
  
];

export const services: Service[] = [
  { title: "Multinationals & Corporates", href: "/multinationals-corporates", image: imgAssets.multinationalsCorporates, text: "Let us help you find the room in your cashflow for growth, and the leverage in your tax functions to optimize your company value." },
  { title: "Startups and scaleups ", href: "/startups-scaleups", image: imgAssets.startupsScaleups, text: "Deep dive into your personal achievements and future plans with us. We’d love to help you design the landscape if you tell us what’s on your horizon." },
  { title: "MidCap & Family Owned Business", href: "/midcap-family-owned-business", image: imgAssets.midCapFamilyBusiness, text: "Choose the boutique approach for your organization’s tax positions. Our experienced team promises you direct lines and refreshing advice." },
  { title: "Private clients", href: "/private-client", image: imgAssets.privateClients, text: "Let’s join tables and talk taxes. With our positive and swift approach to tax services, we support your focus on all things else." },
  { title: "Mergers & Acquisitions", href: "/mergers-and-acquisitions", image: imgAssets.mergersAcquisitions, text: "In deals, tax is a driver, not an afterthought. We bring clarity, speed, and strategy to help you close with confidence." },
];

export const methodItems = [
  "Listen to the Intent",
  "Illuminate the Landscape",
  "Shape the Blueprint",
  "Align the Expertise",
  "Sustain the Momentum"
];

export const offices: Office[] = [
  { city: "Tangerang", address: "Kelapa Dua no 24, Tangerang, Banten" }
];


//Experts belum diset
export const experts: Expert[] = [
  { slug: "bas-jorissen", name: "Bas Jorissen", role: "Tax Partner", founder: true, image: img("bas", 768, 1024), bio: "Bas advises growth companies and their shareholders on structuring, incentives and international expansion." },
  { slug: "cees-jorissen", name: "Cees Jorissen", role: "Tax Partner", founder: true, image: img("cees", 768, 1024), bio: "Cees leads our corporate and M&A practice and is the first call for complex, time-sensitive tax questions." },
  { slug: "max-regtuit", name: "Max Regtuit", role: "Tax Manager", image: img("max", 768, 1024), bio: "Max supports owner-managed and family businesses with recurring taxation, returns and payroll tax." },
  { slug: "matthew-van-zijl", name: "Matthew van Zijl", role: "Tax Director", image: img("matthew", 768, 1024), bio: "Matthew guides private clients on wealth planning, succession and international lifestyles." },
  { slug: "pieter-van-tilburg", name: "Pieter van Tilburg", role: "Tax Director", image: img("pieter", 768, 1024), bio: "Pieter leads tax due diligence and deal structuring on both the buy and sell side." },
];

export const audiences: Audience[] = [
  {
    path: "/multinationals-corporates",
    title: "Multinationals & Corporates",
    image: multinationalsCorporates,
    clientCount: 12,
    intro: [
      "Industriousness is what drives economies and innovation, and the world’s leading organizations are propelling forces behind it. They therefore attract the attention of governments worldwide—governments that need them in their markets as much as they expect them to meet high standards.",
      "The complex interplay between business strategy, regulation, and taxation is what shapes the legal and commercial framework in which major corporations operate. The interaction between different legal systems, directives, and treaties requires careful navigation—but it also creates distinct opportunities for well-informed business decisions.",
      "Our expert group for Business Advisory and Tax-Risk Mitigation is well acquainted with the multi-faceted business and regulatory context in which Indonesian and international tax rules apply—both in outline and in detail. Working alongside your internal tax team and, where required, licensed tax advisers, we help design commercial structuring options, review tax-risk implications, and translate them into a clear management-level risk memo.",
      "This equips us to support companies—up to complex multinational groups—with practical business guidance in a boutique setting. Our proposition is consistent: high-quality, tailor-made services and efficient use of time. We are excited to be alongside your business—let’s get to work.",
    ],
    focus: [
      "Mergers and acquisitions, including tax due diligence",
      "Tax returns, compliance and Coretax support",
      "Transfer pricing strategies, documentation and compliance",
      "Corporate structuring, restructuring or rationalization",
      "Tax audits, objections and appeals",
      "Advance pricing agreements and Mutual Agreement Procedure",
      "Cross-border transactions, tax treaties and withholding tax",
      "Tax incentives and global minimum tax readiness",
    ],
    method: [
      "I. Listen to the Intent",
      "II. Illuminate the Landscape",
      "III. Shape the Blueprint",
      "IV. Align the Expertise",
      "V. Sustain the Momentum",
    ],
    expertSlugs: [],
    infographic: img8,
    quote: {
      text: "What stood out was Scriptax’s ability to connect the Indonesian business and regulatory context with our international perspective. Their first meeting minutes were concise but comprehensive, including a clear roadmap. The follow-up during incorporation and coordination with the notary and other entities was seamless. Solid advice, transparency and professionalism—exactly what we look for in a long-term advisory partner.",
      name: "muchdee",
      role: "Client Testimonial",
    },
  },
  {
    path: "/startups-scaleups",
    title: "Start-ups & Scale-ups",
    image: startupsScaleups,
    clientCount: 12,
    intro: [
      "Startups and scaleups are increasingly recognised for their essential role in innovation and the job market. That makes young businesses with ambitions to turn their solution-based calling into a commercial force not only exciting, but downright crucial for progress.",
      "That is why the Indonesian government designs support measures for such businesses—including through tax incentive regimes. So even though an old saying goes that whoever tries to grow a business finds the tax authorities in their way, that intersection is increasingly sprinkled with good news and support.",
      "How can we contribute? By helping you identify your opportunities and prioritise what is urgent. Supporting a growth firm requires a clear view of incentives and supporting measures, and an opportunity-based approach to business decisions in which tax is one important variable. Finding the right incentives can decrease your burn rate and lengthen your runway in the cost or R&D phase, then influence your effective tax position in your profit phase. That can increase your company’s return on investment and, with it, your company value. It also supports your fundability and helps your staff incentive plans live up to their promise.",
      "Sure, taxes are but a single line in your ledgers—but they are one that does not necessarily mirror your bank account and can therefore seem like nothing but a burden. We are here to help turn that thinking around and to make tax considerations work for your business. Not through aggressive tricks or eighties-style tax planning, but by mapping supporting regimes and finding a good balance between tax and cashflow. We know where to find that, efficiently—through academia or personal experience: we are a business advisory scaleup ourselves, working alongside licensed tax advisers and lawyers where needed.",
      "Put briefly on a larger scale: everyone benefits when your solution becomes the commercial success you see for it. So let us back you up by identifying what supports that success in your business and tax-risk profile. We’re ready to get to work.",
    ],
    focus: [
      "Structuring for funding rounds, holding companies and IP development, ownership and protection",
      "Tax planning for foreign investment, including PT PMA setup and market entry",
      "Identifying and securing tax incentives, such as super deduction for R&D and tax holiday where eligible",
      "Designing employee incentive plans (ESOP/MSOP) and broader HR and remuneration strategies",
      "Tax support for domestic and international expansion, including cross-border and intercompany arrangements",
      "Business valuations for fundraising, share transfers and restructuring",
      "Exit and transaction readiness, including tax due diligence and indirect transfer considerations",
      "Tax compliance, Coretax support and communication with the tax authorities",
    ],
    method: [
      "I. Listen to the Intent",
      "II. Illuminate the Landscape",
      "III. Shape the Blueprint",
      "IV. Align the Expertise",
      "V. Sustain the Momentum",
    ],
    expertSlugs: [],
    infographic: img10,
    quote: {
      text: "We help ambitious businesses make tax considerations work for growth, funding and long-term value.",
      name: "Scriptax",
      role: "Start-up & Scale-up Advisory",
    },
  },
  {
    path: "/midcap-family-owned-business",
    title: "MidCap & Family Owned Business",
    image: midCapFamilyBusiness,
    clientCount: 12,
    intro: [
      "The owner-run or otherwise closely held business is a matter of pride, tenacity and loyalty. What often started as a bold idea turned into the livelihood of many—closely binding the business to its owners, its staff, and the families of both.",
      "The more individual interests are aligned within the common goal of seeing the business thrive, the smoother it runs. And tax is an inextricable part of that equation. Used well, tax considerations can help the enterprise be an employer of choice, a desirable investment opportunity, and a fruitful path for the risk-takers chairing it.",
      "Our MidCap & Family Owned Business expert group helps you stay mindful of opportunities shaped by tax regimes, and of the events that trigger liabilities. The aim is to preserve working capital and open up new business opportunities. Maintaining a transparent relationship with the tax authorities helps you stay on top of your obligations and secures time for your primary line of focus: the enterprise.",
      "The team helps you quarterback the different elements that your finance and tax functions pertain to. We bring you the calm of knowing your business positions are reviewed and stress-tested on a daily basis, and the comfort that your interests are represented in the event of scrutiny—working alongside licensed tax advisers and lawyers where formal tax services are required. We are happy to support you with tailored services and clear advice, anytime. Let’s get to work!",
    ],
    focus: [
      "Optimizing recurring taxation, including corporate income tax, VAT and withholding tax",
      "Tax returns, compliance and Coretax support for single entities and groups",
      "Support in major events such as investment rounds, acquisitions, expansions and rationalizations",
      "Corporate structuring for asset protection, ownership streamlining and group simplification",
      "Succession and generational transition planning, including holding structures and share transfers",
      "Payroll tax (PPh 21) and international mobility support for expatriates and cross-border employees",
      "Transfer pricing and profit allocation strategies, including documentation for related-party transactions",
      "Tax audits, objections and communication with the Indonesian tax authorities",
    ],
    method: [
      "Optimizing your recurring tax position",
      "Tax returns, compliance and consolidation",
      "Support for major events such as investment rounds, acquisitions, expansions and rationalizations",
      "Payroll tax and international mobility support",
    ],
    expertSlugs: [],
    infographic: img13,
    quote: {
      text: "We support owner-managed and family businesses with clear advice for day-to-day decisions and major transitions.",
      name: "Scriptax",
      role: "MidCap & Family Business Advisory",
    },
  },
  {
    path: "private-client",
    title: "Private clients",
    image: privateClients,
    clientCount: 12,
    intro: [
      "Your personal wealth was carefully built and secured. It is up to you what purpose it will serve and what goals it will support. By helping you map out your realm of possibilities—and by coordinating the tax and legal dimensions with licensed advisers where formal services are required—we support your wishes coming true.",
      "By designing a long-term wealth management plan, you can create a blueprint for your financial future: securing comfortable returns and asset security for your personal life, and the confidence that your family, kin and passions are taken care of.",
      "Where do we come in? There are different tax regimes under which assets and returns can be placed, and you have the freedom and responsibility to choose which suits your situation best. And if—and when—you want to transfer some of these assets to support something or someone you hold dear, we help you weigh the business and tax implications of that change of hand. Paired with thorough and well thought-out legal documentation—prepared with licensed advisers where required—this lets your wealth work for you and yours.",
      "Our Private Clients team understands the subtleties that come with your personal considerations, and how to help secure peace of mind in your portfolio. Come on by for a cup of coffee. We are eager to hear you out!",
    ],
    focus: [
      "Tax-efficient wealth structuring, including holding structures for personal and family assets",
      "Gift (hibah) and inheritance (waris) planning, including multigenerational wealth transfer",
      "Real estate investments, including property transfer taxes and ownership structures",
      "Tax residency, foreign assets and cross-border income for individuals",
      "Succession planning for family businesses and personal estates",
      "Tax considerations for investments, such as shares, funds and private equity",
    ],
    method: [
      "Designing a tax-efficient wealth and asset structure",
      "Implementing gift (hibah) plans and multigenerational frameworks",
      "Managing the tax aspects of cross-border living, foreign assets and income",
      "Advising on the tax and legal considerations of your investments",
    ],
    expertSlugs: [],
    infographic: img16,
    quote: {
      text: "We help you understand your options and plan thoughtfully for your wealth, family and future.",
      name: "Scriptax",
      role: "Private Client Advisory",
    },
  },
  {
    path: "/mergers-and-acquisitions",
    title: "Mergers & Acquisitions",
    image: img17,
    clientCount: 12,
    intro: [
      "Although deals revolve around the business, tax aspects shape an important part of returns and control. A clear view of tax risks and procedures provides confidence, while a strategic overview of value drivers and risk areas helps show where opportunities lie.",
      "We work fast, but never cut corners. Our approach is thorough, grounded, and always aligned with the pace of the deal. We’re pragmatic when it matters, and firm when it counts—because in M&A, clarity and conviction are everything.",
      "From LOI to closing, we genuinely enjoy the process. We thrive in the momentum of a deal, collaborating closely with your team—and, where formal tax or legal work is required, with licensed advisers—keeping things moving, sharp, and on point every step of the way.",
    ],
    focus: [
      "Structuring acquisitions and divestments, including share deals and asset deals",
      "Conducting tax due diligence, buy-side and sell-side",
      "Designing tax-efficient holding and financing structures, including thin capitalization considerations",
      "Advising on management participation and earn-out mechanisms",
      "Supporting post-deal reorganizations, mergers and carve-outs, and implementing tax optimizations",
      "Navigating anti-abuse rules, beneficial ownership and reporting requirements",
    ],
    method: [
      "Optimizing your tax position ahead of an exit",
      "Strengthening your tax governance and risk management framework",
      "Supporting valuation discussions and bid-and-ask pricing from a tax perspective",
      "Structuring your deal to maximize net proceeds",
    ],
    expertSlugs: [],
    infographic: img19,
    quote: {
      text: "Planning an acquisition or an exit? Get in touch, and we will explore the options together.",
      name: "Scriptax",
      role: "M&A Advisory",
    },
  },
];

export const staticPages: Record<string, StaticPage> = {
  "about-us": { title: "About us", intro: "Law & tax advice for founders, growing companies & family businesses", image: aboutUsPict, sections: [
    { heading: "Who we are", text: "Scriptax is an Indonesian business advisory boutique—clarity for what’s next. As an independent firm, we support founders, investors, management teams and private clients as they build, structure and expand, with a particular affinity for the technology and scale-up ecosystem. We are drawn to the discipline and imagination that define that space, and work closely with the people shaping it." },
    { heading: "What we do", text: "Our work is technical and deliberate, delivered in a way that reduces friction and restores a sense of ease around complex business and tax matters. We see tax not only as a system of rules, but as part of how companies operate responsibly across borders. Where appropriate, we contribute to public dialogue on business and tax matters, guided by a strong sense of global corporate citizenship and respect for the role of innovation in shaping economies." }] },
    // Our method

  "our-method": { title: "Our Method & Rates", intro: "Business advisory, tax-aware, digitally enabled for an efficient office and actionable clarity.", list: ["Listen to the Intent", "Illuminate the Landscape", "Shape the Blueprint", "Align the Expertise", "Sustain the Momentum"], sections: [
    { heading: "Rates", text: "Rates depend on the seniority of the team and the scope of the project. Ask for a non-binding offer and receive it within 24 hours." }] },

    //Clients: Belum diset
  OurFocus: { title: "Our Focus", intro: "We specialise in tax advice for organisations and individuals navigating complexity — from cross-border structures to personal wealth planning.", showClients: true, sections: [] },

  careers: { title: "Careers at Scriptax", intro: "Ready to start yours? We are always looking for driven tax professionals.", showCareers: true, sections: [
    { heading: "Working at Archipel", text: "Direct lines, quick decisions and room to grow in a boutique setting." }] },

};

export const company = {
  name: "Scriptax Tax Advice",
  phone: "+62 878-7080-8234",
  email: "info@scriptax.id",
  // socials: [
  //   { label: "Facebook", href: "https://www.facebook.com/ArchipelTaxAdvice/" },
  //   { label: "Instagram", href: "https://www.instagram.com/archipeltaxadvice/" },
  //   { label: "LinkedIn", href: "https://www.linkedin.com/company/archipel-tax-advice/" },
  // ] as Link[],
  legal: [
    { label: "Privacy Policy for Scriptax", href: "/privacy-policy" }
  ] as Link[],
};

export const images = {
  office: img("office", 768, 1024),
  team: img("team", 768, 576),
  method: img("infographic", 900, 700),
  award: img("award", 400, 90),
  alliance: img("alliance", 300, 90),
};
