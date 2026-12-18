// Shared protocol between the game server and the React clients.

export type RoundKind =
  | "checkin"
  | "followup"
  | "warmup"
  | "emoji"
  | "retro"
  | "kudos"
  | "lastlash";

export type Lang = "en" | "sv" | "fi";
export const LANGS: Lang[] = ["en", "sv", "fi"];
/** Language names as their speakers write them (the lobby's language switch). */
export const LANG_NAMES: Record<Lang, string> = { en: "English", sv: "Svenska", fi: "Suomi" };

/** The best of our languages for a browser language list ("sv-SE", "fi", …); English otherwise. */
export function pickLang(tags: string | undefined): Lang {
  const first = (tags ?? "").split(",")[0].trim().toLowerCase();
  return LANGS.find((l) => first === l || first.startsWith(l + "-")) ?? "en";
}

/** Sprint prompt packs, after common retro formats. */
export type PackId = "mix" | "ssc" | "4ls" | "sailboat" | "msg" | "farewell";
export const PACKS: PackId[] = ["mix", "ssc", "4ls", "sailboat", "msg", "farewell"];
/** Rounds the Farewell pack switches to: fun rounds, the farewell prompts and kudos (no sprint check-in or action items). */
export const FAREWELL_ROUNDS: RoundKind[] = ["warmup", "emoji", "retro", "kudos"];

/** Rounds the facilitator can switch on/off, in play order. "followup" is automatic. */
export const TOGGLEABLE_ROUNDS: RoundKind[] = ["checkin", "warmup", "emoji", "retro", "kudos", "lastlash"];

/** Head-to-head rounds: everyone gets two prompts, answers go up against each other. */
export const isHeadToHead = (k: RoundKind | undefined) =>
  k === "warmup" || k === "emoji" || k === "retro";

export interface Settings {
  /** Hide who wrote what, and hide scores. */
  anonymous: boolean;
  rounds: RoundKind[];
  /** Time to write head-to-head and Last Lash answers. 0 = no limit (ends when everyone is done, or on Next). */
  answerSeconds: number;
  /** Time to vote. 0 = no limit (ends when everyone has voted, or on Next). */
  voteSeconds: number;
  /** Facilitator-written prompts, mixed into the retro round first. */
  customPrompts: string[];
  /** The prompt used for the final "action items" round. */
  lashPrompt: string;
  /** How many answers each player may submit in the final round. */
  lashMaxAnswers: number;
  /** How many votes each player gets in the final round. */
  lashVotes: number;
  /** Number of "The Sprint" rounds. 0 = automatic (based on player count). */
  sprintRounds: number;
  /** Discussion time after each Sprint matchup. 0 = wait for the facilitator, NO_TALK = no pause. */
  discussionSeconds: number;
  /** Last retro's action items, revisited in a "Did we do it?" round. */
  previousItems: string[];
  /** Language for prompts and screens. */
  lang: Lang;
  /** Which prompt pack The Sprint uses. */
  pack: PackId;
  /** Farewell pack: who we're saying goodbye to (fills {name} in its prompts). */
  honoree: string;
  /** Read round titles and prompts aloud on the big screen (when the server has speech). */
  speech: boolean;
  /** With TRIO_MIN_PLAYERS or more, matchups are three answers at once (shorter rounds). */
  trios: boolean;
  /** Prompts each player answers per head-to-head round. 0 = auto (2, or 1 with ONE_PROMPT_MIN_PLAYERS+). */
  promptsEach: number;
  /** Look of the big screen and phones. */
  theme: ThemeId;
  /** Effect on the big screen's voice (src/sound.ts). */
  voiceFx: VoiceFxId;
  /** Team members who aren't at the retro: they can still get kudos and own action items. */
  absentees: string[];
}

/** Absent team members (Settings.absentees) stand in for players as "away:Name". */
export const AWAY_PREFIX = "away:";
export const awayId = (name: string) => AWAY_PREFIX + name;
export const isAway = (id: string) => id.startsWith(AWAY_PREFIX);
/** Plate colour and avatar for someone who isn't here. */
export const AWAY_COLOR = "#d6d0e2";
export const AWAY_AVATAR = "👤";
export const MAX_ABSENTEES = 12;

/** "studio": a plate reverb for bigger meeting rooms. "off": the clip as is. (The "radio" preset is gone since v0.9: saved games fall back to studio.) */
export type VoiceFxId = "studio" | "off";
export const VOICE_FX: VoiceFxId[] = ["studio", "off"];

/** "studio": calmer colours for meeting rooms. "party": the original neon look. */
export type ThemeId = "studio" | "party";
export const THEMES: ThemeId[] = ["studio", "party"];
/** discussionSeconds value for "0 s": Sprint results move on after the same short cooldown as the Warm-up. */
export const NO_TALK = -1;

/** From this many players, head-to-head rounds use three-way matchups (when Settings.trios is on). */
export const TRIO_MIN_PLAYERS = 8;

export const DEFAULT_LASH_PROMPT: Record<Lang, string> = {
  en: "One concrete thing we should change next sprint",
  sv: "En konkret sak vi borde ändra nästa sprint",
  fi: "Yksi konkreettinen asia, jonka muutamme ensi sprintissä",
};

export const DEFAULT_SETTINGS: Settings = {
  anonymous: false,
  rounds: ["checkin", "warmup", "emoji", "retro", "kudos", "lastlash"],
  answerSeconds: 0,
  voteSeconds: 0,
  customPrompts: [],
  lashPrompt: DEFAULT_LASH_PROMPT.en,
  lashMaxAnswers: 2,
  lashVotes: 3,
  sprintRounds: 0,
  discussionSeconds: 60,
  previousItems: [],
  lang: "en",
  pack: "mix",
  honoree: "",
  speech: true,
  trios: true,
  promptsEach: 0,
  theme: "studio",
  voiceFx: "studio",
  absentees: [],
};

/** From this many players, everyone gets one prompt per round instead of two (when promptsEach is auto). */
export const ONE_PROMPT_MIN_PLAYERS = 12;

/** How many prompts each player gets per head-to-head round. */
export function promptsEach(settings: Pick<Settings, "promptsEach">, players: number): 1 | 2 {
  if (settings.promptsEach === 1 || settings.promptsEach === 2) return settings.promptsEach;
  return players >= ONE_PROMPT_MIN_PLAYERS ? 1 : 2;
}

/** How many Sprint rounds "auto" gives: at least two, three for tiny teams. */
export function autoSprintRounds(players: number) {
  return players <= 3 ? 3 : 2;
}

/** The actual sequence of rounds a game will play. */
export function planRounds(settings: Settings, players: number): RoundKind[] {
  const plan: RoundKind[] = [];
  const on = new Set(settings.rounds);
  const followup = settings.previousItems.length > 0;
  if (on.has("checkin")) plan.push("checkin");
  if (followup) plan.push("followup");
  if (on.has("warmup")) plan.push("warmup");
  if (on.has("emoji")) plan.push("emoji");
  if (on.has("retro")) {
    const n = settings.sprintRounds || autoSprintRounds(players);
    for (let i = 0; i < n; i++) plan.push("retro");
  }
  if (on.has("kudos")) plan.push("kudos");
  if (on.has("lastlash")) plan.push("lastlash");
  return plan;
}

export type Phase =
  | "lobby"
  | "roundIntro"
  | "answering"
  | "matchupIntro"
  | "voting"
  | "matchupResult"
  | "roundResult"
  | "pollResult"
  | "lashVoting"
  | "lashResult"
  | "highlights"
  | "podium"
  | "summary";

export const AVATARS = [
  "🦊", "🐙", "🦉", "🐸", "🦄", "🐝", "🐳", "🦖", "🐧", "🦔", "🐢", "🦩",
  "🐼", "🦁", "🐌", "🦦", "🐨", "🦜", "🐞", "🦀", "🐯", "🐵", "🦥", "🐲",
];
export const AUDIENCE_AVATARS = ["🍿", "🎩", "🕶️", "🧐", "🤠", "👽", "🤖", "🧙"];
/** Name-plate colours. All work with dark text. */
export const PLATE_COLORS = [
  "#ffcf33", "#ff5ca8", "#3ee0c5", "#7c8cff", "#ff8a3d",
  "#9be15d", "#c77dff", "#4cc9f0", "#ff7b7b", "#f9a8d4",
];

export interface PublicPlayer {
  id: string;
  name: string;
  avatar: string;
  /** Name-plate colour (one of PLATE_COLORS). */
  color: string;
  connected: boolean;
  score: number;
  /** Audience members vote and react, but don't answer or score. */
  audience?: boolean;
  /** Can start, advance and hold the game from their phone. */
  vip?: boolean;
}

/** Someone who voted, as shown on their name plate. */
export interface VoterView {
  name: string;
  avatar: string;
  color: string;
  audience?: boolean;
}

export type Callout =
  | { kind: "streak"; name: string; n: number }
  | { kind: "comeback"; name: string };

/** A finished or in-progress head-to-head, as shown on screen. */
export interface MatchupView {
  id: string;
  prompt: string;
  /** Two answers (head-to-head), or three in a three-way matchup. */
  answers: string[];
  /** Only revealed in non-anonymous mode, after voting. */
  authors?: string[];
  /** Authors' plates, only in non-anonymous mode after voting. */
  authorPlates?: (VoterView | null)[];
  /** When the answers are read aloud: ms after the voting screen appears that each card should have landed. */
  answerAt?: number[];
  /** Vote counts per side, only after voting closes. */
  votes?: number[];
  /** Who voted for each side (names), only in non-anonymous mode after voting. */
  voterNames?: string[][];
  /** Voters' plates per side, only in non-anonymous mode after voting. */
  voters?: VoterView[][];
  /** Points awarded per side, only in non-anonymous mode. */
  points?: number[];
  unanimous?: boolean;
  /** Sides answered automatically after the timer ran out (shown after the vote). */
  auto?: boolean[];
  /** How many people voted "neither". */
  skips?: number;
  /** A streak or comeback worth shouting about (non-anonymous only). */
  callout?: Callout;
}

export interface LashAnswerView {
  id: string;
  text: string;
  votes?: number;
  author?: string;
  /** People who volunteered to own this action item (always shown). */
  owners?: { name: string; avatar: string; color?: string }[];
}

export interface KudosView {
  /** Recipient's name, or null for "the whole team". */
  to: string | null;
  avatar?: string;
  color?: string;
  text: string;
}

export const MOODS = [
  { emoji: "☀️", label: "Sunny" },
  { emoji: "🌤️", label: "Mostly good" },
  { emoji: "☁️", label: "Meh" },
  { emoji: "🌧️", label: "Rough" },
  { emoji: "⛈️", label: "Stormy" },
] as const;

export const FOLLOWUP_OPTIONS = [
  { emoji: "✅", label: "Done" },
  { emoji: "🟡", label: "Partly" },
  { emoji: "❌", label: "Not done" },
] as const;

export interface FollowupItemView {
  text: string;
  /** Counts per FOLLOWUP_OPTIONS index. */
  counts: number[];
}

export interface SummaryRound {
  kind: RoundKind;
  title: string;
  matchups: MatchupView[];
  lashPrompt?: string;
  lashAnswers?: LashAnswerView[];
  /** Check-in: counts per MOODS index. */
  moodCounts?: number[];
  followupItems?: FollowupItemView[];
  kudos?: KudosView[];
}

/** What the big screen receives. */
export interface HostView {
  role: "host";
  code: string;
  phase: Phase;
  settings: Settings;
  players: PublicPlayer[];
  roundNumber: number;
  roundCount: number;
  roundKind?: RoundKind;
  roundTitle?: string;
  /** The planned rounds (in the lobby: what Start would play now). */
  plan: { kind: RoundKind; title: string }[];
  /** Milliseconds left on the current timer at send time. */
  remainingMs: number | null;
  /** Set while the facilitator holds the timer: what was left. */
  pausedMs: number | null;
  /** Player ids that have finished the current task (answering/voting). */
  doneIds: string[];
  /** Player ids expected to act in the current phase. */
  expectedIds: string[];
  matchup?: MatchupView;
  matchupNumber?: number;
  matchupCount?: number;
  lashPrompt?: string;
  lashAnswers?: LashAnswerView[];
  /** pollResult of a check-in round. */
  moodCounts?: number[];
  /** pollResult of a follow-up round. */
  followupItems?: FollowupItemView[];
  /** pollResult of a kudos round. */
  kudos?: KudosView[];
  /** pollResult of a kudos round: when each card lands (ms after the screen appears), in step with the voice. */
  kudosAt?: number[];
  /** answering (head-to-head): prompts per player this round. */
  promptsEach?: number;
  /** roundResult: someone new is in first place. */
  leadChange?: string;
  /** roundIntro: the round waits for these players' phones (empty: everyone is back, starting now). */
  waitingFor?: string[];
  /** The server can synthesise speech (shows the lobby toggle). */
  speechAvailable: boolean;
  /** Clips the big screen should play for this screen, in order. */
  say?: SpokenClip[];
  /** highlights: the game's best answers. */
  highlights?: HighlightView[];
  summary?: SummaryRound[];
}

/** A synthesised line, served by the game server. */
export interface SpokenClip {
  id: string;
  url: string;
  ms: number;
  /** Start this many ms after the screen appears (default: right after the previous clip). */
  at?: number;
}

/** One of the game's best answers, replayed before the podium. */
export interface HighlightView {
  prompt: string;
  answer: string;
  votes: number;
  total: number;
  unanimous: boolean;
  round: string;
  emoji: boolean;
  /** Who wrote it, outside anonymous mode. */
  author?: VoterView | null;
}

/** Big-screen timing the server also needs: when the podium reveals its parts, and the highlight cards. */
export const PODIUM_REVEAL = { intro: 3300, first: 5100 } as const;
export const HIGHLIGHT_STEP_MS = 3200;

/**
 * Standings after a round (ms after the screen appears): rows land from last
 * place up once the voice has spoken (voiceEnd, 0 if silent), then a pause and
 * the leader(s). `done` is when the screen may move on.
 */
export function standingsTiming(n: number, voiceEnd: number) {
  const start = Math.max(1600, voiceEnd + 400);
  const step = Math.max(350, Math.min(700, 4200 / Math.max(1, n)));
  const leader = start + Math.max(0, n - 1) * step + (n > 1 ? 1100 : 0);
  return { start, step, leader, done: leader + 4500 };
}

/** Matchup reveal: when each of n vote plates lands, and when the result shows (ms after the screen appears). */
export function revealTiming(n: number) {
  const step = Math.max(170, Math.min(420, 4200 / Math.max(1, n)));
  const start = 900;
  return { start, step, result: start + n * step + 400 };
}

/** Vote counts per side. */
export function tally(votes: Record<string, number>, sides: number): number[] {
  const counts = Array.from({ length: sides }, () => 0);
  for (const v of Object.values(votes)) if (v >= 0 && v < sides) counts[v]++;
  return counts;
}

/** The side with strictly the most votes, or null for a tie at the top. */
export function winnerOf(counts: number[]): number | null {
  const best = Math.max(...counts);
  const top = counts.filter((c) => c === best).length;
  return top === 1 ? counts.indexOf(best) : null;
}

/** Competition ranking (1, 2, 2, 4): equal scores share a place. */
export function places(scores: number[]): number[] {
  return scores.map((s) => 1 + scores.filter((x) => x > s).length);
}

export interface PromptTask {
  matchupId: string;
  prompt: string;
  answer: string | null;
}

/** A phone's own result for the matchup just revealed. */
export type MyResult =
  | {
      kind: "author";
      /** null = tie */
      won: boolean | null;
      unanimous: boolean;
      /** My votes first, then the other sides' (most first). */
      votes: number[];
      /** null in anonymous mode. */
      points: number | null;
      /** The timer ran out and the game answered for me. */
      auto?: boolean;
    }
  | { kind: "voter"; pickedWinner: boolean | null };

/** What a phone receives. */
export interface PlayerView {
  role: "player";
  code: string;
  phase: Phase;
  lang: Lang;
  you: PublicPlayer | null;
  anonymous: boolean;
  remainingMs: number | null;
  roundKind?: RoundKind;
  roundTitle?: string;
  /** Lobby: avatars other players already have. */
  takenAvatars?: string[];
  /** Answering phase (head-to-head rounds). */
  tasks?: PromptTask[];
  /** Answering phase (last lash). */
  lashPrompt?: string;
  lashMaxAnswers?: number;
  myLashAnswers?: string[];
  /** Answering phase (check-in). */
  myMood?: number | null;
  /** Answering phase (follow-up): the items and my answers so far. */
  followup?: { items: string[]; mine: (number | null)[] };
  /** Answering phase (kudos): who I can thank, and what I sent. */
  kudosForm?: {
    /** Players, then absent team members (`away`). */
    teammates: { id: string; name: string; avatar: string; color: string; away?: boolean }[];
    mine: { to: string; text: string } | null;
  };
  /** matchupIntro: the prompt coming up. */
  upNext?: string;
  /** Voting phase (head-to-head). */
  vote?: {
    matchupId: string;
    prompt: string;
    answers: string[];
    canVote: boolean;
    myChoice: number | null;
    /** Voted "neither". */
    skipped: boolean;
  };
  /** matchupResult: how it went for me. */
  myResult?: MyResult;
  /** matchupResult: ms until the big screen shows the winner; keep myResult to yourself until then. */
  resultInMs?: number;
  /** roundResult / podium / summary, non-anonymous players only. */
  myRank?: { rank: number; of: number; score: number };
  /** Voting phase (last lash). */
  lashBallot?: {
    answers: { id: string; text: string; mine: boolean }[];
    votesAllowed: number;
    myVotes: string[];
    submitted: boolean;
  };
  /** Last Lash results: top items people can volunteer to own. */
  claimable?: {
    id: string;
    text: string;
    votes: number;
    owners: string[];
    mine: boolean;
    /** Absent team members anyone can put down as owners (on: already an owner). */
    away?: { id: string; name: string; on: boolean }[];
  }[];
  /** Only for VIP phones: what the remote control can do right now. */
  vipControls?: {
    canStart: boolean;
    timed: boolean;
    paused: boolean;
    /** roundIntro: how many phones the round is waiting for. */
    waiting?: number;
    matchupNumber?: number;
    matchupCount?: number;
    roundNumber: number;
    roundCount: number;
  };
  playerCount: number;
  minPlayers: number;
  theme: ThemeId;
}

export type ServerMessage =
  | { t: "view"; view: HostView | PlayerView }
  | { t: "error"; message: string }
  /** Sent to the big screen only. */
  /** `from` (the player's id) lets the big screen float it up from their avatar; left out in anonymous mode. */
  | { t: "reaction"; emoji: string; avatar?: string; from?: string }
  /** Big screens: someone left the lobby from their phone. */
  | { t: "left"; name: string }
  /** To the first big screen of a room: keep this to reconnect as the host. */
  | { t: "hostToken"; token: string };

export type ClientMessage =
  | { t: "helloHost"; token?: string }
  /** An extra big screen (another room, or a remote viewer): shows the show, controls nothing. */
  | { t: "helloScreen" }
  | { t: "helloPlayer"; name: string; audience?: boolean; avatar?: string; color?: string }
  | { t: "profile"; avatar: string; color: string }
  /** Leave the room for good (lobby only). */
  | { t: "leave" }
  | { t: "settings"; settings: Partial<Settings> }
  | { t: "start" }
  | { t: "next" }
  | { t: "hold" }
  | { t: "kick"; playerId: string }
  | { t: "vip"; playerId: string; on: boolean }
  | { t: "restart" }
  | { t: "answer"; matchupId: string; text: string }
  | { t: "lashAnswers"; texts: string[] }
  /** choice null = "neither": counts as voted, scores nobody. */
  | { t: "vote"; matchupId: string; choice: number | null }
  | { t: "lashVote"; answerIds: string[] }
  | { t: "mood"; value: number }
  | { t: "followup"; answers: (number | null)[] }
  | { t: "kudos"; to: string; text: string }
  /** `for`: put an absent team member (an "away:" id) down as owner instead of yourself. */
  | { t: "claim"; answerId: string; on: boolean; for?: string }
  | { t: "react"; emoji: string };

export const MIN_PLAYERS = 3;
export const MAX_PLAYERS = 16;
export const MAX_AUDIENCE = 40;
export const MAX_ANSWER_LENGTH = 80;
export const MAX_EMOJI_LENGTH = 40;
export const MAX_LASH_LENGTH = 120;
export const MAX_KUDOS_LENGTH = 120;
export const MAX_PREVIOUS_ITEMS = 10;
/** Kudos addressed to everyone. */
export const KUDOS_TEAM = "team";

export const REACTIONS = ["😂", "🔥", "👏", "😮", "🙈", "💯"];

/** Keep only emoji (incl. ZWJ sequences, skin tones, flags) and single spaces. */
export function emojiOnly(s: string): string {
  const parts = s.match(
    /\p{Regional_Indicator}{2}|(?:\p{Extended_Pictographic}|[#*0-9]️?⃣)(?:️|\p{Emoji_Modifier})*(?:‍\p{Extended_Pictographic}(?:️|\p{Emoji_Modifier})*)*| /gu,
  );
  return (parts ?? []).join("").replace(/ {2,}/g, " ").trim();
}

/** Parse pasted text (e.g. last retro's Markdown export, in any of our languages) into action items. */
export function parsePreviousItems(text: string): string[] {
  let lines = text.split(/\r?\n/);
  const start = lines.findIndex((l) => /^#+\s*(action items|åtgärder|toimenpiteet)/i.test(l.trim()));
  if (start >= 0) {
    const rest = lines.slice(start + 1);
    const end = rest.findIndex((l) => /^#+\s/.test(l.trim()));
    lines = end >= 0 ? rest.slice(0, end) : rest;
  }
  return lines
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith("#") && !/^_.*_$/.test(l))
    .map((l) =>
      l
        .replace(/^(?:[-*+]|\d+[.)])\s+/, "")
        .replace(/^\[[ xX]\]\s+/, "")
        .replace(/\s*\((?:idea|idé): [^)]*\)\s*$/i, "") // our export: "(idea: Name)"
        .replace(/\s+—\s+(?:owners?|ägare|omistaja):.*$/i, "") // our export: "— owner: Name"
        .replace(/(\(\d+ (?:votes?|röster|röst|ääntä|ääni)\))\s+—\s+[^—]*$/i, "$1") // v0.1 export: "(3 votes) — Name"
        .replace(/\s*\(\d+ (?:votes?|röster|röst|ääntä|ääni)\)\s*$/i, "")
        .trim(),
    )
    .filter(Boolean)
    .slice(0, MAX_PREVIOUS_ITEMS);
}
