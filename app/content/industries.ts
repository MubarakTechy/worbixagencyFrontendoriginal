
export type Industry = {
  slug: string;
  name: string;
  short: string;
  headline: string;
  problem: string;
  visitorThinks: string[];
  weBuild: string[];
  art:
    | "construction"
    | "roofing"
    | "plumbing"
    | "hvac"
    | "electrical"
    | "renovation"
    | "landscaping"
    | "home-improvement"
    | "solar-man"
    | "handy-man"
    | "pest-control"
    | "lawn-care"  
    |  "cleaning-services"
    | "pressure-washing"
    | "painting-decorating"
    | "flooring"
    | "gutter-services"
    | "windows-and-doors"
    | "fence-installation"
    |"garage-door-services"
    | "tree-services"
    | "appliance-repair"
    | "pool-services"
        | "property-maintenance"
    ;
  meta: string;

  // SEO fields
  primaryKeyword?: string;
  seoTitle?: string;
  seoDescription?: string;
  seoHeading?: string;
};

export const industries: Industry[] = [
  {
    slug: "roofing",
    name: "Roofing",
    short: "Roofers whose best work is often out of sight until a homeowner needs help.",
    headline:
      "Roofing is a high-trust job. Show customers the work they cannot see from the ground.",
    problem:
      "Homeowners want to know that a roofer can handle their type of roof, identify problems and complete the work properly. Clear service information and genuine project photos help them feel confident.",
    visitorThinks: [
      "Do they work on my type of roof?",
      "Can I see examples of completed roofing projects?",
      "Can they inspect my roof and explain the problem?",
    ],
    weBuild: [
      "Dedicated pages for roof repairs, replacements and inspections",
      "Before-and-after galleries using your real project photos",
      "Clear quote and inspection request forms",
      "Service-area information for the homeowners you serve",
    ],
    art: "roofing",
    meta:
      "Website design for residential roofing contractors, with project galleries, clear service pages and simple inspection request forms.",

    primaryKeyword: "Roofing Website Design",
    seoTitle: "Roofing Website Design for Contractors | Worbix",
    seoDescription:
      "Professional roofing website design for residential roofing contractors. Showcase your projects, explain your services and help homeowners request estimates.",
    seoHeading: "Website Design for Roofing Contractors",
  },

  {
    slug: "construction-building",
    name: "Residential construction",
    short:
      "Home builders who need their finished projects to speak for the quality of their work.",
    headline:
      "Your projects are substantial. Your website should make them easy to trust.",
    problem:
      "Homeowners making a major building decision want to see relevant completed projects, understand your services and know who they will be working with. A thin website can leave important questions unanswered.",
    visitorThinks: [
      "Have they completed homes or projects like mine?",
      "Can I see the quality of their finished work?",
      "How do I discuss my building plans with them?",
    ],
    weBuild: [
      "Project pages showing the scope and finished results",
      "Residential construction and building service pages",
      "A project enquiry form that captures useful details",
      "Company information and credentials you can verify",
    ],
    art: "construction",
    meta:
      "Website design for residential construction companies and home builders, featuring project galleries, service information and project enquiry forms.",

    primaryKeyword: "Construction Website Design",
    seoTitle: "Construction Website Design for Home Builders | Worbix",
    seoDescription:
      "Website design for residential construction companies and home builders. Showcase completed projects, explain your services and generate project enquiries.",
    seoHeading: "Website Design for Residential Construction Companies",
  },

  {
    slug: "renovation-remodeling",
    name: "Home renovation & remodeling",
    short:
      "Remodelers helping homeowners picture what their homes could become.",
    headline:
      "Renovation is a visual decision. Let your website show what is possible.",
    problem:
      "Homeowners choosing a renovation company want to see similar projects, understand the process and picture the result in their own homes. Weak photography and unclear service descriptions make that harder.",
    visitorThinks: [
      "Can I see renovations similar to what I have in mind?",
      "What does the renovation process involve?",
      "Can they handle the size of my project?",
    ],
    weBuild: [
      "Project galleries for kitchens, bathrooms and home extensions",
      "Project stories showing the starting point and finished result",
      "A process page explaining how you work with homeowners",
      "Enquiry forms that help customers describe their plans",
    ],
    art: "renovation",
    meta:
      "Website design for home renovation and remodeling companies, with visual project galleries, service pages and project enquiry forms.",

    primaryKeyword: "Remodeling Website Design",
    seoTitle: "Remodeling Website Design for Contractors | Worbix",
    seoDescription:
      "Professional website design for home remodeling and renovation contractors. Showcase kitchen, bathroom and home renovation projects and attract enquiries.",
    seoHeading: "Website Design for Remodeling Contractors",
  },

  {
    slug: "plumbing",
    name: "Plumbing",
    short:
      "Residential plumbers who need homeowners to find help without delay.",
    headline:
      "When a pipe bursts, nobody wants to search through a confusing website.",
    problem:
      "Homeowners need to quickly understand which plumbing problems you handle, whether you cover their area and how to contact you. Your website should make those answers obvious.",
    visitorThinks: [
      "Can they fix the plumbing problem I have?",
      "Do they serve my neighbourhood?",
      "How quickly can I contact them?",
    ],
    weBuild: [
      "Mobile-friendly layouts with prominent contact options",
      "Service pages for repairs, installations and maintenance",
      "Clear service-area information",
      "Simple forms for non-urgent plumbing enquiries",
    ],
    art: "plumbing",
    meta:
      "Website design for residential plumbing businesses, with mobile-friendly layouts, clear service pages and easy contact options.",

    primaryKeyword: "Plumber Website Design",
    seoTitle: "Plumber Website Design for Plumbing Businesses | Worbix",
    seoDescription:
      "Website design for residential plumbing businesses. Highlight plumbing repairs, installations and emergency services while making it easy for homeowners to contact you.",
    seoHeading: "Website Design for Plumbing Businesses",
  },

  {
    slug: "hvac",
    name: "Heating & cooling (HVAC)",
    short:
      "Heating and cooling businesses handling urgent repairs and planned installations.",
    headline:
      "Repairs are urgent. New installations are researched. Your website needs to serve both.",
    problem:
      "Some homeowners need a quick repair, while others are comparing systems for their homes. A well-organised website helps both groups understand your services and take the next step.",
    visitorThinks: [
      "Can they repair my heating or cooling system?",
      "Do they install the system I am considering?",
      "Can I arrange regular maintenance?",
    ],
    weBuild: [
      "Separate service paths for repairs and installations",
      "Pages explaining heating, cooling and maintenance services",
      "Useful answers to common homeowner questions",
      "Clear contact and service request options",
    ],
    art: "hvac",
    meta:
      "Website design for residential HVAC companies, with heating and cooling service pages, repair enquiries and installation information.",

    primaryKeyword: "HVAC Website Design",
    seoTitle: "HVAC Website Design for Heating & Cooling Companies | Worbix",
    seoDescription:
      "Professional HVAC website design for residential heating and cooling companies. Showcase repair, installation and maintenance services and generate enquiries.",
    seoHeading: "Website Design for HVAC Companies",
  },

  {
    slug: "electrical-services",
    name: "Residential electrical services",
    short:
      "Electricians whose customers want safe, reliable work in their homes.",
    headline:
      "People trust electricians with their homes. Your website should help earn that trust.",
    problem:
      "Homeowners want to know that an electrician is qualified, professional and experienced with the work they need. An outdated or unclear website can create unnecessary doubts.",
    visitorThinks: [
      "Do they handle the electrical work I need?",
      "Are they qualified to carry out the work?",
      "Can I see examples of their previous projects?",
    ],
    weBuild: [
      "Service pages for installations, repairs and inspections",
      "A clear place to display genuine qualifications and accreditations",
      "Project photos showing completed residential work",
      "Simple call-back and service request forms",
    ],
    art: "electrical",
    meta:
      "Website design for residential electricians, with clear electrical service pages, project photos and straightforward enquiry options.",

    primaryKeyword: "Electrician Website Design",
    seoTitle: "Electrician Website Design for Electrical Contractors | Worbix",
    seoDescription:
      "Website design for residential electricians and electrical contractors. Showcase your services, completed projects and qualifications while generating enquiries.",
    seoHeading: "Website Design for Residential Electricians",
  },

  {
    slug: "solar-inverter-services",
    name: "Solar & inverter services",
    short:
      "Solar installers helping homeowners understand their energy options.",
    headline:
      "Make your solar expertise clear before the first consultation.",
    problem:
      "Homeowners considering solar panels, inverters or battery storage need to understand their options. Your website should explain your services and show the quality of your installations.",
    visitorThinks: [
      "Can they install a system for my home?",
      "Do they work with the equipment I need?",
      "Can I see examples of completed installations?",
    ],
    weBuild: [
      "Dedicated pages for solar, inverters and battery storage",
      "Installation galleries and residential project case studies",
      "Explanations of system options and installation processes",
      "Consultation and quote request forms",
    ],
    art: "solar-man",
    meta:
      "Website design for residential solar and inverter companies, with installation galleries, service explanations and consultation enquiries.",

    primaryKeyword: "Solar Company Website Design",
    seoTitle: "Solar Company Website Design for Installers | Worbix",
    seoDescription:
      "Website design for residential solar installation companies. Showcase solar panels, inverters and battery storage solutions and generate installation enquiries.",
    seoHeading: "Website Design for Solar Installation Companies",
  },

  {
    slug: "termite-treatment",
    name: "Pest control & termite treatment",
    short:
      "Property protection businesses helping homeowners prevent and deal with infestations.",
    headline:
      "Protect homes from problems homeowners cannot always see.",
    problem:
      "Homeowners want to understand the pest problem, the treatment process and what happens after an inspection. Clear information helps establish confidence before they request help.",
    visitorThinks: [
      "Can they identify and treat the pest problem?",
      "Do they handle termite inspections and prevention?",
      "What should I expect during treatment?",
    ],
    weBuild: [
      "Service pages for pest control, termite inspection and treatment",
      "Explanations of treatment and prevention processes",
      "Educational content addressing common homeowner concerns",
      "Simple inspection and service enquiry forms",
    ],
    art: "pest-control",
    meta:
      "Website design for residential pest control and termite treatment companies, with service explanations, educational content and inspection enquiries.",

    primaryKeyword: "Pest Control Website Design",
    seoTitle: "Pest Control Website Design for Contractors | Worbix",
    seoDescription:
      "Website design for residential pest control and termite treatment companies. Explain your services, showcase your expertise and generate inspection enquiries.",
    seoHeading: "Website Design for Pest Control Companies",
  },

  {
    slug: "handyman-services",
    name: "Handyman services",
    short:
      "Skilled professionals handling everyday repairs and improvements around the home.",
    headline:
      "Show homeowners the jobs you handle and make it easy to request help.",
    problem:
      "Handyman businesses often offer many different services. Without a clear structure, homeowners may struggle to understand what you do or whether you can handle their particular job.",
    visitorThinks: [
      "Can they handle the repair I need?",
      "Do they take on small jobs as well as larger ones?",
      "Can I see examples of their work?",
    ],
    weBuild: [
      "Organised service pages covering common home repairs",
      "Before-and-after project galleries",
      "Clear information about the jobs you accept",
      "Simple quote request and contact forms",
    ],
    art: "handy-man",
    meta:
      "Website design for residential handyman businesses, with organised service pages, project galleries and easy quote requests.",

    primaryKeyword: "Handyman Website Design",
    seoTitle: "Handyman Website Design for Home Repair Businesses | Worbix",
    seoDescription:
      "Professional website design for residential handyman businesses. Showcase home repairs, maintenance services and completed projects while making quote requests easy.",
    seoHeading: "Website Design for Handyman Businesses",
  },

  {
    slug: "landscaping",
    name: "Landscaping",
    short:
      "Landscapers transforming outdoor spaces into places homeowners enjoy.",
    headline:
      "Your outdoor projects deserve a website that shows their full potential.",
    problem:
      "Landscaping is a visual service. Homeowners want to see finished gardens, outdoor spaces and examples that match their preferences before contacting a company.",
    visitorThinks: [
      "Can they create the kind of outdoor space I want?",
      "Can I see their previous landscaping projects?",
      "Do they cover my area?",
    ],
    weBuild: [
      "Image-led galleries showcasing completed outdoor projects",
      "Service pages for garden design and landscaping",
      "Clear information about installation and maintenance",
      "Consultation and site visit request forms",
    ],
    art: "landscaping",
    meta:
      "Website design for residential landscaping companies, with project galleries, garden service pages and consultation request forms.",
  },

  {
    slug: "lawn-care",
    name: "Lawn care & garden maintenance",
    short:
      "Lawn care professionals helping homeowners keep their outdoor spaces looking their best.",
    headline:
      "Make it easy for homeowners to see how you can care for their outdoor space.",
    problem:
      "Homeowners comparing lawn care providers want to know which services are available, how often maintenance can be arranged and whether the company serves their area.",
    visitorThinks: [
      "Can they maintain a lawn like mine?",
      "Do they offer regular maintenance?",
      "Can I arrange a one-off visit?",
    ],
    weBuild: [
      "Pages for lawn mowing, maintenance and garden care",
      "Service options for recurring and one-off work",
      "Before-and-after lawn and garden photos",
      "Easy service request and contact options",
    ],
    art: "lawn-care",
    meta:
      "Website design for residential lawn care and garden maintenance businesses, with service pages, project photos and easy booking enquiries.",
  },

  {
    slug: "cleaning-services",
    name: "Residential cleaning",
    short:
      "Cleaning companies helping homeowners keep their living spaces fresh and organised.",
    headline:
      "Show homeowners what a professionally cleaned space can look like.",
    problem:
      "People choosing a home cleaning service want to understand what is included, how to arrange a visit and whether the service fits their home and schedule.",
    visitorThinks: [
      "What types of cleaning do they offer?",
      "Can I arrange a one-time or regular clean?",
      "How do I request a quote?",
    ],
    weBuild: [
      "Service pages for regular, deep and move-in cleaning",
      "Clear descriptions of what each service includes",
      "Galleries that demonstrate your attention to detail",
      "Quote and cleaning enquiry forms",
    ],
    art: "cleaning-services",
    meta:
      "Website design for residential cleaning companies, with clear cleaning service pages, service information and quote request forms.",
  },

  {
    slug: "pressure-washing",
    name: "Pressure washing",
    short:
      "Exterior cleaning professionals restoring driveways, patios and outdoor surfaces.",
    headline:
      "Let homeowners see the difference your cleaning work makes.",
    problem:
      "Pressure washing is easy to understand when customers can see the results. Strong before-and-after photography and clear service descriptions help homeowners recognise the value of your work.",
    visitorThinks: [
      "Can they clean my driveway, patio or exterior walls?",
      "Can I see the results of previous jobs?",
      "Do they serve my property location?",
    ],
    weBuild: [
      "Before-and-after galleries of completed cleaning jobs",
      "Service pages for driveways, patios and exterior surfaces",
      "Information about residential cleaning services",
      "Simple quote request forms",
    ],
    art: "pressure-washing",
    meta:
      "Website design for residential pressure washing businesses, with before-and-after galleries, service pages and quote enquiries.",
  },

  {
    slug: "painting-decorating",
    name: "Painting & decorating",
    short:
      "Painters and decorators transforming the look and feel of homes.",
    headline:
      "Good finishing deserves to be seen. Put your best work in front of homeowners.",
    problem:
      "Homeowners want to see the quality of a painter's finish and understand which interior and exterior services are available. A good project gallery can make that decision easier.",
    visitorThinks: [
      "Do they handle interior and exterior painting?",
      "Can I see the quality of their finishes?",
      "Can they work on the rooms or property I have?",
    ],
    weBuild: [
      "Separate pages for interior and exterior painting",
      "Project galleries showing completed rooms and properties",
      "Information about preparation and finishing services",
      "Straightforward quote request forms",
    ],
    art: "painting-decorating",
    meta:
      "Website design for residential painting and decorating contractors, with project galleries, service pages and quote request forms.",
  },

  {
    slug: "flooring",
    name: "Flooring",
    short:
      "Flooring professionals helping homeowners choose and install the right finish.",
    headline:
      "Help homeowners picture the finished floor before they choose a contractor.",
    problem:
      "Flooring customers often compare materials, styles and installation quality. Your website should show completed work and explain the flooring options you provide.",
    visitorThinks: [
      "What flooring types do they install?",
      "Can I see examples of completed installations?",
      "Can they help me choose the right flooring?",
    ],
    weBuild: [
      "Pages for the flooring types and installation services you offer",
      "Project galleries showing different finishes",
      "Useful information about the installation process",
      "Consultation and quote request forms",
    ],
    art: "flooring",
    meta:
      "Website design for residential flooring companies, with flooring service pages, installation galleries and quote enquiries.",
  },

  {
    slug: "gutter-services",
    name: "Gutter services",
    short:
      "Gutter specialists helping homeowners protect their roofs and properties from water damage.",
    headline:
      "Show homeowners why well-maintained gutters matter.",
    problem:
      "Homeowners may not notice gutter problems until water damage appears. They need to understand the services you provide and how to arrange an inspection or repair.",
    visitorThinks: [
      "Can they repair or replace my gutters?",
      "Do they offer gutter cleaning?",
      "Can I arrange an inspection?",
    ],
    weBuild: [
      "Service pages for gutter cleaning, repairs and installation",
      "Photos of completed gutter projects",
      "Information about common gutter problems",
      "Easy inspection and quote request forms",
    ],
    art: "gutter-services",
    meta:
      "Website design for residential gutter companies, with cleaning, repair and installation service pages and inspection enquiries.",
  },

  {
    slug: "windows-and-doors",
    name: "Windows & doors",
    short:
      "Window and door installers helping homeowners improve comfort, appearance and security.",
    headline:
      "Help homeowners see the difference new windows and doors can make.",
    problem:
      "Customers want to compare styles, understand installation options and see the quality of previous work before inviting an installer to their home.",
    visitorThinks: [
      "Do they install the window or door style I want?",
      "Can I see examples of their installations?",
      "Can they provide a quote for my home?",
    ],
    weBuild: [
      "Pages for window and door installation services",
      "Galleries showing styles and completed projects",
      "Clear explanations of available options",
      "Quote request forms for homeowners",
    ],
    art: "windows-and-doors",
    meta:
      "Website design for residential window and door installation companies, with product and service information, project galleries and quote forms.",
  },

  {
    slug: "fence-installation",
    name: "Fencing",
    short:
      "Fence contractors improving privacy, boundaries and outdoor spaces.",
    headline:
      "Show homeowners the fences you can build around their property.",
    problem:
      "Homeowners want to compare fence styles, materials and installation quality. Clear service information and real project photos help them decide who to contact.",
    visitorThinks: [
      "What fence styles and materials do they install?",
      "Can I see examples of completed fences?",
      "Do they cover my property location?",
    ],
    weBuild: [
      "Pages for fence installation and repair services",
      "Project galleries organised by fence style",
      "Information about available materials and options",
      "Straightforward quote request forms",
    ],
    art: "fence-installation",
    meta:
      "Website design for residential fencing contractors, with fence installation pages, project galleries and quote request forms.",
  },

  {
    slug: "garage-door-services",
    name: "Garage door services",
    short:
      "Garage door professionals installing, repairing and maintaining home garage doors.",
    headline:
      "Make it clear who homeowners can call when their garage door stops working.",
    problem:
      "Homeowners may need an urgent repair or be planning a new garage door installation. They need clear information about your services and an easy way to reach you.",
    visitorThinks: [
      "Can they repair my garage door?",
      "Do they install new garage doors?",
      "Can I arrange a service visit?",
    ],
    weBuild: [
      "Pages for garage door repairs, installation and maintenance",
      "Clear descriptions of the door types you handle",
      "Prominent contact options for repair enquiries",
      "Simple service request forms",
    ],
    art: "garage-door-services",
    meta:
      "Website design for residential garage door companies, with repair and installation pages and easy service request options.",
  },

  {
    slug: "tree-services",
    name: "Tree services",
    short:
      "Tree care professionals helping homeowners maintain safe and attractive outdoor spaces.",
    headline:
      "Put your tree care services and completed work in clear view.",
    problem:
      "Homeowners want to understand which tree services are available, whether their property is covered and how to request an assessment.",
    visitorThinks: [
      "Can they handle the tree work I need?",
      "Do they offer pruning and removal?",
      "Can I request an assessment?",
    ],
    weBuild: [
      "Service pages for pruning, trimming and tree removal",
      "Project photos showing completed tree work",
      "Clear information about residential services",
      "Assessment and quote request forms",
    ],
    art: "tree-services",
    meta:
      "Website design for residential tree service companies, with tree care service pages, project photos and assessment enquiries.",
  },

  {
    slug: "pool-services",
    name: "Pool services",
    short:
      "Pool professionals helping homeowners install, maintain and enjoy their swimming pools.",
    headline:
      "Show homeowners how you help keep their pools ready to enjoy.",
    problem:
      "Pool owners want to know whether you handle installation, repairs or regular maintenance. A clear website helps them find the right service and request help.",
    visitorThinks: [
      "Do they install or maintain residential pools?",
      "Can they repair my pool?",
      "Do they offer regular pool cleaning?",
    ],
    weBuild: [
      "Pages for pool installation, cleaning and maintenance",
      "Project galleries showcasing completed pools",
      "Information about repair and maintenance services",
      "Consultation and service request forms",
    ],
    art: "pool-services",
    meta:
      "Website design for residential pool companies, with pool installation, cleaning and maintenance pages and service enquiries.",
  },

  {
    slug: "appliance-repair",
    name: "Home appliance repair",
    short:
      "Appliance repair professionals helping homeowners get essential household equipment working again.",
    headline:
      "When a household appliance breaks down, make the next step simple.",
    problem:
      "Homeowners want to know which appliances you repair, which brands you handle and how to arrange a service visit. A confusing website can send them elsewhere.",
    visitorThinks: [
      "Do they repair my type of appliance?",
      "Do they work with my appliance brand?",
      "Can I arrange a repair visit?",
    ],
    weBuild: [
      "Pages for the household appliances you repair",
      "Clear information about repair and maintenance services",
      "Brand and service information where applicable",
      "Easy repair request and contact forms",
    ],
    art: "appliance-repair",
    meta:
      "Website design for residential appliance repair businesses, with appliance service pages, repair information and easy service requests.",
  },

  {
    slug: "property-maintenance",
    name: "Home maintenance",
    short:
      "Property maintenance professionals helping homeowners keep their homes in good condition.",
    headline:
      "Make your range of home maintenance services easy to understand.",
    problem:
      "Home maintenance businesses often handle several types of work. Without an organised website, homeowners may not realise that you can help with their particular needs.",
    visitorThinks: [
      "What home maintenance jobs do they handle?",
      "Can I arrange ongoing maintenance?",
      "Can they help with several jobs around my home?",
    ],
    weBuild: [
      "Organised service pages for the work you provide",
      "Information about recurring and one-off maintenance",
      "Project galleries showing completed home repairs",
      "Simple quote and maintenance request forms",
    ],
    art: "property-maintenance",
    meta:
      "Website design for residential property maintenance businesses, with organised service pages, project galleries and maintenance enquiries.",
  },

  {
    slug: "home-improvement",
    name: "Home improvement",
    short:
      "Home improvement contractors bringing different residential services together.",
    headline:
      "You do a lot of things well. Your website should keep it organised.",
    problem:
      "General home improvement businesses offer a range of services, which can make a website feel cluttered or vague. Visitors need to understand what you do and whether you can handle their project.",
    visitorThinks: [
      "Do they take on the type of home project I need?",
      "Can I see examples of their work?",
      "What is the easiest way to request a quote?",
    ],
    weBuild: [
      "A clear services structure that groups different jobs",
      "A project gallery organised by type of work",
      "Dedicated information for your main services",
      "Quote request forms that help customers describe their projects",
    ],
    art: "home-improvement",
    meta:
      "Website design for residential home improvement contractors, with organised service pages, project galleries and quote request forms.",
  },
];

export const industryBySlug = (slug: string) =>
  industries.find((industry) => industry.slug === slug);
