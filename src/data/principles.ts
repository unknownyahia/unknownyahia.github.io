/** How Yahia works: nine principles with a proof for each, twelve working rules, and the loop on five real mistakes. */
import { pageOf, projects, type Id } from './site';

/** What the logs of the projects hold, on the day that `asOf` names in site.ts. */
export const onRecord = { mistakes: 287, decisions: 236 };

export interface Principle {
  /** What is engraved in the back of the watch. Twelve letters at most, or it runs into its neighbour. */
  short: string;
  title: string;
  proof: string;
  /** The words of the proof that lead to the place where it can be checked. */
  see?: { words: string; href: string };
}

const on = (id: Id) => ({ words: projects[id].name, href: pageOf(id) });

export const principles: Principle[] = [
  {
    short: 'Never twice',
    title: 'Never the same mistake twice',
    proof: 'Mistakes can happen, in everything. What counts is the loop that follows: identify, diagnose, design, push through.',
    see: { words: 'the loop', href: '#loop' },
  },
  {
    short: 'Evolution',
    title: 'Evolution',
    proof: 'Nothing is constant, so everything must be safe to change. In Tuhfa, 43 promises of the code were broken on purpose, and a test noticed each.',
    see: on('tuhfa'),
  },
  {
    short: 'Full history',
    title: 'Full history',
    proof: 'To learn from the past, I need all of it. ClearPlate keeps every version of a record, and can say what was known on any past day.',
    see: on('clearplate'),
  },
  {
    short: 'Why, why not',
    title: 'Every decision with its why and its why not',
    proof: `${onRecord.decisions} of them are written down so far, each with the ways that were not taken.`,
  },
  {
    short: 'Open mind',
    title: 'Open-mindedness',
    proof: 'Never biased toward one side. Next to each result in AERIS stands what could speak against it.',
    see: on('aeris'),
  },
  {
    short: 'Transparency',
    title: 'Radical transparency',
    proof: 'Every project page here ends with what is not proven yet. In Mingrove, members are told what staff decided about them, and why.',
    see: on('mingrove'),
  },
  {
    short: 'Learn first',
    title: 'Learn from what already exists',
    proof: 'Papers, code, anything: it saves so much time. Khalīl weighs verse by rules that were laid down in the eighth century.',
    see: on('khalil'),
  },
  {
    short: 'Just enough',
    title: 'No overengineering, no underengineering',
    proof: 'No more than the job needs, and no less. ARCHĒ Runner is one program of 1,300 lines, and its whole record is one file.',
    see: on('runner'),
  },
  {
    short: 'Measure',
    title: 'Measure performance objectively',
    proof: 'A number decides, not a feeling. Sanad lost none of 15,633 requests while an app was updated 60 times.',
    see: on('sanad'),
  },
];

export const rules = [
  'Every choice and every number has a record: what it is, why, what else was possible and why not, what would change it, and who decided.',
  'Wide first, then narrow. Start from the long-term aim, not from today’s machine.',
  'Numbers are settings, not wiring. Changing one is a decision, not a rebuild.',
  'Every check also asks where the work is too narrow, and what it assumes without a reason.',
  'Research starts from my questions. Every number stays open, and is traced back to where it came from.',
  'Clean sheet first, then compare. Past work is a candidate to beat.',
  'Every claim shows how it is known: read in a source, measured, proposed, or guessed.',
  'The strongest case against a big proposal is written by another family of AI models, and stands beside it.',
  '“Done” and “best” are defined before the work starts, as tests or numbers.',
  'A short draft comes before deep work, so that changing direction stays cheap.',
  'Every attempt is kept, dead ends too, with why it was dropped.',
  'The rules themselves are reviewed every month, because rules can narrow the work, too.',
];

/** The four steps of the loop, after Ray Dalio’s five-step process. His first one is to have clear goals. */
export const loop = ['Identify', 'Diagnose', 'Design', 'Push through'] as const;

export interface Mistake {
  what: string;
  where: string;
  /** One sentence or two for each step of the loop. */
  steps: [string, string, string, string];
}

export const mistakes: Mistake[] = [
  {
    what: 'Eighty tests that had passed hid the one that had failed',
    where: 'AERIS',
    steps: [
      'A check had failed, and AERIS listed the 80 tests that had passed. The failed one was missing.',
      'Two versions of Node write their results in two forms, and AERIS knew only one.',
      'AERIS asks Node for one and the same form, whatever its version.',
      'A test makes sure that a failed check shows the test that failed.',
    ],
  },
  {
    what: '“Doha” meant only the old town',
    where: 'Tuhfa',
    steps: [
      '“Restaurants in Doha” left out West Bay and The Pearl.',
      'The tests only asked for museums in Doha, and the museums are in the old town.',
      'In a search, Doha is the whole city. Its middle is called Central Doha.',
      '“Restaurants in Doha” is one of the tests now.',
    ],
  },
  {
    what: 'A motor was shown as a battery',
    where: 'AERIS',
    steps: [
      'Behind the link to a motor stood “rechargeable lithium battery”.',
      'The page never asked what kind of part it showed.',
      'A motor has a page of its own. It says what is known, and what is not.',
      'A test says that a motor is no battery, and that nobody guesses its health.',
    ],
  },
  {
    what: 'The scheduled job failed in silence',
    where: 'ClearPlate',
    steps: [
      'A run could fail, and only a log file knew. Nobody reads that every day.',
      'The system recorded every problem and told nobody.',
      'A health check follows every run, and sends a message to the Mac when something is wrong.',
      'Tests check that it finds each kind of problem, and that the message is sent.',
    ],
  },
  {
    what: 'White signs on a white sun',
    where: 'Tuhfa',
    steps: [
      'On a simulated phone, the bell stood on the sun, white on white.',
      'The test for contrast read words, and a bell is not a word.',
      'The corners of the pictures stay calm, and a sign on a picture has dark glass behind it.',
      'The test reads signs now, too, in every light.',
    ],
  },
];
