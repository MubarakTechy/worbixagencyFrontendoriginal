export type Industry = {
  slug: string;
  name: string;
  short: string;
  headline: string;
  problem: string;
  visitorThinks: string[];
  weBuild: string[];
  art: "construction" | "roofing" | "plumbing" | "hvac" | "electrical" | "renovation" | "landscaping" | "home-improvement" | "solar-man"  | "handy-man" | "pest-control";
  meta: string;
};

export const industries: Industry[] = [

  {
    slug: "roofing",
    name: "Roofing",
    short: "Roofers whose best work is out of sight, until a customer needs to see it.",
    headline: "Roofing is a high-trust job. Show the work customers can't see from the ground.",
    problem:
      "Homeowners rarely understand roofing, so they look for signals: clear explanations, real job photos, and a business that looks established. If the site doesn't give those, they rely on whoever else does.",
    visitorThinks: [
      "Do they do the kind of roof I have?",
      "Can I see real jobs, not stock photos?",
      "Will they tell me plainly what's wrong and what it involves?",
    ],
    weBuild: [
      "Service pages for repairs, replacements, and inspections, explained in plain language",
      "Before-and-after project galleries using your own photos",
      "A quote or inspection request flow that works well on a phone",
      "Pages for the areas you cover, so local customers recognise themselves",
    ],
    art: "roofing",
    meta: "Website design for roofing contractors: real project galleries, plain-language service pages, and inspection request flows that make it easy to get in touch.",
  },
  {
    slug: "solar-inverter-services",
    name: "Solar & inverter services",
    short: "Specialists in solar panel installation and inverter maintenance.",
    headline: "Harness the power of the sun. Your website should shine a light on your expertise.",
    problem:
      "Solar and inverter service providers need to convey technical expertise and reliability, but many websites fail to communicate this effectively.",
    visitorThinks: [
      "Can they install or repair my solar system?",
      "Are they certified and experienced?",
      "What are the costs and benefits?",
    ],
    weBuild: [
      "Detailed service pages explaining installation, maintenance, and repair processes",
      "Case studies showcasing successful installations",
      "A FAQ section addressing common customer concerns",
      "An easy-to-use contact form for consultations and quotes",
    ],
    art: "solar-man",
    meta: "Website design for solar and inverter service providers: detailed service explanations, case studies, and easy contact options.",
  }, 
  {
    slug: "construction-building",
    name: "Construction & building",
    short: "Builders and contractors whose projects are large, long, and hard to explain in a quote.",
    headline: "Your projects are big. Your website should make them easy to trust.",
    problem:
      "Construction clients are making a large decision. They want to see that you've completed work like theirs, that you're organised, and that you're a real, established company. A thin website leaves those questions open.",
    visitorThinks: [
      "Have they built something like what I need?",
      "Are they a proper company I can rely on?",
      "How do I start a conversation about my project?",
    ],
    weBuild: [
      "Project pages that show the scope, the stages, and the finished result",
      "Clear service pages for residential, commercial, and renovation work",
      "A project enquiry form that asks for what you need to respond properly",
      "Company details and credentials presented only where you can back them up",
    ],
    art: "construction",
    meta: "Website design for construction and building companies: project galleries, service pages, and clear enquiry paths that build trust before the first call.",
  },
  
  {
    slug: "plumbing",
    name: "Plumbing",
    short: "Plumbers who are often contacted in a hurry, from a phone, with a problem.",
    headline: "When a pipe bursts, nobody reads a long website. Make the next step obvious.",
    problem:
      "Many plumbing customers arrive with a problem that needs attention now. They want to know what you handle, whether you cover their area, and how to reach you in seconds.",
    visitorThinks: [
      "Do they handle my kind of problem?",
      "Do they work in my area?",
      "How do I reach them right now?",
    ],
    weBuild: [
      "A phone-first layout with contact details that are always one tap away",
      "Clear lists of what you handle, from routine fixes to larger installs",
      "Service-area information so people know straight away if you cover them",
      "A simple request form for jobs that aren't urgent",
    ],
    art: "plumbing",
    meta: "Website design for plumbing businesses: phone-first layouts, clear service lists, and easy contact paths for customers who need help quickly.",
  },
  {
    slug: "hvac",
    name: "HVAC",
    short: "Heating and cooling companies that sit between urgent repairs and planned installs.",
    headline: "Repairs are urgent. Installs are researched. Your website has to serve both.",
    problem:
      "HVAC customers fall into two groups: those whose system has just failed, and those comparing options for a new one. A single generic page rarely speaks to both.",
    visitorThinks: [
      "Can they fix this quickly?",
      "Do they install and service the systems I'm considering?",
      "Can I ask questions before I commit?",
    ],
    weBuild: [
      "Separate paths for repair requests and installation enquiries",
      "Service pages that explain what is involved in plain terms",
      "Content that answers the questions customers ask before booking",
      "A maintenance page for customers who want regular servicing",
    ],
    art: "hvac",
    meta: "Website design for HVAC companies: separate repair and installation paths, clear service pages, and enquiry forms that help customers take the next step.",
  },
  {
    slug: "electrical-services",
    name: "Electrical services",
    short: "Electricians whose customers care about safety and want to know who is entering their home.",
    headline: "People let electricians into their homes. Your website is part of that decision.",
    problem:
      "Electrical work is tied to safety, so customers look closely at how professional a business appears. An unclear or outdated website raises doubts that a good reputation could have settled.",
    visitorThinks: [
      "Are they qualified and properly set up?",
      "Do they do residential, commercial, or both?",
      "Will they explain the work clearly?",
    ],
    weBuild: [
      "Clear service pages for domestic, commercial, and emergency work",
      "A place for accreditations and registrations that you actually hold",
      "Project photos that show tidy, careful work",
      "Straightforward ways to request a visit or a call back",
    ],
    art: "electrical",
    meta: "Website design for electrical contractors: clear service pages, a proper place for your credentials, and simple contact flows that build confidence.",
  },
  {
    slug: "renovation-remodeling",
    name: "Renovation & remodeling",
    short: "Remodelers selling a result people have to picture before they commit.",
    headline: "Renovation is a visual decision. Your website is where the picture gets built.",
    problem:
      "Customers choosing a remodeler are imagining their own home changing. Without strong photography and clear project stories, they struggle to picture you doing it.",
    visitorThinks: [
      "Can I see homes like mine that they've finished?",
      "What does working with them actually look like?",
      "Is this the right size of project for them?",
    ],
    weBuild: [
      "Large, well-laid-out project galleries for kitchens, bathrooms, extensions, and more",
      "Project stories: the starting point, the work, and the finished result",
      "A process page that explains what working with you involves",
      "A project enquiry form that captures what the customer has in mind",
    ],
    art: "renovation",
    meta: "Website design for renovation and remodeling businesses: visual project galleries, project stories, and enquiry flows that help customers picture the result.",
  },
  {
    slug: "landscaping",
    name: "Landscaping",
    short: "Landscapers and exterior specialists whose results change with the seasons.",
    headline: "A garden is judged by what it looks like. So is your website.",
    problem:
      "Landscaping is sold on appearance, yet many landscapers' websites carry a handful of small, dark photos. The work looks better in person than it does online.",
    visitorThinks: [
      "Do they design as well as maintain?",
      "Is their style close to what I want?",
      "Do they cover my area?",
    ],
    weBuild: [
      "Image-led galleries that let your finished projects take up the space they deserve",
      "Service pages for design, installation, and ongoing maintenance",
      "Seasonal service information that you can update easily",
      "A simple way to request a site visit or consultation",
    ],
    art: "landscaping",
    meta: "Website design for landscaping companies: image-led project galleries, clear design and maintenance services, and easy consultation requests.",
  },
  {
    slug: "home-improvement",
    name: "Home improvement",
    short: "Contractors who cover a wide range of jobs and need to explain them without sprawl.",
    headline: "You do a lot of things well. Your website should keep that organised.",
    problem:
      "General home improvement businesses offer many services, which makes it easy for a website to feel cluttered or vague. Visitors then can't tell whether you handle their particular job.",
    visitorThinks: [
      "Do they take on jobs like mine, big or small?",
      "Can I see that they do tidy, reliable work?",
      "What's the easiest way to ask?",
    ],
    weBuild: [
      "A clear services structure that groups many jobs without overwhelming the visitor",
      "A project gallery organised by type of work",
      "Straightforward pages for the jobs people search for most",
      "A quote request that helps customers describe their job quickly",
    ],
    art: "home-improvement",
    meta: "Website design for home improvement contractors: organised service pages, project galleries, and quote requests that help customers describe their job.",
  },
  {
    slug: "Handyman-services",
    name: "Handyman services",
    short: "Skilled professionals who handle a variety of small jobs around the home.",
    headline: "A handyman is only as good as the job they do. Your website should reflect that.",
    problem:
      "Handyman businesses often have a wide range of services, but their websites can be confusing or lack clear information about what they offer.",
    visitorThinks: [
      "Do they do the job I need?",
      "Are they reliable and professional?",
      "What's the cost?",
    ],
    weBuild: [
      "A simple, clear services page that explains what you do",
      "A project gallery showing before and after photos",
      "A straightforward contact page with a quote request form",
      "A section highlighting your experience and qualifications",
    ],
    art: "handy-man",
    meta: "Website design for handyman services: clear service descriptions, project galleries, and easy quote requests.",
  },
  
 {
  slug: "termite-treatment",
  name: "Termite treatment & pest control",
  short: "Professional termite inspection, treatment, prevention, and protection services.",
  headline: "Protect your property from the damage you cannot always see.",
  problem:
    "Termite treatment businesses need to build trust and communicate the importance of protecting properties, but many websites fail to explain their treatment methods, expertise, and services clearly.",
  visitorThinks: [
    "How serious is my termite problem?",
    "Can they inspect and treat my property?",
    "Are their treatments safe and effective?",
    "How much will termite treatment cost?",
  ],
  weBuild: [
    "Dedicated service pages explaining termite inspection, treatment, and prevention",
    "Before-and-after project galleries showcasing completed treatments",
    "Educational content explaining termite warning signs and prevention",
    "FAQ sections addressing treatment methods, safety, and costs",
    "Simple enquiry and inspection booking forms",
  ],
  art: "pest-control",
  meta:
    "Website design for termite treatment and pest control businesses, featuring service explanations, project galleries, educational content, and easy inspection enquiries.",
},
];

export const industryBySlug = (slug: string) => industries.find((i) => i.slug === slug);
