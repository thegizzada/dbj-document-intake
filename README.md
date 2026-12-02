# Document Intake

Phone photos and PDFs of a small business's papers go in. A clean, structured loan application comes out, with anything missing flagged.

Built in one day at Tech Beach Retreat 2026 for the Claude Community Caribbean × Development Bank of Jamaica build challenge.

## The problem it solves

Picture a baker in St. Elizabeth. Hurricane Melissa took her roof and her biggest oven. A recovery programme exists for exactly her, through her own bank, but applying means telling her story on paper again and again: an ID here, a TRN there, a registration certificate, a bank statement, a quote for the repairs. Then the bank officer types it all in by hand and checks it against the programme's list.

Document Intake opens that one door all the way for the person at the desk: **the DBJ analyst or partner-bank officer who receives the papers.**

## What it does

1. **Choose the programme.** Each programme's checklist is a setting, not code.
2. **Add the papers.** Take a photo of each page, or add photos and PDFs. Every paper is read for you: what kind of document it is, and the names, numbers, dates and amounts on it.
3. **Check the application.** The form fills itself in. Every box shows which paper it came from, and the app flags any place where two papers disagree (a name spelled differently on the ID and the registration, for example). Tap any box to correct it.
4. **See what is still needed.** A live checklist against the chosen programme. It also catches an expired ID or tax compliance certificate, a bank statement older than the programme allows, and photos that need retaking.
5. **Send it on.** Download or copy the application as JSON in the open `dbj-intake/v1` format, or print a one-page summary.

## The design rules it follows

| Rule | How |
|---|---|
| Rules as settings, not code | Programmes and their checklists live in `programmes.json` (or in the hosting platform's settings records). Each institution sets its own. |
| Many languages from day one | English, French, Kreyòl and Spanish, switched from the header. Summaries come back in the chosen language. |
| Phone-first, weak signal | Photos are shrunk on the phone before upload. Papers wait in a queue while there is no signal and are read when it returns. |
| Open data formats | Every application exports as `dbj-intake/v1` JSON, documented in [`docs/dbj-intake-v1.md`](docs/dbj-intake-v1.md). |
| Open source | MIT licensed. Free for every institution in the region. |

The three programme checklists shipped here are illustrative examples for the demo. Replace them with each programme's published requirements.

## The analyst's review queue

The main menu in the header switches between preparing an application and the DBJ analyst's review queue. The queue lists each application with its readiness, what is still needed and where its papers differ. Opening one shows each value beside the paper it came from, and the analyst records a decision (ready for credit review, returned for papers, or in review) with a note for the institution. The repository ships eight sample applications from fictional businesses in `data/applications.json`, and decisions are saved back to that file.

## Run it yourself

Each paper is read by Claude through the Anthropic API. You need Node.js 18 or newer and an Anthropic API key. There are no other dependencies and no build step.

```bash
ANTHROPIC_API_KEY=your-key node server/server.js
```

Then open http://localhost:8080.

| Variable | Default | Purpose |
|---|---|---|
| `ANTHROPIC_API_KEY` | none | Your Anthropic API key. Without it the app runs, and the papers are not read. |
| `CLAUDE_MODEL` | `claude-sonnet-5-5` | The Claude model that reads each photo or PDF. |
| `PORT` | `8080` | Port to listen on. |

## Run it under another host

The page reads documents through one hook. When the hosting page defines `window.DBJIntakeHost.call(payload)`, the app hands each request to it; otherwise it posts to `/api/intake` on its own server. Any host that answers the same actions (`programmes` and `read` for the intake, `applications` and `review` for the queue) can run the page unchanged, and `server/extraction.js` holds the reading prompt and the checks on what comes back for whichever host you write.

## How it is put together

```text
web/
  app.html      the intake screens and the header menu (plain HTML)
  app.css       the styles
  app.js        everything on the intake: languages, photo shrinking, the reading queue,
                merging fields across papers, the programme checklist, export
  review.html   the analyst's review queue
  review.css    its styles
  review.js     listing and filtering applications, and recording decisions
server/
  server.js     a zero-dependency Node server: serves the page, reads documents and
                keeps the review queue
  extraction.js the reading prompt and the normaliser any host can share
data/applications.json   the sample applications in the review queue
programmes.json          the programme settings
docs/dbj-intake-v1.md    the export format
```

## Privacy

- Only the last four digits of a bank account are ever extracted.
- The page keeps the application in session storage, which is cleared when the tab closes. Nothing is kept on a shared device afterwards.
- The intake stores nothing on the server. It passes each paper to Claude and returns the fields.
- The review queue keeps its applications and the analyst's decisions in `data/applications.json`.

## Not built yet

- Sending a finished application from the intake straight into the review queue. Today the queue reads its applications from `data/applications.json`.
- Splitting long PDFs page by page for models without file input.
- Automatic sync between a hosted copy of the app and this repository.

## License

MIT. See [LICENSE](LICENSE).
