export interface QuestionOption {
  value: number;
  label: string;
}

export interface Question {
  id: string;
  text: string;
  options: QuestionOption[];
}

export interface Section {
  id: number;
  name: string;
  route: string;
  whyThisMatters: string;
  source: string;
  questions: Question[];
}

export const sections: Section[] = [
  {
    "id": 1,
    "name": "Risk Governance Framework",
    "route": "/assessment/section/1",
    "whyThisMatters": "Provision 29 asks the board to monitor the company's risk management and internal control framework and to review its effectiveness at least annually. Good reporting connects principal risks, risk appetite and material controls.",
    "source": "UK Corporate Governance Code 2024, Provision 29; FRC Annual Review of Corporate Governance Reporting, November 2026",
    "questions": [
      {
        "id": "q1",
        "text": "Does your organisation have a documented enterprise risk management (ERM) framework?",
        "options": [
          {
            "value": 0,
            "label": "No framework exists"
          },
          {
            "value": 1,
            "label": "Framework in development"
          },
          {
            "value": 2,
            "label": "Framework documented but not fully embedded"
          },
          {
            "value": 3,
            "label": "Framework embedded with annual review"
          },
          {
            "value": 4,
            "label": "Mature framework with continuous monitoring"
          }
        ]
      },
      {
        "id": "q2",
        "text": "How does your organisation identify and assess its principal risks, including cyber and technology risks?",
        "options": [
          {
            "value": 0,
            "label": "Ad-hoc identification only"
          },
          {
            "value": 1,
            "label": "Annual workshop-based assessment"
          },
          {
            "value": 2,
            "label": "Quarterly risk reviews with a risk register"
          },
          {
            "value": 3,
            "label": "Continuous monitoring with escalation protocols"
          },
          {
            "value": 4,
            "label": "Monitoring integrated with business processes and linked to risk appetite"
          }
        ]
      },
      {
        "id": "q3",
        "text": "Who owns the risk management and internal control framework?",
        "options": [
          {
            "value": 0,
            "label": "No clear ownership"
          },
          {
            "value": 1,
            "label": "Internal Audit owns it"
          },
          {
            "value": 2,
            "label": "Finance or a risk function with limited authority"
          },
          {
            "value": 3,
            "label": "A second-line risk and controls function with a clear reporting line to the board or a committee"
          },
          {
            "value": 4,
            "label": "Second-line ownership with executive sponsorship, and internal audit providing independent assurance"
          }
        ]
      },
      {
        "id": "q4",
        "text": "How frequently does your board review principal risks?",
        "options": [
          {
            "value": 0,
            "label": "Annually or less"
          },
          {
            "value": 1,
            "label": "Twice per year"
          },
          {
            "value": 2,
            "label": "Quarterly"
          },
          {
            "value": 3,
            "label": "Quarterly with deep dives on specific risks"
          },
          {
            "value": 4,
            "label": "Quarterly with deep dives, explicitly linked to risk appetite and material controls"
          }
        ]
      },
      {
        "id": "q5",
        "text": "Is your risk and internal control framework aligned to an established standard (for example the COSO Internal Control - Integrated Framework or ISO 31000)?",
        "options": [
          {
            "value": 0,
            "label": "No alignment to a standard"
          },
          {
            "value": 1,
            "label": "Partially aligned"
          },
          {
            "value": 2,
            "label": "Aligned"
          },
          {
            "value": 3,
            "label": "Aligned, with independent review"
          },
          {
            "value": 4,
            "label": "Aligned, independently reviewed and mapped to Provision 29 requirements"
          }
        ]
      }
    ]
  },
  {
    "id": 2,
    "name": "Material Controls Identification",
    "route": "/assessment/section/2",
    "whyThisMatters": "The board decides which controls are material. The FRC does not prescribe a definition or a number. Material controls can be financial, operational, reporting or compliance controls, and the FRC expects material cyber controls to be considered.",
    "source": "FRC Provision 29 Mythbusters, January and September 2026",
    "questions": [
      {
        "id": "q6",
        "text": "Has your organisation defined what constitutes a 'material control'?",
        "options": [
          {
            "value": 0,
            "label": "No definition exists"
          },
          {
            "value": 1,
            "label": "Working definition in draft"
          },
          {
            "value": 2,
            "label": "Definition documented but not approved"
          },
          {
            "value": 3,
            "label": "Board-approved definition"
          },
          {
            "value": 4,
            "label": "Board-approved definition with clear criteria linked to principal risks and risk appetite"
          }
        ]
      },
      {
        "id": "q7",
        "text": "How was your population of material controls determined?",
        "options": [
          {
            "value": 0,
            "label": "Not yet determined"
          },
          {
            "value": 1,
            "label": "Taken from existing control lists (for example key financial controls) only"
          },
          {
            "value": 2,
            "label": "Derived from principal risks, covering financial reporting only"
          },
          {
            "value": 3,
            "label": "Derived from principal risks across financial, operational, reporting and compliance controls"
          },
          {
            "value": 4,
            "label": "Derived from principal risks and risk appetite across all four categories, including cyber, with a documented rationale for each control"
          }
        ]
      },
      {
        "id": "q8",
        "text": "How do you link material controls to principal risks?",
        "options": [
          {
            "value": 0,
            "label": "No linkage exists"
          },
          {
            "value": 1,
            "label": "Informal linkage, not kept up to date"
          },
          {
            "value": 2,
            "label": "Documented linkage, updated occasionally"
          },
          {
            "value": 3,
            "label": "Documented linkage for every material control, reviewed when risks change"
          },
          {
            "value": 4,
            "label": "Documented linkage for every material control, kept current, with the impact of control failures on principal risks assessed and reviewed regularly"
          }
        ]
      },
      {
        "id": "q9",
        "text": "How is the selection of material controls challenged and approved?",
        "options": [
          {
            "value": 0,
            "label": "No review or challenge"
          },
          {
            "value": 1,
            "label": "Management self-assessment only"
          },
          {
            "value": 2,
            "label": "Review by the second-line risk function"
          },
          {
            "value": 3,
            "label": "Independent challenge by internal audit or an external adviser"
          },
          {
            "value": 4,
            "label": "Independent challenge, with the final population approved by the board or a board committee"
          }
        ]
      },
      {
        "id": "q10",
        "text": "Does your material controls population cover fraud risk, third-party and outsourced processes, and non-financial reporting?",
        "options": [
          {
            "value": 0,
            "label": "None of these areas has been considered"
          },
          {
            "value": 1,
            "label": "Considered informally, but not documented"
          },
          {
            "value": 2,
            "label": "One or two of these areas covered"
          },
          {
            "value": 3,
            "label": "All three areas assessed, with material controls included where the risk warrants it"
          },
          {
            "value": 4,
            "label": "All three areas assessed against principal risks, with the rationale for including or excluding controls documented and reviewed"
          }
        ]
      }
    ]
  },
  {
    "id": 3,
    "name": "Monitoring & Testing",
    "route": "/assessment/section/3",
    "whyThisMatters": "The board declares whether material controls were effective at the balance sheet date, based on evidence from its monitoring and review during the year. External assurance is a board decision, not a Code requirement.",
    "source": "FRC Annual Review of Corporate Governance Reporting, November 2026; FRC Provision 29 Mythbuster, January 2026",
    "questions": [
      {
        "id": "q11",
        "text": "How is the effectiveness of material controls assessed during the year?",
        "options": [
          {
            "value": 0,
            "label": "No formal assessment"
          },
          {
            "value": 1,
            "label": "Annual testing only"
          },
          {
            "value": 2,
            "label": "Semi-annual testing"
          },
          {
            "value": 3,
            "label": "Risk-based testing schedule throughout the year"
          },
          {
            "value": 4,
            "label": "Risk-based testing throughout the year, with continuous monitoring of higher-risk controls"
          }
        ]
      },
      {
        "id": "q12",
        "text": "Who performs material controls testing?",
        "options": [
          {
            "value": 0,
            "label": "No one currently"
          },
          {
            "value": 1,
            "label": "Control owners self-assess only"
          },
          {
            "value": 2,
            "label": "Self-assessment with second-line review"
          },
          {
            "value": 3,
            "label": "Second-line testing, with internal audit providing independent assurance"
          },
          {
            "value": 4,
            "label": "First-, second- and third-line assurance mapped to each material control"
          }
        ]
      },
      {
        "id": "q13",
        "text": "How do you record evidence that material controls operated effectively?",
        "options": [
          {
            "value": 0,
            "label": "No documentation"
          },
          {
            "value": 1,
            "label": "Evidence gathered only when requested"
          },
          {
            "value": 2,
            "label": "Evidence stored centrally, but not consistently linked to each control"
          },
          {
            "value": 3,
            "label": "Evidence linked to each material control and test in a single maintained record"
          },
          {
            "value": 4,
            "label": "Evidence captured as controls operate and are tested, linked to each material control, with a full audit trail"
          }
        ]
      },
      {
        "id": "q14",
        "text": "What happens when a material control is found to be ineffective?",
        "options": [
          {
            "value": 0,
            "label": "No formal process"
          },
          {
            "value": 1,
            "label": "Ad-hoc remediation"
          },
          {
            "value": 2,
            "label": "Documented remediation plans"
          },
          {
            "value": 3,
            "label": "Severity assessed, remediation tracked and escalated to management"
          },
          {
            "value": 4,
            "label": "Severity assessed individually and in aggregate, compensating controls considered, remediation retested and reported to the board"
          }
        ]
      },
      {
        "id": "q15",
        "text": "How quickly can you produce a current, reliable status report on material controls for the Audit Committee?",
        "options": [
          {
            "value": 0,
            "label": "Several weeks or more"
          },
          {
            "value": 1,
            "label": "Within two weeks, compiled and reconciled by hand"
          },
          {
            "value": 2,
            "label": "Within one week"
          },
          {
            "value": 3,
            "label": "Within a few days, from a maintained record"
          },
          {
            "value": 4,
            "label": "On demand, from a single maintained source of record"
          }
        ]
      }
    ]
  },
  {
    "id": 4,
    "name": "Board Oversight",
    "route": "/assessment/section/4",
    "whyThisMatters": "The declaration belongs to the board. The annual report should explain how the board reached its conclusion, including the processes, evidence and assurance it considered and where challenge was applied, and describe any material controls that were not effective.",
    "source": "FRC Annual Review of Corporate Governance Reporting, November 2026; FRC, Beyond the declaration, 2 December 2026",
    "questions": [
      {
        "id": "q16",
        "text": "Does your board receive regular reports on the effectiveness of material controls?",
        "options": [
          {
            "value": 0,
            "label": "No board reporting"
          },
          {
            "value": 1,
            "label": "Annual reporting only"
          },
          {
            "value": 2,
            "label": "Semi-annual reporting"
          },
          {
            "value": 3,
            "label": "Quarterly reporting"
          },
          {
            "value": 4,
            "label": "Quarterly reporting, with exceptions escalated between meetings"
          }
        ]
      },
      {
        "id": "q17",
        "text": "Has your board approved the organisation's material controls framework?",
        "options": [
          {
            "value": 0,
            "label": "No board involvement"
          },
          {
            "value": 1,
            "label": "Framework presented for information only"
          },
          {
            "value": 2,
            "label": "Framework discussed but not formally approved"
          },
          {
            "value": 3,
            "label": "Framework approved by the board"
          },
          {
            "value": 4,
            "label": "Approved, with an annual review of its effectiveness"
          }
        ]
      },
      {
        "id": "q18",
        "text": "How well does your board understand the three elements of its Provision 29 reporting?",
        "options": [
          {
            "value": 0,
            "label": "Not aware of the requirements"
          },
          {
            "value": 1,
            "label": "Aware of the declaration only"
          },
          {
            "value": 2,
            "label": "Understands the declaration, but not the description of monitoring and review or the reporting of ineffective controls"
          },
          {
            "value": 3,
            "label": "Understands all three elements"
          },
          {
            "value": 4,
            "label": "Understands all three elements and has reviewed a draft or mock declaration with supporting evidence"
          }
        ]
      },
      {
        "id": "q19",
        "text": "Could your board explain in the annual report how it reached its conclusion on material controls?",
        "options": [
          {
            "value": 0,
            "label": "Not yet considered"
          },
          {
            "value": 1,
            "label": "We would rely on general wording"
          },
          {
            "value": 2,
            "label": "We could describe the process, but not the assurance obtained or where challenge was applied"
          },
          {
            "value": 3,
            "label": "We could describe the process, the assurance from management, committees, internal audit and any external providers, and where challenge was applied"
          },
          {
            "value": 4,
            "label": "A company-specific draft has been prepared and reviewed, covering the process, assurance, challenge and how the conclusion was reached"
          }
        ]
      },
      {
        "id": "q20",
        "text": "How does the board reach and document its conclusion on the effectiveness of material controls?",
        "options": [
          {
            "value": 0,
            "label": "No defined process"
          },
          {
            "value": 1,
            "label": "Relies on management assurance only"
          },
          {
            "value": 2,
            "label": "Committee reports to the board, but evidence is not brought together"
          },
          {
            "value": 3,
            "label": "Consolidated evidence and assurance reviewed by the committee and the board"
          },
          {
            "value": 4,
            "label": "Consolidated evidence, a stand-back review and a documented board conclusion, tested in a dry run"
          }
        ]
      }
    ]
  },
  {
    "id": 5,
    "name": "Audit Committee Engagement",
    "route": "/assessment/section/5",
    "whyThisMatters": "Under Provision 25, the audit committee reviews the risk management and internal control framework unless a risk committee or the board does so. The external auditor does not give an opinion on the Provision 29 statement, so the committee relies on management, the second line and internal audit.",
    "source": "UK Corporate Governance Code 2024, Provision 25; FRC auditor Mythbuster, June 2026",
    "questions": [
      {
        "id": "q21",
        "text": "Do the Audit Committee's terms of reference cover material controls and Provision 29?",
        "options": [
          {
            "value": 0,
            "label": "Not in the terms of reference"
          },
          {
            "value": 1,
            "label": "General risk oversight only"
          },
          {
            "value": 2,
            "label": "Material controls mentioned but not detailed"
          },
          {
            "value": 3,
            "label": "Explicit material controls oversight"
          },
          {
            "value": 4,
            "label": "Detailed Provision 29 responsibilities, aligned to Provision 25 and the Audit Committees and the External Audit: Minimum Standard"
          }
        ]
      },
      {
        "id": "q22",
        "text": "How often does your Audit Committee review the effectiveness of material controls?",
        "options": [
          {
            "value": 0,
            "label": "Never"
          },
          {
            "value": 1,
            "label": "Annually"
          },
          {
            "value": 2,
            "label": "Semi-annually"
          },
          {
            "value": 3,
            "label": "Quarterly"
          },
          {
            "value": 4,
            "label": "Quarterly, with deep dives on specific material controls"
          }
        ]
      },
      {
        "id": "q23",
        "text": "Has your Audit Committee received training on Provision 29?",
        "options": [
          {
            "value": 0,
            "label": "No training provided"
          },
          {
            "value": 1,
            "label": "General governance training only"
          },
          {
            "value": 2,
            "label": "Basic Provision 29 awareness session"
          },
          {
            "value": 3,
            "label": "Detailed Provision 29 training from external experts"
          },
          {
            "value": 4,
            "label": "Ongoing training, including FRC guidance updates and cyber controls"
          }
        ]
      },
      {
        "id": "q24",
        "text": "Does your Audit Committee review control deficiencies and remediation progress?",
        "options": [
          {
            "value": 0,
            "label": "No review of deficiencies"
          },
          {
            "value": 1,
            "label": "Annual summary review"
          },
          {
            "value": 2,
            "label": "Quarterly deficiency reporting"
          },
          {
            "value": 3,
            "label": "Detailed remediation tracking with clear accountability"
          },
          {
            "value": 4,
            "label": "Detailed remediation tracking, and the committee chair is prepared to explain any ineffective material control to shareholders"
          }
        ]
      },
      {
        "id": "q25",
        "text": "How prepared is your Audit Committee to support the board's Provision 29 declaration for your current financial year?",
        "options": [
          {
            "value": 0,
            "label": "Not prepared"
          },
          {
            "value": 1,
            "label": "Early planning stages"
          },
          {
            "value": 2,
            "label": "Approach agreed, but evidence gaps remain"
          },
          {
            "value": 3,
            "label": "Dry run completed and findings being addressed"
          },
          {
            "value": 4,
            "label": "Dry run and mock declaration completed, with the evidence pack ready for the year-end declaration"
          }
        ]
      }
    ]
  }
];

// Stored selections use numeric option identifiers, not option labels.
export const sanitiseSavedAnswers = (saved: unknown): Record<string, number> => {
  if (!saved || typeof saved !== 'object' || Array.isArray(saved)) return {};
  const entries = Object.entries(saved);
  const answers: Record<string, number> = {};
  for (const question of sections.flatMap(section => section.questions)) {
    const entry = entries.find(([id]) => id === question.id);
    const value = entry?.[1];
    if (typeof value === 'number' && question.options.some(option => option.value === value)) {
      answers[question.id] = value;
    }
  }
  return answers;
};


export const QUESTION_SET_VERSION = '1.2';
const REVISED_QUESTION_IDS = ['q8', 'q10', 'q13', 'q15', 'q19'];

// Only revised questions need answering again when restoring an older question set.
export const restoreVersionedAnswers = (saved: unknown, version: unknown): Record<string, number> => {
  const answers = sanitiseSavedAnswers(saved);
  if (version !== QUESTION_SET_VERSION) {
    for (const id of REVISED_QUESTION_IDS) delete answers[id];
  }
  return answers;
};
