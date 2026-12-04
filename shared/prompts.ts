// Prompt library. Warm-up prompts are pure fun; retro prompts are playful
// but should surface real things about the sprint. Swedish lives in prompts-sv.ts.
import type { Lang, PackId } from "./types";
import { SV } from "./prompts-sv";

export interface PromptSet {
  warmup: string[];
  /** The classic Sprint mix. */
  retro: string[];
  emoji: string[];
  /** Sprint prompts per retro format. */
  packs: Record<Exclude<PackId, "mix">, string[]>;
  /** "Help me" answers for when your mind goes blank. Deliberately generic. */
  safetyQuips: string[];
  safetyEmoji: string[];
  /** Shown during the Sprint discussion pause, to turn laughs into talk. */
  discussion: string[];
  /** The discussion pause in the Farewell pack ({name} is the person leaving). */
  farewellDiscussion: string[];
  /** The Emoji round in the Farewell pack. */
  farewellEmoji: string[];
  /** Big-screen commentary. Picked deterministically per moment, so it doesn't flicker. */
  commentary: {
    voting: string[];
    unanimous: string[];
    close: string[];
    tie: string[];
    blowout: string[];
    answering: string[];
    roundDone: string[];
    kudos: string[];
  };
}

const EN: PromptSet = {
  warmup: [
    "The worst possible name for a sprint",
    "A new Jira status we desperately need",
    "The worst possible commit message",
    "What the build server dreams about at night",
    "A rejected agile ceremony",
    "A terrible thing to say at the start of a standup",
    "The real reason the deploy failed",
    "A motivational poster for the dev team",
    "A feature absolutely nobody asked for",
    "What the coffee machine would say in a retro",
    "The worst possible error message",
    "A product owner's secret superpower",
    "A dangerous thing to put in a story point estimate",
    "The worst name for a microservice",
    "What 'it works on my machine' really means",
    "A sticky note that should never go on the board",
    "The worst team-building activity",
    "Something you should never say to QA",
    "What the legacy code would say if it could talk",
    "A new Agile Manifesto value nobody agreed to",
    "The name of the team's first album",
    "A bad reason to cancel the sprint",
  ],
  retro: [
    "This sprint, described in five words",
    "If this sprint was a movie, its title would be…",
    "The thing that slowed us down the most",
    "Something we should stop doing immediately",
    "Something we should start doing",
    "A meeting that could have been a message",
    "The biggest surprise of the sprint",
    "What we'd do with one extra week",
    "The best moment of the sprint",
    "A risk nobody is talking about",
    "If our board could talk, it would say…",
    "Something that made you smile this sprint",
    "Our definition of done is secretly missing…",
    "The most confusing ticket, as a movie tagline",
    "A process we follow that nobody remembers the reason for",
    "What we'd tell ourselves at the start of the sprint",
    "The unsung hero of this sprint (person, tool or habit)",
    "The thing we keep saying we'll fix",
    "Our biggest win, as a newspaper headline",
    "If this sprint had a soundtrack, the song would be…",
    "One thing that should be easier than it is",
    "The weather report for this sprint",
  ],
  emoji: [
    "This sprint, in three emoji",
    "Your Monday morning standup face",
    "The production incident, as told by emoji",
    "Our backlog right now",
    "What the CI pipeline feels like",
    "Your reaction when the scope changes mid-sprint",
    "The team's group chat after a release",
    "The legacy codebase, as a creature",
    "How the demo went",
    "Your inbox after one day off",
    "The perfect sprint, in emoji",
    "What really happens in code review",
    "The planning meeting in emoji",
    "Our tech debt, visualised",
  ],
  packs: {
    ssc: [
      "Something we should STOP doing, as a public service announcement",
      "Something we should START doing, pitched like a late-night infomercial",
      "Something we should CONTINUE doing, as a tribute song title",
      "The habit we'd stop first if nobody was watching",
      "A tiny thing we could start tomorrow morning",
      "The thing we do that's secretly working really well",
      "Stop, start or continue: our standups, in one sentence",
      "The meeting we should stop having, as an obituary headline",
      "A tool we should start using, described by its biggest fan",
      "The one thing we must keep doing, or everything falls apart",
      "Something we started this sprint that deserves to continue",
      "A rule we should stop following",
    ],
    "4ls": [
      "What I LIKED this sprint, as a five-star review",
      "Something I LEARNED, as a fortune cookie message",
      "What we LACKED, as a missing-person poster",
      "What I LONGED FOR, as a wish to a genie",
      "The best part of the sprint, as a movie trailer voice-over",
      "Something I learned the hard way",
      "What we were short on this sprint (besides time)",
      "If I could have one thing next sprint, it would be…",
      "A lesson this sprint taught us, as a motivational poster",
      "The thing I liked that nobody noticed",
      "What we lacked, as a shopping list",
      "What I longed for, as a dating profile",
    ],
    sailboat: [
      "The wind in our sails this sprint",
      "The anchor that slowed us down, as a band name",
      "A rock we might hit next sprint",
      "Our island (the goal), as a travel brochure",
      "The pirate ship on the horizon (a risk), described by its captain",
      "What our crew needs more of",
      "The leak in the boat we keep patching",
      "Our captain's log entry for this sprint",
      "The lighthouse that kept us on course",
      "The storm we sailed through, as a weather warning",
      "Something we should throw overboard",
      "The treasure we found this sprint",
    ],
    msg: [
      "Something that made me MAD, as a strongly worded letter",
      "Something that made me SAD, as a country song title",
      "Something that made me GLAD, as a greeting card",
      "My rage-quit moment of the sprint",
      "A small thing that ruined a whole afternoon",
      "The moment I almost cried (happy or otherwise)",
      "What made me do a little victory dance",
      "The most frustrating ticket, as a horror movie title",
      "A goodbye letter to something we lost this sprint",
      "The best surprise of the sprint, as a news headline",
      "What I'd shout from the rooftops if I could",
      "Something that deserves a thank-you note",
    ],
    // Farewell: saying goodbye to a colleague. {name} is filled in from the lobby.
    // Light and kind, and answerable by people who barely know them.
    farewell: [
      "The real reason {name} is leaving, according to the rumours",
      "{name}'s new job title, as a movie title",
      "{name}'s out-of-office reply, forever",
      "The first thing {name} will do now that there are no more stand-ups",
      "A warning label for whoever takes over {name}'s desk",
      "Something we should name in {name}'s honour",
      "{name}'s farewell speech, in five words",
      "The thing {name} will miss most about this place (be honest)",
      "The thing {name} will definitely NOT miss",
      "A going-away gift for {name} that costs less than a coffee",
      "{name}'s last message in the team chat",
      "What {name} will write on LinkedIn about this job",
      "A secret talent {name} has been hiding from us",
      "The title of {name}'s autobiography",
      "The best advice for {name}'s new colleagues",
      "What the office will sound like without {name}",
      "The plaque we'll put up where {name} used to sit",
      "The song that should play as {name} walks out the door",
      "{name} in the year 2035: what are they up to?",
      "The one meeting {name} should be allowed to skip forever",
      "A new public holiday named after {name}: how do we celebrate it?",
      "Something {name} taught us, as a motivational poster",
      "If {name} were a coffee order",
      "The headline when {name} gets famous at the new place",
    ],
  },
  safetyQuips: [
    "Synergy, but louder",
    "A spreadsheet with feelings",
    "Whatever the intern said",
    "Three raccoons in a trench coat",
    "It's always DNS",
    "A strongly worded sticky note",
    "Vibes-driven development",
    "The printer, somehow",
    "One more meeting about meetings",
    "A Jira ticket that achieved sentience",
    "Ctrl+Z, but for life",
    "Mysterious YAML",
    "A very confident guess",
    "Nobody knows, and that's the beauty of it",
  ],
  safetyEmoji: ["🔥🐶☕", "🤡🎪🚀", "🙈🙉🙊", "📉😬📈", "🐌⏳💤", "🧯🔥🧯", "🤷‍♀️🤷🤷‍♂️", "🎢🤢🎉", "🦆🔍🐛"],
  farewellEmoji: [
    "{name}'s last day, in three emoji",
    "{name}'s next job, in emoji",
    "{name} at the coffee machine, in emoji",
    "{name}'s commute, in emoji",
    "{name}'s first week of freedom, in emoji",
    "Working with {name}, in three emoji",
    "{name}'s farewell party, in emoji",
    "What {name} is taking home in the cardboard box",
    "{name}'s reaction to this game, in emoji",
    "Your face when you heard {name} was leaving",
    "{name}'s superpower, in emoji",
    "{name}'s Friday afternoon, in emoji",
    "The office after {name} leaves, in emoji",
    "{name} in five years, in emoji",
  ],
  farewellDiscussion: [
    "{name}, is any of that true?",
    "Story time: who has a memory of {name} like this?",
    "{name}, which answer are you framing?",
    "What will we actually miss about working with {name}?",
    "Anyone want to add a real thank-you?",
    "{name}, any advice for us before you go?",
  ],
  discussion: [
    "Is there something real behind the winning answer?",
    "What would have prevented this?",
    "Who else felt this way?",
    "What's one small thing we could try next sprint?",
    "Is this a one-off, or a pattern?",
    "What did we learn here?",
    "What should we keep doing?",
    "Does anyone see this differently?",
    "What's the smallest fix that would help?",
    "If we ignore this, what happens next sprint?",
  ],
  commentary: {
    voting: [
      "Choose wisely. The burndown chart is watching.",
      "Vote with your heart. Or your sense of humour.",
      "No pressure, but history will remember this.",
      "Take your time. Actually, don't, there's a timer.",
      "Somewhere, a scrum master is taking notes.",
    ],
    unanimous: [
      "A clean sweep! Not a single dissenting vote.",
      "Total consensus. Mark the calendar.",
      "Everyone agreed on something. A retro first.",
    ],
    close: ["That was close. Like a Friday deploy.", "Neck and neck!", "Photo finish!"],
    tie: ["A perfect tie. Diplomacy wins.", "Dead even. Nobody wins, nobody cries."],
    blowout: ["Not even close.", "A decisive victory.", "The people have spoken, loudly."],
    answering: [
      "Thinking music intensifies…",
      "The best answers are written in the last 10 seconds.",
      "Stuck? There's a help button on your phone.",
      "Remember: there are no wrong answers. Only funny ones.",
    ],
    roundDone: [
      "The leaderboard has shifted.",
      "Stretch, sip some coffee, get ready.",
      "Points are temporary. Retro insights are forever.",
    ],
    kudos: ["A little appreciation goes a long way.", "Say something nice. It's anonymous."],
  },
};

const SETS: Record<Lang, PromptSet> = { en: EN, sv: SV };

export function prompts(lang: Lang | undefined): PromptSet {
  return SETS[lang ?? "en"] ?? EN;
}

/** The Farewell pack's stand-in when no name is given. */
export const FAREWELL_SOMEONE: Record<Lang, string> = { en: "our colleague", sv: "vår kollega" };

/** Who a Farewell game says goodbye to (a stand-in without a name), or null for a normal retro. */
export function farewellName(s: { pack: PackId; honoree?: string; lang: Lang }): string | null {
  return s.pack === "farewell" ? s.honoree?.trim() || FAREWELL_SOMEONE[s.lang] : null;
}

/** Fill in the person we're saying goodbye to ({name} in the Farewell pack). */
export function withName(text: string, name: string) {
  return text.replaceAll("{name}", name);
}

/** Sprint prompts for a pack. "mix" is the classic list. */
export function sprintPrompts(lang: Lang | undefined, pack: PackId): string[] {
  const set = prompts(lang);
  return pack === "mix" ? set.retro : set.packs[pack] ?? set.retro;
}

/** Stable pick from a list based on a string seed (e.g. a matchup id). */
export function pick<T>(items: readonly T[], seed: string): T {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) | 0;
  return items[Math.abs(h) % items.length];
}

export function shuffle<T>(items: T[]): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
