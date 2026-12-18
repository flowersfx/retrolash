# Retrolash

A Quiplash-style party game for Scrum retrospectives. The meeting-room screen hosts the game; everyone plays on their phone by scanning a QR code. No accounts, no app install.

## How a game runs

1. **Lobby.** The host opens the site on the big screen and clicks *Host a retro*. Players scan the QR code (or enter the 4-letter room code) and type a name. You need at least 3 players. The lobby shows the line-up of rounds.
2. **Check-in.** Everyone picks a sprint "weather" (☀️ to ⛈️) on their phone. The big screen shows the spread, never who picked what.
3. **Did we do it?** Only when you paste last retro's action items in the lobby settings. Everyone marks each item ✅ done, 🟡 partly or ❌ not done.
4. **Warm-up.** A pure-fun icebreaker. Each player gets two silly prompts. Every prompt goes to two players, and their answers go head-to-head on the big screen while everyone else votes. With **8 or more players**, most prompts go to three players instead, and three answers battle at once, so the rounds stay short (switch off under *More settings*). With **12 or more**, everyone gets one prompt per round instead of two (*Prompts per player* under *More settings*).
5. **Emoji Only.** Same format, but answers are emoji only.
6. **The Sprint.** Head-to-head with retro prompts ("The thing that slowed us down the most", "If this sprint was a movie…"). It's played over at least two rounds (three with only three players), and later rounds score more. After each matchup there's a discussion pause with a talking point and a 60-second timer. Pick a **Sprint format** in the lobby to use prompts after a classic retro format: Start · Stop · Continue, 4Ls, Sailboat, or Mad · Sad · Glad. **Farewell 👋** turns the game into a goodbye party for a colleague: type their name in the lobby, and the Sprint becomes "Farewell, Tomas!" and the Emoji round is about them too, with light prompts anyone can answer, even people who barely know them. It also switches the rounds to Warm-up, Emoji Only, Farewell and Kudos (no sprint check-in or action items).
7. **Kudos.** Everyone writes an anonymous shout-out to a teammate (or the whole team). The notes land on the big screen one by one.
8. **Last Lash: Action Items.** Everyone answers the same prompt (default: *"One concrete thing we should change next sprint"*), with up to 2 ideas each, then gets 3 votes. On the results screen people tap **I'll take it** on their phone to own an item.
9. **Highlights and podium.** The three best answers of the game come back one by one. Then third place, second place, a drumroll and the winner with a crown and confetti (equal scores share a place). The podium is skipped in Anonymous mode.
10. **Summary.** Action items with owners, the sprint weather, the follow-up results, kudos, every sprint answer with its votes, and the scores. *Copy as Markdown* pastes into Confluence, Jira or Slack; *Download .md* saves it. Next time, paste that Markdown into the lobby to run *Did we do it?*.

Everything up to the Last Lash results moves on by itself, so the game keeps going even if the facilitator gets pulled into the discussion. Writing and voting have no time limit by default: they end as soon as everyone is done (or when the facilitator presses Next). Results and discussions run on timers. The Last Lash results and the summary wait for the facilitator.

The whole game (screens, phones, prompts and the Markdown export) is available in **English, Swedish and Finnish**; switch in the lobby.

Voters who like none of the answers can tap **🤷 Neither**: it counts as voted, and nobody gets the point. A vote can be changed until time runs out.

As in Quiplash, answers are anonymous while people vote. After the vote, the screen shows who wrote what, and the voters' avatars fly onto the answer they picked. You can switch on **Anonymous mode** in the lobby to hide authors, voters and scores entirely. Owners of action items are always shown, because volunteering is a deliberate choice.

### Audience

Someone dropping in mid-retro (a PO, a manager) can tap **Join as audience** on their phone. The audience votes in the head-to-heads and the Last Lash, reacts, and can volunteer to own an action item, but doesn't write answers, score, or take part in the check-in. When all players have voted, the audience gets a few more seconds before the vote closes. Up to 40 audience members; full players are capped at 16.

### On the big screen

- Each matchup opens with its number slamming in and the prompt typing out while a fuse burns down. Then the cards fly in.
- On the reveal, the voters' coloured name plates fly onto the answer they picked, one by one. Then the scores count up. Cards leave the screen with one of five random exits.
- A clean sweep is a **RETROLASH**: the losing card gets knocked out, and the winner takes centre stage with confetti.
- Win streaks ("Hat trick!"), comebacks from last place and lead changes get called out.
- The Last Lash results reveal from the bottom up with a drumroll.
- A small QR code in the header lets latecomers join mid-game.
- **Spoken prompts:** the voice welcomes everyone, announces each round ("Round 3. The Sprint!"), reads the prompts and then the answers as the cards fly in (not in the emoji round), reads each kudos note as its card lands, reacts to results ("Ooh, that was close!"), wraps up, and names the winner on the podium. With Azure AI Speech set up (see [infra/README.md](infra/README.md)), the big screen reads round titles and prompts aloud in English, Swedish or Finnish, and the intros stretch to fit. Toggle it in the lobby; the 🎵 panel has a voice volume. Without Speech the game simply runs silent.
- Sound effects and lofi background music are generated in the browser. Five tracks follow the game: an easy groove in the lobby, a sparse one while people write, more push during matchups, a quiet pad during discussions and something brighter for the finale (the 🎵 panel shows what's playing). 🔊 mutes everything; 🎵 opens music on/off and separate volume sliders for music and sound effects (remembered in the browser). Browsers only allow sound after the first click or key press on the page.
- Players can tap emoji reactions on their phone while they wait. The reactions float up from the sender's avatar on the big screen (from the bottom edge in Anonymous mode).
- A 🆘 *Help me* button on the phone fills in a ready-made silly answer when someone is stuck. If a player runs out of time, the game answers for them the same way, so no matchup is a walkover. An auto-answer is marked on the card after the vote and earns half points.

### Facilitator controls (big screen)

- The browser that opens a room first becomes its big screen and keeps a secret for it. Another browser opening `/?host=<code>` is turned away, so players who see the room code can't take over. On another laptop, start a new room, or make someone VIP to run the game from a phone.
- **Extra screens** for a second meeting room or remote people: `/?screen=<code>` (the lobby shows the link). They show the same show with their own sound, but can't control anything. See [docs/TEAMS.md](docs/TEAMS.md) for running hybrid retros with Teams.
- **Look:** *Studio* (default, calmer colours for meeting rooms) or *Party* (the original neon), in the lobby. Emoji come from one web font (Noto Color Emoji), so they look the same on Windows, Android and Linux; Apple devices use their own Apple Color Emoji (Safari can't draw the web font).

- **Space**, **→** or **Page Down** advances or skips the timer, presenter-clicker style.
- **P** holds the timer (for a longer discussion) and resumes it.
- In the lobby you can pick rounds, the number of Sprint rounds, the discussion time (*Wait for me* to advance by hand, or *0 s* to move straight on after a short cooldown for informal retros), answer and vote time limits (*No limit* by default) and the final-round prompt. You can also add **your own retro prompts**, one per line, which are used first in *The Sprint*, and paste **last retro's action items**.
- Hover over a player in the lobby to remove them. Audience members can be removed at any time.
- Click 🎛️ on a player or audience member to make them **VIP**. Their phone becomes a remote control (Start, Next, Hold), so the facilitator can step away from the laptop.

### On the phones

- Players pick their avatar and name-plate colour when joining (and can change it in the lobby).
- After each matchup, the phone shows your own result: won or lost, the votes, the points.
- Closing the tab by mistake, or a phone dropping it while the screen is off, is fine: opening the link again picks up the same player. Joining from another browser with the same name takes over that player if it's offline. *Leave the game* on the phone (lobby only) removes you, the big screen shows who left, and you can join again as someone else; `/?room=<code>&new` skips the automatic rejoin (for testing several players in one browser).

## Usage numbers

The landing page shows a quiet line of running totals: retros played, this month, average players and length, action items and how many got an owner, kudos. It comes from `/api/stats`, which summarises the server's usage file (counts only, no names or answers). Bot test games are left out. For the full breakdown, see [infra/README.md](infra/README.md#usage-numbers).

## Development

```bash
npm install
npm run dev
```

This starts the game server on `:1999` (`tsx watch server/main.ts`) and Vite on `:5173`. Vite listens on your LAN, so phones on the same Wi-Fi can join via `http://<your-ip>:5173`. The QR code points there automatically when you open the host page by IP instead of `localhost`. Saved games go to `./data/` (git-ignored).

To test without a pile of phones, fill a room with bots:

```bash
node scripts/bots.mjs ABCD 4                                  # local dev server
node scripts/bots.mjs ABCD 4 localhost:1999 1                 # plus 1 audience bot
BOT_VOTE=0 node scripts/bots.mjs ABCD 4 localhost:1999        # everyone votes left: forces RETROLASH
node scripts/bots.mjs ABCD 4 retrolash.<env>.swedencentral.azurecontainerapps.io   # deployed
```

`npm run typecheck` type-checks everything. `npm test` runs the helper self-tests and a full end-to-end bot game (`scripts/e2e.mjs`, fast timers via `TIME_SCALE`), which also runs in CI. `npm run build` builds the client to `dist/` and bundles the server to `dist-server/main.js`; `npm start` runs that build on `:1999` (or `$PORT`).

## Deploy (Azure Container Apps)

Live at **https://retrolash.flowersfx.com**. One container serves both the web app and the game server, on one URL. It scales to zero when nobody is playing, so the expected cost for a few retros a month is close to zero. See [infra/README.md](infra/README.md) for the full setup, costs and how GitHub Actions rolls out new versions.

Short version:

1. Push to `main`. GitHub Actions builds `ghcr.io/flowersfx/retrolash` and pushes it to GitHub's container registry.
2. Once: `./infra/deploy.ps1 -SubscriptionId <id>` creates the Azure resources (shows a what-if preview first).
3. Optional, once: `./infra/setup-github-oidc.ps1 -SubscriptionId <id>` lets every push to `main` roll out automatically.

## Architecture

![Retrolash on Azure](docs/architecture.svg)

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for the decisions behind it.

```
server/game.ts      Authoritative game state machine (one GameRoom per game); transport-agnostic
server/main.ts      Node runtime: static files, WebSockets (/parties/main/<room>), file-backed state
shared/types.ts     Wire protocol + settings shared by server and client
shared/prompts.ts   Prompt library (English) + packs; prompts-sv.ts is Swedish, prompts-fi.ts Finnish
shared/i18n.ts      Screen texts in English, Swedish and Finnish
src/Host.tsx        Big-screen view
src/Play.tsx        Phone controller
src/net.ts          PartySocket (reconnecting WebSocket) hook, countdown, room codes
scripts/bots.mjs    Bot players for testing
infra/              Bicep template + deploy scripts for Azure Container Apps
```

The server holds all state and sends each connection its own view. The host sees the matchup; a phone sees only its own prompts and ballots. State is saved to disk after every change (Azure Files in production), so a reload of the big screen or a phone, or a server restart, resumes where it was. Saved games are deleted after 24 hours. Phones keep their identity per browser tab, and remember the last one per room so a closed tab can rejoin as the same player.

The server runs as a single instance by design: rooms live in memory. That comfortably handles a handful of simultaneous retros.
