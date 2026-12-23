# Explain Shortlist in an interview

## Start with one action

Open a card and change Applied to Interview. The editor reads the named inputs with FormData. The parent sends a PATCH request containing the edited values. Express looks up the ID and checks allowed fields. Mongoose checks the stage against the same options React uses. The server saves the document and returns JSON. React replaces the old card with the returned document. The board and totals both use this array, so they update together.

A failed request leaves the existing card in place. The dialog shows an error. Use the browser Network panel to check the request body and response, then reload to prove the data was saved.

## Five questions to practise

- **Why PATCH?** A drag changes only the stage. PATCH lets the server keep all other fields.
- **Why validate twice?** The browser gives immediate feedback. A caller can send requests directly to the API, so the server checks every write.
- **Why use an ID?** A company can have several openings. MongoDB gives each document a unique identifier.
- **Why separate app.js and index.js?** Tests import the routes without opening the normal port or connecting to the regular database.
- **Why no Redux?** One parent owns the job array. The card and editor only need the selected job and callback functions.

## Three Code0 exercises

Open the project folder in VS Code. Verify the extension publisher and permissions before installing. Keep .env and credentials out of prompts. Use these requests individually and review every suggested change.

1. “Follow the stage change from client/main.jsx through server/app.js and server/db.js. Why does dragging preserve the notes?” Compare its explanation with a PATCH in the Network panel. Refresh and check the notes.
2. “Review the whitespace checks in Editor.jsx and db.js. Which validation happens if I send JSON directly?” Try spaces in the form. Send an invalid stage using an API client and inspect the response.
3. “Help me add one test in server/app.test.js that sends an invalid PATCH and checks the original record is unchanged.” Review the assertion, run npm test and update the README test count.

Record the actual suggestion, your check and the observed outcome in the README. Include any suggestions you rejected and why.

## Publish after review

Check that .env and node_modules are ignored. Run npm test and npm run build. With Git and the GitHub CLI installed, run the following from the extracted folder if it is not already a repository.

```sh
git init -b main
git add .
git status
git commit -m "Build Shortlist MERN application tracker"
gh auth login
gh repo create shortlist-mern --public --source=. --remote=origin --push
gh repo view --web
```

Confirm the screenshots load and the repository opens while signed out. Share the public repository URL. A private preview link is only for your own review.
