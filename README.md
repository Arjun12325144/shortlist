# Shortlist

A personal job application tracker for students juggling placements. Keep the role, work arrangement, stage and next steps together so you can see which companies need attention.

![Shortlist board with twelve sample applications](docs/board.jpg)

[View the phone layout](docs/mobile.jpg)

## Run locally

Use Node.js 22 or 24 with npm and a running MongoDB instance. For a local installation, start the MongoDB Community service. The default connection is mongodb://127.0.0.1:27017/shortlist. For Atlas, copy .env.example to .env, set MONGO_URI to a connection string that includes a database name and allow your IP in Atlas. Keep credentials out of Git.

From the folder containing package.json, run these commands.

```sh
npm ci
npm run seed
npm run dev
```

The optional seed command adds 12 fictional examples only when the jobs collection is empty. Skip it to start with a blank board. Open [the Vite app](http://localhost:5173) or the local address Vite prints. Vite forwards API requests to Express on port 3000.

For a production-style local run, stop the development servers, run `npm run build`, then `npm start`. Open [Shortlist](http://127.0.0.1:3000). Express serves the compiled React app and API together.

## One-minute demo

1. Click **Add application**. Enter Example Labs, Software Intern and Pune. Choose Internship and Applied, then save.
2. Search for Example Labs in **List**. Open the result, select Interview, enter a preparation note and save. Desktop users can also drag a card between columns.
3. Refresh and reopen the card. MongoDB keeps the new stage and note. **Insights** shows the updated stage totals.
4. Try the Remote filter. Open the example and choose Delete. Cancel to keep it or confirm to remove it permanently.

Card dates show the last update. Search matches company, role and city. The board displays filtered counts while the banner and Insights always summarize the full collection.

## How it works

The React client uses local state and fetch. Express runs on Node.js. Mongoose validates each job before writing it to MongoDB. There is one collection because a job and its notes are always read together.

| File | Responsibility |
| --- | --- |
| client/main.jsx | Loads jobs, filters them and renders the board, list and totals |
| client/Card.jsx | Displays one application and supplies its ID for dragging |
| client/Editor.jsx | Uses a single form for adding, editing and confirming deletion |
| client/api.js | Sends JSON requests and handles failed responses |
| options.js | Shares stage, work mode and job type choices between client and server |
| server/index.js | Connects to MongoDB before listening for requests |
| server/app.js | Defines routes and handles validation and errors |
| server/db.js | Defines the Mongoose schema and connection |
| server/app.test.js | Exercises the HTTP routes against a separate MongoDB database |

### API

| Method | Route | Successful response |
| --- | --- | --- |
| GET | /api/jobs | 200 with all jobs, newest update first |
| POST | /api/jobs | 201 with the created job |
| PATCH | /api/jobs/:id | 200 with the updated job |
| DELETE | /api/jobs/:id | 204 with an empty body |

Example POST body

```json
{
  "company": "Example Labs",
  "role": "Software Intern",
  "location": "Pune",
  "mode": "Remote",
  "type": "Internship",
  "stage": "Applied",
  "notes": "Review React hooks"
}
```

PATCH accepts a subset of the same fields. Notes are optional and limited to 1,500 characters. Company, role and location must contain text and have a maximum of 80 characters. Invalid input returns 400, a missing record returns 404, oversized JSON returns 413 and unexpected server errors return 500.

## Tests and tradeoffs

Run `npm test` with local MongoDB running. The seven Node tests use a temporary database name and a random HTTP port. To test on a separate MongoDB server, set TEST_MONGO_URI with permission to create a test database. Tests do not use MONGO_URI. They cover the full record lifecycle, invalid IDs, missing records, blank roles, unknown stages, wrong data types, oversized notes and unexpected fields.

This is a single-user local app. It has no login or access controls. Keep it on localhost. Filtering in memory is simple for a personal collection. A larger shared service would need authentication, per-user queries and pagination. Deleting a job removes its history. Stage totals are a snapshot of the current board.

The screenshots use the sample data in a separate browser-storage preview. The project in this repository uses MongoDB. Icons come from Lucide and Simple Icons. Company marks belong to their owners. Sample roles are fictional.

## AI development experience

OpenAI Codex assisted with the implementation, tests and documentation. Code0 activities are pending. The table below is a plan for hands-on review with the [Code0 extension](https://marketplace.visualstudio.com/items?itemName=frigga.code0). Replace each pending entry with what you actually did and observed before submission.

| Activity | Code0 suggestion | Independent verification | Outcome |
| --- | --- | --- | --- |
| Trace the stage update from React to MongoDB | Pending | Move a card, inspect PATCH and reload | Pending |
| Review input validation | Pending | Try a whitespace-only company and an invalid stage | Pending |
| Extend API tests for an invalid update | Pending | Check for 400 and confirm the previous stage remains in MongoDB | Pending |
