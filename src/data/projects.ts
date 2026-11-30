export interface DiagramNode {
  id: string;
  label: string;
  category?: string;
  x: number;
  y: number;
  description: string;
}

export interface DiagramEdge {
  source: string;
  target: string;
  label?: string;
  animated: boolean;
}

export interface CaseStudyData {
  problem: string;
  idea: string;
  system: string;
  architecture?: {
    nodes: DiagramNode[];
    edges: DiagramEdge[];
  };
  challenge: string;
  solution: string;
  details: { title: string; content: string }[];
  result: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  problem: string;
  solution: string;
  technology: string[];
  role: string;
  githubUrl?: string;
  liveUrl?: string;
  caseStudyRoute?: string;
  artifactIndex: number;
  image: string;
  alt: string;
  figureLabel?: string;
  accentColor?: string;
  accentColorLight?: string;
  caseStudy?: CaseStudyData;
}

export const projects: Project[] = [
  {
    id: 'splitsphere',
    title: 'SplitSphere',
    category: 'Full-Stack Application',
    problem: 'When several people pay different amounts for one trip, a list of receipts cannot tell each participant whom to repay.',
    solution: 'Record who paid and who shared each expense, then derive a settlement plan from the group ledger.',
    technology: ['NestJS', 'TypeScript', 'Prisma', 'PostgreSQL'],
    role: 'Full-Stack Engineer',
    githubUrl: 'https://github.com/aryan-amdavadi/SplitSphere',
    caseStudyRoute: '/projects/splitsphere',
    artifactIndex: 0,
    image: '/images/projects/splitsphere.webp',
    alt: 'SplitSphere architectural balance flow and node graph installation',
    figureLabel: 'FIG. 01 // EXPENSE LEDGER TO TRANSFER PLAN',
    accentColor: '#00A896',
    accentColorLight: '#006466',
    caseStudy: {
      problem: 'When several people pay different amounts for one trip, a list of receipts cannot tell each participant whom to repay.',
      idea: 'Record who paid and who shared each expense, then derive a settlement plan from the group ledger.',
      system: 'The expenses module stores payments and participant splits. The balance module reads those records alongside completed settlements, computes each member’s net position and passes the result to minCashFlow.',
      challenge: 'Equal shares can leave a remainder in the smallest unit of currency. Repeated conversions and rounding must keep participant shares consistent with the total.',
      solution: 'Distribute the remainder in minor currency units. The shares can then add back to the recorded total.',
      details: [
        {
          title: 'Expense entry',
          content: 'The expense service accepts an amount, currency, payers and participants for a group.'
        },
        {
          title: 'Participant shares',
          content: 'The split utilities distribute integer minor units across participants and validate exact shares against the expense total.'
        },
        {
          title: 'Net balances',
          content: 'calculateBalances combines payments, amounts owed and completed settlements in the group base currency.'
        },
        {
          title: 'Transfer plan',
          content: 'minCashFlow repeatedly pairs the largest debtor and creditor. Each suggested transfer reduces both outstanding positions.'
        }
      ],
      result: 'The solver returns a list of suggested transfers with a payer, recipient and amount. Completed settlements feed into later balance calculations.'
    }
  },
  {
    id: 'rapaport',
    title: 'Rapaport Calculator',
    category: 'Data Pricing Engine',
    problem: 'A price sheet can list different rates for otherwise similar stones. A quote depends on choosing the right grade and weight interval before applying an adjustment.',
    solution: 'Import the supplied price sheet into searchable rows and use the same lookup service for each valuation.',
    technology: ['Next.js', 'TypeScript', 'ExcelJS', 'Zod', 'Prisma', 'PostgreSQL'],
    role: 'Lead Developer',
    githubUrl: 'https://github.com/aryan-amdavadi/RapaportCalculator',
    caseStudyRoute: '/projects/rapaport',
    artifactIndex: 1,
    image: '/images/projects/rapaport.webp',
    alt: 'Rapaport crystalline diamond pricing matrix coordinate structure',
    figureLabel: 'FIG. 02 // PRICE SHEET TO ADJUSTED QUOTE',
    accentColor: '#4EA8DE',
    accentColorLight: '#1D6996',
    caseStudy: {
      problem: 'A price sheet can list different rates for otherwise similar stones. A quote depends on choosing the right grade and weight interval before applying an adjustment.',
      idea: 'Import the supplied price sheet into searchable rows and use the same lookup service for each valuation.',
      system: 'ExcelJS reads the workbook. The Prisma schema records weight bounds, shape, color, clarity, price and effective date. The calculation service matches a validated request to a price row before returning a rounded quote.',
      challenge: 'Weight ranges may span several sheet rows. The lookup must normalize equivalent grade labels and handle weights near range boundaries.',
      solution: 'Reuse the most recently parsed weight bounds for rows with blank weight cells. A sheet can group multiple combinations under one interval.',
      details: [
        {
          title: 'Workbook import',
          content: 'ExcelJS reads the first populated worksheet, carries forward weight bounds and extracts usable price records.'
        },
        {
          title: 'Price records',
          content: 'Prisma stores the imported shape, weight interval, color, clarity, rate and effective date in PostgreSQL.'
        },
        {
          title: 'Grade lookup',
          content: 'The service normalizes shape and clarity, tests the weight range with a small tolerance and selects the latest matching rate.'
        },
        {
          title: 'Adjusted quote',
          content: 'The calculator multiplies the reference rate by one plus the signed percentage adjustment, then multiplies by carat weight.'
        }
      ],
      result: 'The service returns the reference rate, adjusted rate per carat and total price. Where a neighboring color grade is available, it also returns that reference rate.'
    }
  },
  {
    id: 'secretspeak',
    title: 'SecretSpeak',
    category: 'Procedural Language Studio',
    problem: 'Inventing a consistent language by hand makes it difficult to translate new messages with the same vocabulary and number rules.',
    solution: 'Use a repeatable language seed and process each token according to its type.',
    technology: ['TypeScript', 'Next.js'],
    role: 'Backend Architect',
    githubUrl: 'https://github.com/aryan-amdavadi/SecretSpeak',
    liveUrl: 'https://secret-speak-alpha.vercel.app/',
    caseStudyRoute: '/projects/secretspeak',
    artifactIndex: 2,
    image: '/images/projects/secretspeak.webp',
    alt: 'SecretSpeak symbolic typographic glyphs and modular language sculpture',
    figureLabel: 'FIG. 03 // TEXT TO GENERATED LANGUAGE',
    accentColor: '#A855F7',
    accentColorLight: '#6B21A8',
    caseStudy: {
      problem: 'Inventing a consistent language by hand makes it difficult to translate new messages with the same vocabulary and number rules.',
      idea: 'Use a repeatable language seed and process each token according to its type.',
      system: 'The language engine builds a language specification from the seed and tokenizes the input. Word and number routines transform their respective tokens. The translator joins them in order and can run the reverse pass with the same seed.',
      challenge: 'Numbers can occupy several generated tokens. The reverse pass needs to consume a complete number before trying to decode a word.',
      solution: 'Give words and numbers separate conversion routines. Numbers can follow their own grammar while separators stay in place.',
      details: [
        {
          title: 'Language seed',
          content: 'generateLanguage derives the language specification used by both translation directions.'
        },
        {
          title: 'Text tokens',
          content: 'tokenize separates the message into typed spans, allowing words and numbers to follow different transformations.'
        },
        {
          title: 'Token transform',
          content: 'The translator sends words to generateWord and numbers to translateNumber. Other spans retain their original text.'
        },
        {
          title: 'Message preview',
          content: 'The translator joins spans into a message and decodes it with the same seed to populate the preview.'
        }
      ],
      result: 'The translate function returns the input, generated message, decoded preview and language specification for the caller.'
    }
  },
  {
    id: 'tabster',
    title: 'Tabster',
    category: 'Commerce Platform',
    problem: 'A shopping session spans product selection, changes in quantity, shipping and payment. The resulting order needs to retain the items the customer purchased.',
    solution: 'Carry product selections through a React cart and checkout, then persist order headers and line items through an Express API.',
    technology: ['React', 'Express', 'Node.js', 'MySQL', 'Stripe'],
    role: 'Software Engineer',
    githubUrl: 'https://github.com/aryan-amdavadi/Tabster',
    caseStudyRoute: '/projects/tabster',
    artifactIndex: 3,
    image: '/images/projects/tabster.webp',
    alt: 'Tabster transactional order state machine and modular commerce trays',
    figureLabel: 'FIG. 04 // CATALOG TO ORDER HISTORY',
    accentColor: '#F4A261',
    accentColorLight: '#9A3412',
    caseStudy: {
      problem: 'A shopping session spans product selection, changes in quantity, shipping and payment. The resulting order needs to retain the items the customer purchased.',
      idea: 'Carry product selections through a React cart and checkout, then persist order headers and line items through an Express API.',
      system: 'The storefront loads products from the API. Guest cart entries stay in browser storage and account carts load from MySQL. Checkout submits order details, and order history retrieves the saved order and its items.',
      challenge: 'Guest and account carts use different storage mechanisms, but both must expose quantities, item prices and totals to the storefront.',
      solution: 'Store guest selections in localStorage and use server cart rows for an account. A visitor can begin collecting items before signing in.',
      details: [
        {
          title: 'Product catalog',
          content: 'The products endpoint returns the catalog for the storefront. A selection carries a product ID and quantity into the cart.'
        },
        {
          title: 'Shopping cart',
          content: 'The React cart reads guest items from localStorage or retrieves an account cart from the API. It calculates the total from price and quantity.'
        },
        {
          title: 'Checkout',
          content: 'Checkout collects delivery information and submits the cart with order totals. The payment component reports the result of the Stripe payment intent.'
        },
        {
          title: 'Order records',
          content: 'The Express API writes orders and order_items in MySQL. History endpoints retrieve orders by user and line items by order ID.'
        }
      ],
      result: 'The account history view can retrieve previous orders and the line items associated with a selected order.'
    }
  },
  {
    id: 'pulsesync',
    title: 'PulseSync',
    category: 'Hardware Prototype',
    problem: 'An embedded sensor display has two jobs with different timing needs: collecting readings and drawing them for a person to inspect.',
    solution: 'The prototype notes describe separate acquisition and display work on an ESP32 with two sensor inputs.',
    technology: ['ESP32', 'MAX30102', 'AD8232', 'FreeRTOS', 'C++'],
    role: 'Embedded Systems Engineer',
    caseStudyRoute: '/projects/pulsesync',
    artifactIndex: 4,
    image: '/images/projects/pulsesync.webp',
    alt: 'PulseSync analog telemetry waveform ribbon and hardware sensor substrate',
    figureLabel: 'FIG. 05 // SENSOR INPUTS TO LOCAL DISPLAY',
    accentColor: '#FF5964',
    accentColorLight: '#C1121F',
    caseStudy: {
      problem: 'An embedded sensor display has two jobs with different timing needs: collecting readings and drawing them for a person to inspect.',
      idea: 'The prototype notes describe separate acquisition and display work on an ESP32 with two sensor inputs.',
      system: 'The documented hardware pairs the MAX30102 optical sensor and AD8232 ECG front end with an ESP32 running FreeRTOS. The display path ends on a local OLED.',
      challenge: 'Display refresh and sensor acquisition compete for processor time. The available project record describes their separation without publishing timing measurements.',
      solution: 'Assign sensor acquisition and OLED updates to separate FreeRTOS tasks. The controller can schedule the two types of work independently.',
      details: [
        {
          title: 'Optical sensor',
          content: 'The prototype identifies a MAX30102 as its optical input, connected to the controller over I²C.'
        },
        {
          title: 'ECG front end',
          content: 'The documented AD8232 front end provides an analog ECG signal for the ESP32 input.'
        },
        {
          title: 'Acquisition tasks',
          content: 'The project notes describe an ESP32 using FreeRTOS to separate sensor acquisition from display work.'
        },
        {
          title: 'Local display',
          content: 'The OLED is the documented output for inspecting the prototype locally.'
        }
      ],
      result: 'The project record identifies a local sensor-display prototype. The available evidence does not establish diagnostic accuracy or sampling performance.'
    }
  },
  {
    id: 'enginexus',
    title: 'EngiNexus',
    category: 'Analytics Dashboard',
    problem: 'Project leads need to assemble students whose combined skills cover a brief. Selecting individuals solely by their strongest skill can leave requirements unfilled.',
    solution: 'Match a project’s required skills against student profiles and add a candidate who covers skills still missing from the team.',
    technology: ['Next.js', 'TypeScript', 'Prisma', 'SQLite'],
    role: 'Full-Stack Engineer',
    githubUrl: 'https://github.com/aryan-amdavadi/EngiNexus',
    caseStudyRoute: '/projects/enginexus',
    artifactIndex: 5,
    image: '/images/projects/enginexus.webp',
    alt: 'EngiNexus spatial knowledge graph constellation and academic entity network',
    figureLabel: 'FIG. 06 // REQUIREMENTS TO TEAM RECOMMENDATION',
    accentColor: '#2A9D8F',
    accentColorLight: '#1B4D3E',
    caseStudy: {
      problem: 'Project leads need to assemble students whose combined skills cover a brief. Selecting individuals solely by their strongest skill can leave requirements unfilled.',
      idea: 'Match a project’s required skills against student profiles and add a candidate who covers skills still missing from the team.',
      system: 'The Next.js team route calls formProjectTeam. Prisma loads project requirements from SQLite and the profile builder assembles student skill evidence. The team builder scores candidates, tracks uncovered skills and returns its recommendation.',
      challenge: 'Several candidates can cover the same requirement. The next selection should contribute new coverage and explain what that student brings to the team.',
      solution: 'At each step, score candidates against skills still missing from the team. Two students with similar strengths do not receive repeated credit for the same covered requirement.',
      details: [
        {
          title: 'Project brief',
          content: 'formProjectTeam loads a project and extracts the unique skills named by its requirements.'
        },
        {
          title: 'Student profiles',
          content: 'calculateStudentSkillProfile assembles skills from records including declared skills, course evidence and project participation.'
        },
        {
          title: 'Team selection',
          content: 'The matcher selects a candidate who covers outstanding skills, removes those skills from the remaining set and repeats within the team-size limit.'
        },
        {
          title: 'Team response',
          content: 'The route returns members, selection reasons, coverage and a composite team score as JSON.'
        }
      ],
      result: 'The API returns selected members, skills covered, confidence, selection reasons, overall coverage and a team score.'
    }
  }
];
