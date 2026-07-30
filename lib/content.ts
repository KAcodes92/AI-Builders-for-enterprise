/**
 * SINGLE SOURCE OF TRUTH FOR ALL PAGE COPY.
 *
 * Every string below is verbatim from the approved content document (v2 +
 * Addendum A). Components import from here and never hardcode copy, so a
 * marketing edit is a one-file change and content fidelity is auditable by
 * diffing this file alone.
 *
 * `TBD` marks figures that are not yet resolved. They render as a visibly
 * flagged chip so the page cannot ship with an unverified number in it.
 */

export const TBD = "[X]%" as const;

export const meta = {
  title:
    "AI Builders for Enterprise | Top 1% AI Talent, Workforce Assessment & Orchestration",
  description:
    "Source top 1% AI talent from a 300K+ community, validate and upskill your existing workforce, and orchestrate both in one system. Employees, contractors and freelancers with global compliance managed.",
} as const;

export const nav = {
  brandName: "AI BUILDERS",
  brandTag: "For Enterprise",
  links: [
    { label: "Capabilities", href: "#capabilities" },
    { label: "Talent Network", href: "#network" },
    { label: "Talent Tier", href: "#tier" },
    { label: "Engagement Models", href: "#engagement" },
    { label: "Workforce Assessment", href: "#modernize" },
    { label: "FAQ", href: "#faq" },
  ],
  cta: "Request a consultation",
} as const;

export const hero = {
  eyebrow: "Top 1% AI Talent · Workforce Assessment · Orchestration",
  heading:
    "Great AI products are built by great AI talent. What is your AI talent strategy?",
  lede: "AI Builders is the largest global community of AI experts — 300K+ specialists, aggregated, curated, vetted or upskilled in current AI technologies, and admitted only against a top 1% entry standard. Source the AI capability you do not have, validate and modernize the workforce you already do, and orchestrate both through a single platform.",
  ctaPrimary: "Request a consultation",
  ctaSecondary: "Review capabilities",
  note: "Employees, contractors and freelancers · Global compliance managed",
  panel: {
    title: "AI Builders Platform",
    status: "Operational",
    rows: [
      { k: "Talent sourcing", v: "300K+ community · high trust skill scores", icon: "users" },
      { k: "Entry standard", v: "Top 1% · three-stage technical filter", icon: "filter" },
      { k: "Screening", v: "AI voice agent · AI video interview · human decisioning", icon: "audio" },
      { k: "Engagement", v: "Employee · Contractor · Freelancer", icon: "contract" },
      { k: "Compliance", v: "Global", icon: "globe" },
      { k: "Assessment", v: "6-dimensional AI skills validation", icon: "gauge" },
      { k: "Upskilling", v: "100+ AI training courses", icon: "book" },
      { k: "Orchestration", v: "Custom AI agents", icon: "network" },
    ],
    footLeft: "Hoonr · Pyramid Consulting",
    footRightLabel: "Status:",
    footRightValue: "Active",
  },
} as const;

export const metrics = [
  { value: 300, suffix: "K+", label: "AI experts in the community", icon: "users" },
  { value: null, suffix: null, label: "Acceptance rate", icon: "filter" },
  { value: 100, suffix: "+", label: "AI training courses", icon: "book" },
  { value: 6, suffix: "", label: "Assessment dimensions", icon: "gauge" },
] as const;

export const capabilities = {
  eyebrow: "Three capabilities. One platform.",
  heading:
    "Build, Modernize and Orchestrate — delivered as a single system rather than three vendors.",
  lede: "Most organizations address AI workforce readiness through separate, uncoordinated programmes: a staffing vendor for hiring, a learning provider for upskilling, a systems integrator for automation. The result is three contracts, three data sets and no consolidated view of AI capability. AI Builders delivers all three from one platform.",
  pillars: [
    {
      name: "Build",
      icon: "build",
      heading: "Source the AI talent you do not have.",
      body: "Access to a 300K+ community admitted against a top 1% entry standard, covering the AI roles conventional sourcing channels return poor signal against.",
      list: [
        "Forward Deployed Engineers",
        "Machine Learning Engineers",
        "Prompt Engineers",
        "Agentic AI Developers",
      ],
    },
    {
      name: "Modernize",
      icon: "modernize",
      heading: "Validate and upgrade the workforce you already have.",
      body: "Multi-dimensional AI skills validation across existing teams, mapped to targeted upskilling from a catalogue of 100+ AI courses.",
      list: ["Multi-dimensional AI skills validation", "AI upskilling"],
    },
    {
      name: "Orchestrate",
      icon: "orchestrate",
      heading: "Deploy AI agents alongside both.",
      body: "Custom AI agents configured to your workflows, operating with your human workforce rather than parallel to it.",
      list: ["Custom AI agents"],
    },
  ],
  strip: ["True AI workforce orchestration", "All in one system"],
} as const;

export const roles = {
  eyebrow: "Build · Role coverage",
  heading: "Coverage across every AI role currently in demand.",
  lede: "AI roles have outpaced conventional talent supply chains. Most of these titles did not exist in a standard job architecture three years ago, and generalist sourcing channels return poor signal against them. The AI Builders community is organized by current AI specialization, so a requisition returns qualified candidates rather than keyword matches.",
  columns: { role: "Role", scope: "Scope" },
  rows: [
    {
      role: "Forward Deployed Engineers",
      scope:
        "Customer-embedded engineers who implement and adapt AI systems within the client environment.",
    },
    {
      role: "Prompt Engineers",
      scope:
        "Specialists in model behaviour, reliability and output consistency in production settings.",
    },
    {
      role: "Machine Learning Engineers",
      scope: "Model training, fine-tuning, deployment and production operation at scale.",
    },
    {
      role: "Data Scientists",
      scope: "Applied modelling, experimentation and analysis against enterprise data.",
    },
    {
      role: "Data Labeling Experts",
      scope: "Domain-accurate annotation at training-pipeline volume.",
    },
    {
      role: "Additional AI roles",
      scope:
        "Agentic AI development, MLOps and GPU infrastructure, AI security, applied research.",
    },
  ],
  cta: "Share your open requisitions",
} as const;

export const network = {
  eyebrow: "Build · Talent network",
  heading: "A 300K+ community, admitted against a standard most applicants do not clear.",
  lede: "Community size alone is not a differentiator; database size correlates poorly with placement quality. What determines shortlist quality is how the pool is assembled and maintained. Every expert in the AI Builders community is aggregated, curated, vetted or upskilled in current AI technologies, and carries a high trust skill score before entering a client shortlist.",
  stages: [
    {
      name: "Aggregated",
      icon: "aggregate",
      body: "Sourced globally across the AI ecosystem rather than from a single geography or channel.",
      hasTbd: false,
    },
    {
      name: "Curated",
      icon: "curate",
      body: "Classified by current AI specialization, maintained as the discipline changes.",
      hasTbd: false,
    },
    {
      name: "Vetted",
      icon: "vet",
      body: "Three-stage evaluation prior to entry — screening interview, cognitive aptitude assessment and real-world build. {TBD} of applicants are admitted.",
      hasTbd: true,
    },
    {
      name: "Upskilled",
      icon: "upskill",
      body: "Near-threshold candidates are trained to standard in current AI technologies rather than discarded.",
      hasTbd: false,
    },
  ],
  strip: ["300K+ AI experts", "High trust skill scores", "Continuously maintained"],
} as const;

export const tier = {
  eyebrow: "Build · Talent tier",
  heading: "You are not hiring from the market. You are hiring from the top 1% of it.",
  ledeBefore:
    "Every candidate presented to you has cleared an entry standard that most applicants do not. AI Builders operates a three-stage technical filter with a ",
  ledeAfter:
    " acceptance rate, applied before anyone enters the community. That filter exists to serve members — it is what makes membership worth holding. The commercial consequence is that our shortlists start where most vendors' shortlists finish.",
  cards: [
    {
      icon: "filter",
      heading: "A filter applied before shortlisting, not during it",
      body: "Conventional vendors screen against your requisition. We screen for community entry, independently of any client requirement. By the time a role reaches us, candidate quality is already established, and the work is matching rather than qualifying.",
      span: "wide" as const,
    },
    {
      icon: "shield",
      heading: "A standard candidates compete to meet",
      body: "Membership is a credential our members value and protect, which is why the acceptance rate has not been relaxed. That dynamic sustains inbound quality without paid sourcing, and it is why the community continues to attract senior AI talent.",
      span: "narrow" as const,
    },
    {
      icon: "verified",
      heading: "Verified capability, not represented capability",
      body: "Entry requires a screening interview, a cognitive aptitude assessment and a real-world build. Every profile carries a high trust skill score derived from demonstrated work, not from a self-reported résumé.",
      span: "narrow" as const,
    },
  ],
  strip: ["{TBD} acceptance rate", "Three-stage technical filter", "100% merit-based"],
} as const;

export const screening = {
  eyebrow: "Build · Screening methodology",
  heading: "AI-enabled screening at scale, with human decisioning at every stage.",
  lede: "Maintaining accurate, current data across a community of this size is not achievable through manual recruiter capacity alone. Deep candidate engagement is powered by our AI voice agent and AI video interview, with constant human decisioning throughout the process. Automation provides reach and consistency. Recruiters retain the decisions.",
  steps: [
    {
      n: "01",
      icon: "voice",
      heading: "AI Voice Agent",
      body: "Conversational outreach and first-pass screening at community scale. Captures availability, role interest, current technology stack and engagement preference through a live conversation rather than a form response.",
    },
    {
      n: "02",
      icon: "video",
      heading: "AI Video Interview",
      body: "Structured technical and communication assessment applied consistently across candidates. Produces comparable output for hiring manager review rather than variable notes from different interviewers.",
    },
    {
      n: "03",
      icon: "human",
      heading: "Human decisioning throughout",
      body: "Candidates are not advanced or rejected on automated output alone. Recruiters review, challenge and decide at each stage, and remain accountable for what reaches the client.",
    },
  ],
  strip: [
    "Automation for reach and consistency",
    "Human recruiters for judgement and accountability",
  ],
} as const;

export const engagement = {
  eyebrow: "Build · Engagement and compliance",
  heading:
    "Once the right resource or team is identified, the platform manages onboarding and compliance.",
  lede: "Identification is the visible part of the problem; engagement and compliance are where AI hiring programmes typically stall, particularly across borders. The AI Builders platform onboards selected experts under the engagement model appropriate to the work, with global compliance managed.",
  cards: [
    {
      icon: "employee",
      chip: "Permanent",
      heading: "Employees",
      body: "Permanent hires onboarded with employment, payroll and benefits administered in-country.",
    },
    {
      icon: "contractor",
      chip: "Contract",
      heading: "Contractors",
      body: "Contract and contract-to-hire engagements with worker classification, contracting and payment managed end to end.",
    },
    {
      icon: "freelancer",
      chip: "Project",
      heading: "Freelancers",
      body: "Project-based and specialist engagements for defined scopes of work, under the same compliance standards applied to permanent hires.",
    },
  ],
  strip: [
    "Global compliance",
    "Worker classification",
    "Contracting",
    "Payroll",
    "In-country employment",
  ],
} as const;

export const modernize = {
  eyebrow: "Modernize · Assessment and upskilling",
  heading:
    "External hiring addresses capability gaps at the margin. Your existing workforce determines the outcome.",
  lede: "For most organizations, the majority of AI capability has to come from people already on the payroll. Our proprietary multi-dimensional AI assessment validates core skills including reasoning, judgement and learning across your current workforce, and maps each individual to relevant training from a catalogue of 100+ AI courses.",
  blocks: [
    {
      kicker: "6-Dimensional AI Assessment",
      icon: "gauge",
      heading: "A defensible view of AI readiness, not self-reported confidence.",
      body: "A proprietary instrument that validates the core skills determining whether an individual can work effectively with AI systems. Assessed dimensions include reasoning, judgement and learning. Output is comparable across teams, functions and locations, giving HR leadership an organizational readiness position it can act on.",
    },
    {
      kicker: "100+ AI Training Courses",
      icon: "book",
      heading: "Every employee receives a path, not a score.",
      body: "Assessment output maps directly to a catalogue of 100+ AI training courses. This is the step that converts a validated capability gap into a modernized workforce, and the reason assessment does not end as a report nobody acts on.",
    },
  ],
  strip: ["Assess", "Validate", "Map to training", "Re-assess"],
  /**
   * Only three of the six dimensions are named in approved source material.
   * The remaining three render as explicit unconfirmed axes rather than
   * invented names. Values are uniform placeholders — not scores.
   */
  chart: {
    caption: "Illustrative axes. Placeholder values, not assessment scores.",
    confirmed: ["Reasoning", "Judgement", "Learning"],
    unconfirmed: ["Dimension 4", "Dimension 5", "Dimension 6"],
    unconfirmedNote: "Three dimensions pending confirmation",
  },
} as const;

export const orchestrate = {
  eyebrow: "Orchestrate · Custom AI agents",
  heading: "Custom AI agents, deployed alongside your human workforce.",
  lede: "A future-ready workforce is blended: hired specialists, upskilled employees and AI agents operating within the same workflows. AI Builders supports custom AI agents configured to your processes, completing the orchestration model rather than adding another disconnected system.",
  /** Node labels are drawn verbatim from the lede above — nothing invented. */
  nodes: [
    { label: "Hired specialists", icon: "specialists" },
    { label: "Upskilled employees", icon: "employees" },
    { label: "AI agents", icon: "agents" },
  ],
  nodeCaption: "Operating within the same workflows",
} as const;

export const stakeholders = {
  eyebrow: "Built for the people accountable for it",
  heading: "Three stakeholders. Three different problems. One platform.",
  personas: [
    {
      icon: "hr",
      heading: "HR and workforce leadership",
      body: "A defensible, comparable view of AI readiness across the organization, and a route from assessment to training that produces measurable change. Engagement flexibility across employees, contractors and freelancers, with global compliance managed rather than owned by your team.",
    },
    {
      icon: "ta",
      heading: "Talent Acquisition",
      body: "Access to a pre-vetted AI community admitted against a top 1% standard, rather than open-market sourcing against roles that return poor signal. Screening depth delivered through AI voice and video engagement with human decisioning, so shortlists arrive assessed rather than assembled.",
    },
    {
      icon: "hm",
      heading: "Hiring managers",
      body: "Candidates evaluated consistently against the same technical and communication standard before reaching you, with skill scores attached. Every candidate has cleared a real-world build assessment before reaching your shortlist.",
    },
  ],
} as const;

export const faq = {
  eyebrow: "Frequently asked",
  heading: "Common questions from enterprise buyers.",
  items: [
    {
      q: 'What does "top 1%" mean in practice, and how is it determined?',
      a: "Entry to the AI Builders community requires clearing a three-stage assessment: a screening interview, a cognitive aptitude test and a real-world build against production-realistic problems. Admission is {TBD} and entirely merit-based. The standard is applied independently of any client requirement, which means candidate quality is established before a requisition ever reaches us.",
    },
    {
      q: "How large is the community and how is it maintained?",
      a: "The AI Builders community comprises 300K+ AI experts globally. Members are aggregated, curated, vetted or upskilled in current AI technologies, and carry a high trust skill score. The community is maintained continuously through ongoing engagement rather than refreshed periodically.",
    },
    {
      q: "What is the screening methodology?",
      a: "Deep candidate engagement combines an AI voice agent for conversational screening and an AI video interview for structured assessment, with constant human decisioning throughout the process. Automated tooling handles reach and consistency; recruiters make advancement decisions and remain accountable for candidate quality.",
    },
    {
      q: "Which engagement models are supported?",
      a: "Employees, contractors and freelancers. The platform manages onboarding under whichever model suits the engagement, including worker classification, contracting, payroll and in-country employment, with global compliance managed.",
    },
    {
      q: "We are not only hiring — how does this apply to our existing workforce?",
      a: "Our proprietary 6-dimensional AI assessment validates core skills including reasoning, judgement and learning across current employees, and maps individuals to relevant courses from a catalogue of 100+ AI training programmes. Assessment output is comparable across functions and locations.",
    },
    {
      q: "What does orchestration mean in practice?",
      a: "Three capabilities delivered as one system: sourcing the AI talent you lack, validating and upskilling the workforce you have, and deploying custom AI agents alongside both. The intent is a single operating view of AI capability rather than three separate programmes.",
    },
    {
      q: "How does an engagement start?",
      a: "Through a consultation covering your open AI roles, your existing workforce profile, and target engagement models. We then map requirements against community coverage and platform capability.",
    },
  ],
} as const;

export const finalCta = {
  eyebrow: "True AI workforce orchestration — in action",
  heading: "Start with a consultation.",
  lede: "Build the AI capability you do not have. Modernize the workforce you already do. Orchestrate both, in one system.",
  cta: "Request a consultation",
  ref: "aibuilderscommunity.com",
  lockup: {
    left: "AI Builders",
    right: "Hoonr",
    tagline: "Total Workforce Orchestration… in action",
  },
} as const;

export const footer = {
  brand: "Hoonr.",
  brandTag: "Global Talent Exchange",
  newsletterHeading: "Stay in the loop",
  newsletterBody:
    "Get updates on talent trends, product news, and hiring insights delivered to your inbox.",
  inputPlaceholder: "Work email",
  submit: "Subscribe",
  legal:
    "© 2026 Hoonr. All rights reserved. Hoonr is a division of Pyramid Consulting, Inc.",
  links: [
    { label: "Terms & Condition", href: "#" },
    { label: "Privacy Policy", href: "#" },
  ],
} as const;
