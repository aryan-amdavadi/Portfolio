/**
 * Engineering Workbench: Data Models & Verified Project Specifications
 * 
 * Defines typed architectural diagrams, component responsibilities,
 * input/processing/output flows, and verified engineering trade-offs
 * for all catalog projects without fake metrics or external dependencies.
 */

export type FlowStageType = 'input' | 'processing' | 'storage' | 'output' | 'gateway' | 'hardware' | 'buffer';

export interface WorkbenchNode {
  id: string;
  label: string;
  category: string;
  stage: FlowStageType;
  responsibility: string;
  tech?: string;
  x: number; // Percentage coordinate (0-100) on SVG canvas
  y: number; // Percentage coordinate (0-100) on SVG canvas
}

export interface WorkbenchEdge {
  id: string;
  source: string;
  target: string;
  label: string;
  protocol?: string;
}

export interface WorkbenchFlowStep {
  stepNumber: string; // e.g. '01', '02', '03'
  title: string;
  phase: 'INGESTION' | 'COMPUTATION' | 'PERSISTENCE' | 'DELIVERY' | 'VERIFICATION';
  summary: string;
  activeNodeIds: string[];
  activeEdgeIds: string[];
  inputPayload?: string;
  processingAction?: string;
  outputResult?: string;
}

export interface EngineeringDecision {
  id: string;
  title: string;
  choice: string;
  rationale: string;
  tradeOff: string;
}

export interface ProjectWorkbench {
  projectId: string;
  systemTitle: string;
  subsystem: string;
  primaryConstraint: string;
  verifiedScopeNote?: string;
  nodes: WorkbenchNode[];
  edges: WorkbenchEdge[];
  flowSteps: WorkbenchFlowStep[];
  decisions: EngineeringDecision[];
}

export const PROJECT_WORKBENCH_DATA: Record<string, ProjectWorkbench> = {
  splitsphere: {
    projectId: 'splitsphere',
    systemTitle: 'Group expense settlement',
    subsystem: 'Expense ledger to transfer plan',
    primaryConstraint: 'Equal shares can leave a remainder in the smallest unit of currency. Repeated conversions and rounding must keep participant shares consistent with the total.',
    nodes: [
      {
        id: 'expense',
        label: 'Expense entry',
        category: 'LEDGER',
        stage: 'input',
        responsibility: 'The expense service accepts an amount, currency, payers and participants for a group.',
        tech: 'NestJS',
        x: 14,
        y: 36
      },
      {
        id: 'splits',
        label: 'Participant shares',
        category: 'ALLOCATION',
        stage: 'processing',
        responsibility: 'The split utilities distribute integer minor units across participants and validate exact shares against the expense total.',
        tech: 'TypeScript',
        x: 38,
        y: 64
      },
      {
        id: 'balances',
        label: 'Net balances',
        category: 'BALANCES',
        stage: 'processing',
        responsibility: 'calculateBalances combines payments, amounts owed and completed settlements in the group base currency.',
        tech: 'TypeScript',
        x: 62,
        y: 36
      },
      {
        id: 'plan',
        label: 'Transfer plan',
        category: 'SETTLEMENT',
        stage: 'output',
        responsibility: 'minCashFlow repeatedly pairs the largest debtor and creditor. Each suggested transfer reduces both outstanding positions.',
        tech: 'TypeScript',
        x: 86,
        y: 64
      }
    ],
    edges: [
      {
        id: 'expense-splits',
        source: 'expense',
        target: 'splits',
        label: 'Share instructions'
      },
      {
        id: 'splits-balances',
        source: 'splits',
        target: 'balances',
        label: 'Participant amounts'
      },
      {
        id: 'balances-plan',
        source: 'balances',
        target: 'plan',
        label: 'Net positions'
      }
    ],
    flowSteps: [
      {
        stepNumber: '01',
        title: 'Expense entry',
        phase: 'INGESTION',
        summary: 'The expense service accepts an amount, currency, payers and participants for a group.',
        activeNodeIds: ['expense'],
        activeEdgeIds: [],
        inputPayload: 'Group, amount and payment shares',
        outputResult: 'Expense and participant inputs'
      },
      {
        stepNumber: '02',
        title: 'Participant shares',
        phase: 'COMPUTATION',
        summary: 'The split utilities distribute integer minor units across participants and validate exact shares against the expense total.',
        activeNodeIds: ['splits'],
        activeEdgeIds: ['expense-splits'],
        inputPayload: 'Expense total and share instructions',
        outputResult: 'Allocated participant amounts'
      },
      {
        stepNumber: '03',
        title: 'Net balances',
        phase: 'COMPUTATION',
        summary: 'calculateBalances combines payments, amounts owed and completed settlements in the group base currency.',
        activeNodeIds: ['balances'],
        activeEdgeIds: ['splits-balances'],
        inputPayload: 'Ledger payments, splits and settlements',
        outputResult: 'Signed member balances'
      },
      {
        stepNumber: '04',
        title: 'Transfer plan',
        phase: 'DELIVERY',
        summary: 'minCashFlow repeatedly pairs the largest debtor and creditor. Each suggested transfer reduces both outstanding positions.',
        activeNodeIds: ['plan'],
        activeEdgeIds: ['balances-plan'],
        inputPayload: 'Signed member balances',
        outputResult: 'Payer, recipient and amount per transfer'
      }
    ],
    decisions: [
      {
        id: 'd1',
        title: 'Integer allocation',
        choice: 'Distribute the remainder in minor currency units.',
        rationale: 'The shares can then add back to the recorded total.',
        tradeOff: 'Individual equal shares may differ by one minor unit.'
      },
      {
        id: 'd2',
        title: 'Greedy settlement',
        choice: 'Match the largest outstanding credit and debit at each iteration.',
        rationale: 'Each match clears at least one outstanding position in a balanced ledger.',
        tradeOff: 'The chosen ordering can differ from another valid settlement plan.'
      }
    ]
  },
  rapaport: {
    projectId: 'rapaport',
    systemTitle: 'Diamond price calculation',
    subsystem: 'Price sheet to adjusted quote',
    primaryConstraint: 'Weight ranges may span several sheet rows. The lookup must normalize equivalent grade labels and handle weights near range boundaries.',
    nodes: [
      {
        id: 'sheet',
        label: 'Workbook import',
        category: 'IMPORT',
        stage: 'input',
        responsibility: 'ExcelJS reads the first populated worksheet, carries forward weight bounds and extracts usable price records.',
        tech: 'ExcelJS',
        x: 14,
        y: 36
      },
      {
        id: 'rates',
        label: 'Price records',
        category: 'STORAGE',
        stage: 'storage',
        responsibility: 'Prisma stores the imported shape, weight interval, color, clarity, rate and effective date in PostgreSQL.',
        tech: 'Prisma / PostgreSQL',
        x: 38,
        y: 64
      },
      {
        id: 'lookup',
        label: 'Grade lookup',
        category: 'QUERY',
        stage: 'processing',
        responsibility: 'The service normalizes shape and clarity, tests the weight range with a small tolerance and selects the latest matching rate.',
        tech: 'Prisma / TypeScript',
        x: 62,
        y: 36
      },
      {
        id: 'quote',
        label: 'Adjusted quote',
        category: 'RESULT',
        stage: 'output',
        responsibility: 'The calculator multiplies the reference rate by one plus the signed percentage adjustment, then multiplies by carat weight.',
        tech: 'TypeScript',
        x: 86,
        y: 64
      }
    ],
    edges: [
      {
        id: 'sheet-rates',
        source: 'sheet',
        target: 'rates',
        label: 'Parsed prices'
      },
      {
        id: 'rates-lookup',
        source: 'rates',
        target: 'lookup',
        label: 'Reference rows'
      },
      {
        id: 'lookup-quote',
        source: 'lookup',
        target: 'quote',
        label: 'Price per carat'
      }
    ],
    flowSteps: [
      {
        stepNumber: '01',
        title: 'Workbook import',
        phase: 'INGESTION',
        summary: 'ExcelJS reads the first populated worksheet, carries forward weight bounds and extracts usable price records.',
        activeNodeIds: ['sheet'],
        activeEdgeIds: [],
        inputPayload: 'Uploaded workbook',
        outputResult: 'Parsed price rows'
      },
      {
        stepNumber: '02',
        title: 'Price records',
        phase: 'PERSISTENCE',
        summary: 'Prisma stores the imported shape, weight interval, color, clarity, rate and effective date in PostgreSQL.',
        activeNodeIds: ['rates'],
        activeEdgeIds: ['sheet-rates'],
        inputPayload: 'Parsed price rows',
        outputResult: 'Searchable reference rates'
      },
      {
        stepNumber: '03',
        title: 'Grade lookup',
        phase: 'COMPUTATION',
        summary: 'The service normalizes shape and clarity, tests the weight range with a small tolerance and selects the latest matching rate.',
        activeNodeIds: ['lookup'],
        activeEdgeIds: ['rates-lookup'],
        inputPayload: 'Stone attributes and imported rates',
        outputResult: 'Matching reference rate'
      },
      {
        stepNumber: '04',
        title: 'Adjusted quote',
        phase: 'DELIVERY',
        summary: 'The calculator multiplies the reference rate by one plus the signed percentage adjustment, then multiplies by carat weight.',
        activeNodeIds: ['quote'],
        activeEdgeIds: ['lookup-quote'],
        inputPayload: 'Reference rate, adjustment and carats',
        outputResult: 'Rate per carat and total price'
      }
    ],
    decisions: [
      {
        id: 'd1',
        title: 'Carry weight ranges forward',
        choice: 'Reuse the most recently parsed weight bounds for rows with blank weight cells.',
        rationale: 'A sheet can group multiple combinations under one interval.',
        tradeOff: 'The parser depends on the supported worksheet layout.'
      },
      {
        id: 'd2',
        title: 'Normalize before lookup',
        choice: 'Map ROUND and RND to the same shape and FL to IF before querying.',
        rationale: 'Input variants can then resolve to a common reference entry.',
        tradeOff: 'A missing fancy-shape entry may use a round reference as a proxy.'
      }
    ]
  },
  secretspeak: {
    projectId: 'secretspeak',
    systemTitle: 'Seeded language translation',
    subsystem: 'Text to generated language',
    primaryConstraint: 'Numbers can occupy several generated tokens. The reverse pass needs to consume a complete number before trying to decode a word.',
    nodes: [
      {
        id: 'language',
        label: 'Language seed',
        category: 'RULES',
        stage: 'input',
        responsibility: 'generateLanguage derives the language specification used by both translation directions.',
        tech: 'language.ts',
        x: 14,
        y: 36
      },
      {
        id: 'tokens',
        label: 'Text tokens',
        category: 'INPUT',
        stage: 'input',
        responsibility: 'tokenize separates the message into typed spans, allowing words and numbers to follow different transformations.',
        tech: 'tokenizer.ts',
        x: 38,
        y: 64
      },
      {
        id: 'transform',
        label: 'Token transform',
        category: 'ENGINE',
        stage: 'processing',
        responsibility: 'The translator sends words to generateWord and numbers to translateNumber. Other spans retain their original text.',
        tech: 'words.ts / numbers.ts',
        x: 62,
        y: 36
      },
      {
        id: 'preview',
        label: 'Message preview',
        category: 'RESULT',
        stage: 'output',
        responsibility: 'The translator joins spans into a message and decodes it with the same seed to populate the preview.',
        tech: 'translator.ts',
        x: 86,
        y: 64
      }
    ],
    edges: [
      {
        id: 'language-transform',
        source: 'language',
        target: 'transform',
        label: 'Language rules'
      },
      {
        id: 'tokens-transform',
        source: 'tokens',
        target: 'transform',
        label: 'Typed spans'
      },
      {
        id: 'transform-preview',
        source: 'transform',
        target: 'preview',
        label: 'Translated spans'
      }
    ],
    flowSteps: [
      {
        stepNumber: '01',
        title: 'Language seed',
        phase: 'INGESTION',
        summary: 'generateLanguage derives the language specification used by both translation directions.',
        activeNodeIds: ['language'],
        activeEdgeIds: [],
        inputPayload: 'Language seed',
        outputResult: 'Generated language rules'
      },
      {
        stepNumber: '02',
        title: 'Text tokens',
        phase: 'INGESTION',
        summary: 'tokenize separates the message into typed spans, allowing words and numbers to follow different transformations.',
        activeNodeIds: ['tokens'],
        activeEdgeIds: [],
        inputPayload: 'Source message',
        outputResult: 'Ordered text tokens'
      },
      {
        stepNumber: '03',
        title: 'Token transform',
        phase: 'COMPUTATION',
        summary: 'The translator sends words to generateWord and numbers to translateNumber. Other spans retain their original text.',
        activeNodeIds: ['transform'],
        activeEdgeIds: ['language-transform', 'tokens-transform'],
        inputPayload: 'Typed tokens and language rules',
        outputResult: 'Translated spans'
      },
      {
        stepNumber: '04',
        title: 'Message preview',
        phase: 'DELIVERY',
        summary: 'The translator joins spans into a message and decodes it with the same seed to populate the preview.',
        activeNodeIds: ['preview'],
        activeEdgeIds: ['transform-preview'],
        inputPayload: 'Generated spans and language seed',
        outputResult: 'Output and decoded preview'
      }
    ],
    decisions: [
      {
        id: 'd1',
        title: 'Dispatch by token type',
        choice: 'Give words and numbers separate conversion routines.',
        rationale: 'Numbers can follow their own grammar while separators stay in place.',
        tradeOff: 'Decoding a number must account for multi-token forms.'
      },
      {
        id: 'd2',
        title: 'Reuse the language seed',
        choice: 'Use the same language generator during encoding and decoding.',
        rationale: 'Both directions can reconstruct the same rules independently.',
        tradeOff: 'Interpreting a message depends on the seed and compatible rules.'
      }
    ]
  },
  tabster: {
    projectId: 'tabster',
    systemTitle: 'Storefront order flow',
    subsystem: 'Catalog to order history',
    primaryConstraint: 'Guest and account carts use different storage mechanisms, but both must expose quantities, item prices and totals to the storefront.',
    nodes: [
      {
        id: 'catalog',
        label: 'Product catalog',
        category: 'STOREFRONT',
        stage: 'input',
        responsibility: 'The products endpoint returns the catalog for the storefront. A selection carries a product ID and quantity into the cart.',
        tech: 'React / Express',
        x: 14,
        y: 36
      },
      {
        id: 'cart',
        label: 'Shopping cart',
        category: 'CART',
        stage: 'processing',
        responsibility: 'The React cart reads guest items from localStorage or retrieves an account cart from the API. It calculates the total from price and quantity.',
        tech: 'React',
        x: 38,
        y: 64
      },
      {
        id: 'checkout',
        label: 'Checkout',
        category: 'ORDER',
        stage: 'processing',
        responsibility: 'Checkout collects delivery information and submits the cart with order totals. The payment component reports the result of the Stripe payment intent.',
        tech: 'React / Stripe',
        x: 62,
        y: 36
      },
      {
        id: 'history',
        label: 'Order records',
        category: 'STORAGE',
        stage: 'storage',
        responsibility: 'The Express API writes orders and order_items in MySQL. History endpoints retrieve orders by user and line items by order ID.',
        tech: 'Express / MySQL',
        x: 86,
        y: 64
      }
    ],
    edges: [
      {
        id: 'catalog-cart',
        source: 'catalog',
        target: 'cart',
        label: 'Selected items'
      },
      {
        id: 'cart-checkout',
        source: 'cart',
        target: 'checkout',
        label: 'Cart lines'
      },
      {
        id: 'checkout-history',
        source: 'checkout',
        target: 'history',
        label: 'Order details'
      }
    ],
    flowSteps: [
      {
        stepNumber: '01',
        title: 'Product catalog',
        phase: 'INGESTION',
        summary: 'The products endpoint returns the catalog for the storefront. A selection carries a product ID and quantity into the cart.',
        activeNodeIds: ['catalog'],
        activeEdgeIds: [],
        inputPayload: 'Catalog request',
        outputResult: 'Product selections'
      },
      {
        stepNumber: '02',
        title: 'Shopping cart',
        phase: 'COMPUTATION',
        summary: 'The React cart reads guest items from localStorage or retrieves an account cart from the API. It calculates the total from price and quantity.',
        activeNodeIds: ['cart'],
        activeEdgeIds: ['catalog-cart'],
        inputPayload: 'Selected products and quantities',
        outputResult: 'Cart lines and subtotal'
      },
      {
        stepNumber: '03',
        title: 'Checkout',
        phase: 'COMPUTATION',
        summary: 'Checkout collects delivery information and submits the cart with order totals. The payment component reports the result of the Stripe payment intent.',
        activeNodeIds: ['checkout'],
        activeEdgeIds: ['cart-checkout'],
        inputPayload: 'Cart lines and delivery choices',
        outputResult: 'Order submission'
      },
      {
        stepNumber: '04',
        title: 'Order records',
        phase: 'PERSISTENCE',
        summary: 'The Express API writes orders and order_items in MySQL. History endpoints retrieve orders by user and line items by order ID.',
        activeNodeIds: ['history'],
        activeEdgeIds: ['checkout-history'],
        inputPayload: 'Submitted order and item list',
        outputResult: 'Order history and item details'
      }
    ],
    decisions: [
      {
        id: 'd1',
        title: 'Keep a guest cart',
        choice: 'Store guest selections in localStorage and use server cart rows for an account.',
        rationale: 'A visitor can begin collecting items before signing in.',
        tradeOff: 'The cart component maintains separate read and update paths.'
      },
      {
        id: 'd2',
        title: 'Separate orders and items',
        choice: 'Write the order header and its item rows separately.',
        rationale: 'History can list purchases and retrieve their itemized detail.',
        tradeOff: 'Displaying a detailed order requires a second lookup.'
      }
    ]
  },
  pulsesync: {
    projectId: 'pulsesync',
    systemTitle: 'PulseSync hardware prototype',
    subsystem: 'Sensor inputs to local display',
    primaryConstraint: 'Display refresh and sensor acquisition compete for processor time. The available project record describes their separation without publishing timing measurements.',
    verifiedScopeNote: 'Documented hardware prototype. This diagram follows the project notes; firmware and hardware measurements were unavailable for independent verification.',
    nodes: [
      {
        id: 'optical',
        label: 'Optical sensor',
        category: 'INPUT',
        stage: 'hardware',
        responsibility: 'The prototype identifies a MAX30102 as its optical input, connected to the controller over I²C.',
        tech: 'MAX30102',
        x: 14,
        y: 36
      },
      {
        id: 'ecg',
        label: 'ECG front end',
        category: 'INPUT',
        stage: 'hardware',
        responsibility: 'The documented AD8232 front end provides an analog ECG signal for the ESP32 input.',
        tech: 'AD8232',
        x: 38,
        y: 64
      },
      {
        id: 'controller',
        label: 'Acquisition tasks',
        category: 'CONTROLLER',
        stage: 'processing',
        responsibility: 'The project notes describe an ESP32 using FreeRTOS to separate sensor acquisition from display work.',
        tech: 'ESP32 / FreeRTOS',
        x: 62,
        y: 36
      },
      {
        id: 'display',
        label: 'Local display',
        category: 'OUTPUT',
        stage: 'output',
        responsibility: 'The OLED is the documented output for inspecting the prototype locally.',
        tech: 'OLED',
        x: 86,
        y: 64
      }
    ],
    edges: [
      {
        id: 'optical-controller',
        source: 'optical',
        target: 'controller',
        label: 'Optical readings'
      },
      {
        id: 'ecg-controller',
        source: 'ecg',
        target: 'controller',
        label: 'Analog signal'
      },
      {
        id: 'controller-display',
        source: 'controller',
        target: 'display',
        label: 'Display data'
      }
    ],
    flowSteps: [
      {
        stepNumber: '01',
        title: 'Optical sensor',
        phase: 'INGESTION',
        summary: 'The prototype identifies a MAX30102 as its optical input, connected to the controller over I²C.',
        activeNodeIds: ['optical'],
        activeEdgeIds: [],
        inputPayload: 'Optical signal',
        outputResult: 'Optical readings'
      },
      {
        stepNumber: '02',
        title: 'ECG front end',
        phase: 'INGESTION',
        summary: 'The documented AD8232 front end provides an analog ECG signal for the ESP32 input.',
        activeNodeIds: ['ecg'],
        activeEdgeIds: [],
        inputPayload: 'Electrode signal',
        outputResult: 'Analog sensor signal'
      },
      {
        stepNumber: '03',
        title: 'Acquisition tasks',
        phase: 'COMPUTATION',
        summary: 'The project notes describe an ESP32 using FreeRTOS to separate sensor acquisition from display work.',
        activeNodeIds: ['controller'],
        activeEdgeIds: ['optical-controller', 'ecg-controller'],
        inputPayload: 'Optical and analog readings',
        outputResult: 'Readings for presentation'
      },
      {
        stepNumber: '04',
        title: 'Local display',
        phase: 'DELIVERY',
        summary: 'The OLED is the documented output for inspecting the prototype locally.',
        activeNodeIds: ['display'],
        activeEdgeIds: ['controller-display'],
        inputPayload: 'Readings from the controller',
        outputResult: 'On-device visual output'
      }
    ],
    decisions: [
      {
        id: 'd1',
        title: 'Separate acquisition and display',
        choice: 'Assign sensor acquisition and OLED updates to separate FreeRTOS tasks.',
        rationale: 'The controller can schedule the two types of work independently.',
        tradeOff: 'Timing and handoff behavior still require evaluation on the physical prototype.'
      }
    ]
  },
  enginexus: {
    projectId: 'enginexus',
    systemTitle: 'Academic project team formation',
    subsystem: 'Requirements to team recommendation',
    primaryConstraint: 'Several candidates can cover the same requirement. The next selection should contribute new coverage and explain what that student brings to the team.',
    nodes: [
      {
        id: 'requirements',
        label: 'Project brief',
        category: 'INPUT',
        stage: 'input',
        responsibility: 'formProjectTeam loads a project and extracts the unique skills named by its requirements.',
        tech: 'Prisma / SQLite',
        x: 14,
        y: 36
      },
      {
        id: 'profiles',
        label: 'Student profiles',
        category: 'EVIDENCE',
        stage: 'input',
        responsibility: 'calculateStudentSkillProfile assembles skills from records including declared skills, course evidence and project participation.',
        tech: 'TypeScript / Prisma',
        x: 38,
        y: 64
      },
      {
        id: 'matcher',
        label: 'Team selection',
        category: 'MATCHING',
        stage: 'processing',
        responsibility: 'The matcher selects a candidate who covers outstanding skills, removes those skills from the remaining set and repeats within the team-size limit.',
        tech: 'TypeScript',
        x: 62,
        y: 36
      },
      {
        id: 'response',
        label: 'Team response',
        category: 'OUTPUT',
        stage: 'output',
        responsibility: 'The route returns members, selection reasons, coverage and a composite team score as JSON.',
        tech: 'Next.js',
        x: 86,
        y: 64
      }
    ],
    edges: [
      {
        id: 'requirements-matcher',
        source: 'requirements',
        target: 'matcher',
        label: 'Required skills'
      },
      {
        id: 'profiles-matcher',
        source: 'profiles',
        target: 'matcher',
        label: 'Skill evidence'
      },
      {
        id: 'matcher-response',
        source: 'matcher',
        target: 'response',
        label: 'Suggested members'
      }
    ],
    flowSteps: [
      {
        stepNumber: '01',
        title: 'Project brief',
        phase: 'INGESTION',
        summary: 'formProjectTeam loads a project and extracts the unique skills named by its requirements.',
        activeNodeIds: ['requirements'],
        activeEdgeIds: [],
        inputPayload: 'Project ID',
        outputResult: 'Required skill names'
      },
      {
        stepNumber: '02',
        title: 'Student profiles',
        phase: 'INGESTION',
        summary: 'calculateStudentSkillProfile assembles skills from records including declared skills, course evidence and project participation.',
        activeNodeIds: ['profiles'],
        activeEdgeIds: [],
        inputPayload: 'Student records',
        outputResult: 'Skill confidence profiles'
      },
      {
        stepNumber: '03',
        title: 'Team selection',
        phase: 'COMPUTATION',
        summary: 'The matcher selects a candidate who covers outstanding skills, removes those skills from the remaining set and repeats within the team-size limit.',
        activeNodeIds: ['matcher'],
        activeEdgeIds: ['requirements-matcher', 'profiles-matcher'],
        inputPayload: 'Required skills and candidate profiles',
        outputResult: 'Selected team members'
      },
      {
        stepNumber: '04',
        title: 'Team response',
        phase: 'DELIVERY',
        summary: 'The route returns members, selection reasons, coverage and a composite team score as JSON.',
        activeNodeIds: ['response'],
        activeEdgeIds: ['matcher-response'],
        inputPayload: 'Team members and covered skills',
        outputResult: 'Team recommendation'
      }
    ],
    decisions: [
      {
        id: 'd1',
        title: 'Select for remaining skills',
        choice: 'At each step, score candidates against skills still missing from the team.',
        rationale: 'Two students with similar strengths do not receive repeated credit for the same covered requirement.',
        tradeOff: 'A greedy choice can differ from an exhaustive search over all teams.'
      },
      {
        id: 'd2',
        title: 'Explain the recommendation',
        choice: 'Return covered skills and a selection reason alongside each member.',
        rationale: 'The caller can show why a candidate was chosen.',
        tradeOff: 'The explanation depends on the available profile evidence.'
      }
    ]
  }
};

/**
 * Safely retrieves workbench specification data for a given project ID,
 * returning a graceful fallback if the project data is missing or incomplete.
 */
export function getWorkbenchData(projectId: string): ProjectWorkbench | null {
  if (!projectId) return null;
  return PROJECT_WORKBENCH_DATA[projectId] || null;
}
