export interface MaturityLevel {
  name: string;
  color: string;
  description: string;
  textColor: string;
  badgeClass: string;
  badgeDescription: string;
  nextStep: string;
}

export const getMaturityLevel = (percentage: number): MaturityLevel => {
  if (percentage <= 20) {
    return {
      name: 'Initial',
      color: 'hsl(var(--maturity-initial))',
      description: 'Foundations not yet in place',
      textColor: 'text-maturity-initial-accessible',
      badgeClass: 'bg-maturity-initial-tint',
      badgeDescription: "Foundations needed",
      nextStep: "Focus first on deriving material controls from your principal risks and agreeing who owns the framework. Your board will need evidence before it can make its declaration."
    };
  }
  if (percentage <= 40) {
    return {
      name: 'Developing',
      color: 'hsl(var(--maturity-developing))',
      description: 'Basic processes in place, significant gaps remain',
      textColor: 'text-maturity-developing-accessible',
      badgeClass: 'bg-maturity-developing-tint',
      badgeDescription: "Significant gaps",
      nextStep: "Close the biggest gaps in how material controls are identified, tested and evidenced, and agree how the board will reach its conclusion."
    };
  }
  if (percentage <= 60) {
    return {
      name: 'Defined',
      color: 'hsl(var(--maturity-defined))',
      description: 'Documented processes, gaps in evidence or board reporting',
      textColor: 'text-maturity-defined-accessible',
      badgeClass: 'bg-maturity-defined-tint',
      badgeDescription: "Good progress, gaps remain",
      nextStep: "Strengthen the evidence that material controls operated effectively, and run a dry run of the year-end assessment and board reporting."
    };
  }
  if (percentage <= 80) {
    return {
      name: 'Managed',
      color: 'hsl(var(--maturity-managed))',
      description: 'Well-evidenced processes, declaration process being tested',
      textColor: 'text-maturity-managed-accessible',
      badgeClass: 'bg-maturity-managed-tint',
      badgeDescription: "Strong position",
      nextStep: "Test the full declaration process, including a mock declaration and how any ineffective material control would be reported."
    };
  }
  return {
    name: 'Optimised',
    color: 'hsl(var(--maturity-optimised))',
    description: 'Embedded, evidenced and sustained across declaration cycles',
    textColor: 'text-maturity-optimised-accessible',
      badgeClass: 'bg-maturity-optimised-tint',
      badgeDescription: "Well evidenced",
      nextStep: "Sustain the cycle: keep evidence current, refresh your material controls as risks change, and apply lessons from each declaration."
  };
};

export interface DomainScore {
  name: string;
  score: number;
  percentage: number;
}

export const getPriorityGaps = (sectionScores: DomainScore[]): DomainScore[] => {
  return [...sectionScores]
    .filter(section => section.percentage <= 80)
    .sort((a, b) => a.percentage - b.percentage)
    .slice(0, 3);
};

export const getPriorityAction = (percentage: number): 'build' | 'strengthen' =>
  percentage < 50 ? 'build' : 'strengthen';

interface DomainGuidance {
  whyItMatters: string;
  build: string;
  strengthen: string;
  support: string;
}

const domainGuidance: Record<string, DomainGuidance> = {
  "Risk Governance Framework": {
    "whyItMatters": "Provision 29 asks the board to monitor the framework and review its effectiveness at least annually. Material controls should flow from clearly owned principal risks.",
    "build": "Document the risk management and internal control framework, confirm second-line ownership, and link it to your principal risks and risk appetite.",
    "strengthen": "Refresh your principal risks with cyber and technology in scope, and make the link from principal risks to material controls explicit in board reporting.",
    "support": "Protecht ERM's control library, aligned to COSO and ISO 31000, can help structure the framework and map risks to controls."
  },
  "Material Controls Identification": {
    "whyItMatters": "The board decides which controls are material. The FRC prescribes no definition or number; most companies it has engaged with identify between 30 and 50.",
    "build": "Agree a board-approved definition of a material control and derive the population from your principal risks across financial, operational, reporting and compliance controls.",
    "strengthen": "Document the rationale for each material control, include material cyber, fraud, third-party and non-financial reporting controls where the risk warrants it, and have the population independently challenged before board approval.",
    "support": "Protecht's risk-control mapping can link each material control to the principal risks it addresses and keep the rationale in one place."
  },
  "Monitoring & Testing": {
    "whyItMatters": "The board declares whether material controls were effective at the balance sheet date, based on evidence from monitoring and review during the year.",
    "build": "Set a risk-based testing plan for each material control, define the evidence required, and agree how ineffective controls are assessed and remediated.",
    "strengthen": "Map first-, second- and third-line assurance to each material control, and assess deficiencies individually and in aggregate.",
    "support": "Protecht's testing workflows across the three lines can capture testing evidence and track issues through to remediation."
  },
  "Board Oversight": {
    "whyItMatters": "The annual report should explain how the board reached its conclusion, including the processes, evidence and assurance sources it considered.",
    "build": "Brief the board on the three elements of Provision 29 reporting and agree how committee work will be brought together to support the board's conclusion.",
    "strengthen": "Run a mock declaration with consolidated evidence and a stand-back review, draft a company-specific description of the assurance and challenge behind the conclusion, and agree how any ineffective material control would be reported.",
    "support": "Protecht's board-level reporting can bring control effectiveness, issues and remediation into one view for the board."
  },
  "Audit Committee Engagement": {
    "whyItMatters": "The external auditor does not give an opinion on the Provision 29 statement, so the committee relies on management, the second line and internal audit for comfort.",
    "build": "Update the committee's terms of reference for material controls and Provision 29, and set a regular cycle for reviewing material controls and deficiencies.",
    "strengthen": "Complete a dry run with the committee, track remediation through to retesting, and prepare the committee chair to explain any ineffective material control to shareholders.",
    "support": "Protecht's Risk-in-Motion view can connect controls with KRIs, incidents, issues and actions for the committee."
  }
};

export const getGapRecommendation = (sectionName: string, percentage: number) => {
  const guidance = domainGuidance[sectionName];
  if (!guidance) return undefined;
  return {
    whyItMatters: guidance.whyItMatters,
    nextStep: guidance[getPriorityAction(percentage)],
    support: guidance.support,
  };
};
