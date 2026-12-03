export const pillars = [
  {
    id: "trust",
    title: "Websites that build trust",
    body: "A professional site that shows credibility, explains your services clearly, and makes a strong first impression before anyone picks up the phone.",
    art: "roofing" as const,
  },
  {
    id: "inquiries",
    title: "Experiences that generate inquiries",
    body: "Clear messaging, obvious next steps, quote request flows, and easy ways to get in touch, so a visitor who is interested knows exactly what to do.",
    art: "renovation" as const,
  },
  {
    id: "presence",
    title: "A digital presence that reflects your work",
    body: "Project galleries, service pages, and layouts that hold up on a phone, so the quality of the job shows up online the way it does on site.",
    art: "home-improvement" as const,
  },
];

export type Service = {
  slug: string;
  name: string;
  problem: string;
  why: string;
  what: string;
  value: string;
  art: "website-design" | "redesign" | "landing-pages" | "optimization" | "social-media" | "digital" | "maintenance" | "home-improvement";
};

export const services: Service[] = [
  {
    slug: "website-design-development",
    name: "Website design and development",
    problem: "You don't have a website yet, or what you have is a social page and a phone number.",
    why: "People check a business online before they call. When they can't find a clear page that explains what you do, many will move on to a company that gives them one.",
    what: "We design and build a complete website around your services, your area, and your best work: clear pages, a project gallery, and a simple way to request a quote.",
    value: "A place you can point every referral, Google result, and social profile to, that represents the business properly.",
    art: "website-design",
  },
  {
    slug: "website-redesign",
    name: "Website redesign",
    problem: "Your site is out of date, slow on a phone, or looks like it was built years ago.",
    why: "The work you do today is better than the site that represents it. An old layout tells visitors the business might be old too.",
    what: "We keep what works, rebuild what doesn't, and restructure the content so visitors understand your services and see your work quickly.",
    value: "A site that matches the standard of your actual jobs, without starting your business story from zero.",
    art: "redesign",
  },
  {
    slug: "landing-pages",
    name: "Conversion-focused landing pages",
    problem: "You run ads, send people from social media, or promote one service, but they land on a general page.",
    why: "When a visitor arrives for one thing and has to hunt for it, the interest that brought them there cools off.",
    what: "We build a focused page for one service or one area, with one message, proof of your work, and one clear way to get in touch.",
    value: "A page that gives a specific campaign or referral a direct path to an enquiry.",
    art: "landing-pages",
  },
  {
    slug: "website-optimization",
    name: "Website optimization",
    problem: "The site exists, but people leave quickly, the forms are ignored, or nobody can find the phone number.",
    why: "Small things like slow pages, buried contact details, or unclear buttons quietly cost enquiries.",
    what: "We review how the site loads, reads, and guides visitors, then fix the speed, structure, and calls to action that get in the way.",
    value: "A site that is easier to use and easier to act on, using what you already have.",
    art: "optimization",
  },
  {
    slug: "maintenance-support",
    name: "Website maintenance and support",
    problem: "Nobody is looking after the site. Projects aren't added, details go out of date, and things break.",
    why: "A website that shows last year's work and old contact details works against you.",
    what: "We handle updates, fixes, and new project additions, and we're available when something needs to change.",
    value: "A site that stays current while you stay on the job.",
    art: "maintenance",
  },
  {
    slug: "digital-presence",
    name: "Digital presence improvement",
    problem: "Your website, Google profile, and social pages tell three different stories, or none at all.",
    why: "Customers often check more than one place. If the details don't line up, trust drops.",
    what: "We bring your business name, services, area, and photos into one consistent presentation across the places customers look.",
    value: "A consistent first impression wherever a customer finds you.",
    art: "digital",
  },
  {
    slug: "social-media-ads",
    name: "Social media advertising",
    problem: "You want to reach more customers on social media, but you don't know how to do it effectively.",
    why: "Social media advertising can be complex and time-consuming. Without the right strategy, your ads may not reach the right audience or deliver the desired results.",
    what: "We create and manage targeted social media ad campaigns that help you reach your ideal customers and drive more business.",
    value: "Ads that get noticed, engage your audience, and convert leads into customers.",
    art: "social-media",
  }
];
