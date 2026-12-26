/** Who the site is about, and the seven projects in the order in which the pages follow each other. */

export const me = {
  name: 'Yahia Zagad',
  email: 'zagadyahia2002@gmail.com',
  github: 'https://github.com/unknownyahia',
  says: 'I build systems that check a claim before they show it: a verse, a release, a battery, a forecast.',
  /** The day from which the numbers on the site are. Change it when you have compared them with the projects again. */
  asOf: '25 December 2026',
};

export interface Project {
  name: string;
  /** Its name in Arabic letters, if it has one. The pages show it as a shape from src/data/arabic.json. */
  arabic?: string;
  /** Its public code. `null` as long as there is none: then the pages show no button for it, and the footer does not count it. */
  code: string | null;
  /** Something a visitor can try, read or watch right away. */
  live?: { href: string; label: string };
  /** What stands next to the watch while somebody points at its small dial. */
  tell: string;
  /** For search engines, and for the preview of a shared link. */
  about: string;
}

const all = {
  runner: {
    name: 'ARCHĒ Runner',
    code: 'https://github.com/unknownyahia/runner',
    live: { href: 'https://github.com/unknownyahia/runner#readme', label: 'Watch the film' },
    tell: '“Done” is only a claim until it has been tested. The wheel turns every two seconds, and the time is Qatar’s.',
    about: 'A runner for AI agents. It drives Claude and Codex through a list of tasks, each behind its own wall, and tests every “done” before it counts.',
  },
  sanad: {
    name: 'Sanad',
    arabic: 'سند',
    code: 'https://github.com/unknownyahia/sanad',
    live: { href: 'https://github.com/unknownyahia/sanad#a-change-a-failure-and-the-way-back', label: 'Watch the film' },
    tell: 'Every running version leads back to who asked for it. Five rings close, one after the other.',
    about: 'A platform that deploys apps to Kubernetes through reviewed changes. Every running version leads back to who asked for it and who approved it.',
  },
  khalil: {
    name: 'Khalīl',
    arabic: 'خليل',
    code: 'https://github.com/unknownyahia/khalil-arabic-poetry',
    live: { href: 'https://unknownyahia.github.io/khalil-arabic-poetry/', label: 'Read the poems' },
    tell: 'Arabic verse, weighed foot by foot. The ring shows the 28 syllables of one line.',
    about: 'Any AI model may write the Arabic verse. A verifier with fixed rules weighs every line against the sixteen classical meters, foot by foot.',
  },
  aeris: {
    name: 'AERIS',
    code: 'https://github.com/unknownyahia/aeris',
    live: { href: 'https://github.com/unknownyahia/aeris/blob/main/docs/pictures/aeris.gif', label: 'Watch the film' },
    tell: 'How much life is left in a drone battery, and how sure that is. This one holds 56%.',
    about: 'A web app for the people who look after drone batteries: how much life is left, how sure that is, and what should happen next.',
  },
  tuhfa: {
    name: 'Tuhfa',
    arabic: 'تحفة',
    code: 'https://github.com/unknownyahia/tuhfa',
    live: { href: 'https://unknownyahia.github.io/tuhfa/', label: 'Open the live demo' },
    tell: 'Qatar’s gems, as locals know them. The dots are real cafes, parks and museums.',
    about: 'A city guide for Qatar, for iPhone, Android and the web, in English and in Arabic. The demo runs in your browser.',
  },
  clearplate: {
    name: 'ClearPlate',
    code: 'https://github.com/unknownyahia/clearplate',
    tell: 'What a county’s food inspections say. Each bar is a month of visits.',
    about: 'It captures the public food-inspection records of Wake County each week, keeps every version, and publishes only approved totals.',
  },
  mingrove: {
    name: 'Mingrove',
    code: 'https://github.com/unknownyahia/mingrove',
    tell: 'A social network behind an authenticator app. A code lasts 30 seconds.',
    about: 'A small social network where every account has an authenticator app, and a restored backup never brings back what somebody deleted.',
  },
} satisfies Record<string, Project>;

export type Id = keyof typeof all;
export const projects: Record<Id, Project> = all;
export const ids = Object.keys(all) as Id[];
/** The places on the watch: clockwise from the top, and the one in the middle last. */
export const clockwise: Id[] = ['sanad', 'aeris', 'khalil', 'tuhfa', 'mingrove', 'clearplate', 'runner'];

export const pageOf = (id: Id) => `/projects/${id}/`;
export const nextOf = (id: Id): Id => ids[(ids.indexOf(id) + 1) % ids.length] ?? id;

const COUNT = ['None', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];
const inWords = (n: number) => COUNT[n] ?? String(n);
const open = ids.filter((id) => projects[id].code).length;
export const everyProject = `All ${inWords(ids.length).toLowerCase()} projects`;
export const openOnGitHub = open === ids.length
  ? `${everyProject} are open on GitHub.`
  : `${inWords(open)} of the ${inWords(ids.length).toLowerCase()} projects are open on GitHub, tests included.`;
