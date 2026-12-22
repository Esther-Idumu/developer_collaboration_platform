# Working on DevLink

DevLink connects developers with project owners. A user can own one project and contribute to another. Follow the relevant flow from the React route to the API and database before changing behavior.

## Start here

- Read the user's latest instructions and any applicable AGENTS.md. Run `git status --short` and inspect the relevant diff. Preserve work already in progress, including untracked files.
- **Whenever you make a change, explain what you did, which files you changed and why it was necessary.** Report what you tested and any limitations.
- Use the root README.md for product context and frontend/README.md for client notes. Check current imports, routes, models and tests when a description differs from the implementation.
- Keep credentials, tokens, private account data and local environment values out of code, screenshots, logs and replies. Use sample records for demonstrations.

## Repository map

The repository root is `developer_collaboration_platform/`. All paths and commands in this guide start there unless otherwise specified.

```text
developer_collaboration_platform/
├── manage.py                 Django command entry point
├── requirements.txt          Python dependencies
├── config/
│   ├── settings.py           Environment, database, auth, CORS, storage and mail
│   ├── urls.py               API prefixes, admin and development media
│   └── asgi.py, wsgi.py      Server entry points
├── accounts/                 Custom user, profiles, verification and developer discovery
│   ├── services/email_verification.py
│   ├── management/commands/send_test_email.py
│   └── utils.py              Display names and avatar URLs
├── projects/                 Projects, roles, skills, applications, members and chat
├── frontend/
│   ├── package.json, package-lock.json
│   ├── index.html, vite.config.js, eslint.config.js
│   ├── public/               Static assets
│   ├── src/
│   │   ├── main.jsx          React root, BrowserRouter and AuthProvider
│   │   ├── App.jsx           Public and protected route definitions
│   │   ├── index.css         Design tokens, base styles and shared public visuals
│   │   ├── pages/jsx/        Page components
│   │   ├── pages/css/        Matching page stylesheets
│   │   ├── components/       Shared layouts, cards, forms, modals and navigation
│   │   │   ├── ui/           Buttons, avatars, tags, badges and status pills
│   │   │   ├── chat/         Conversations, messages and member panels
│   │   │   └── profile/      Profile cards and editing
│   │   ├── api/              HTTP client and endpoint functions
│   │   ├── context/          AuthContext.jsx
│   │   ├── hooks/            Fetching, polling and unread messages
│   │   └── utils/            Formatting, user data, links, time and application labels
│   └── vercel.json           Frontend route fallback
└── vercel.json               Routes /api/ and /admin/ to Django, other paths to Vite
```

Both Django apps contain `models.py`, `serializers.py`, `views.py`, `urls.py`, `tests.py` and `migrations/`. Profiles live in accounts. Applications and messages live in projects. Run npm in **frontend/** even if a package-lock.json exists at the repository root.

## Find the right page

| Browser route | Page in frontend/src/pages/jsx/ |
| --- | --- |
| `/` | Landing.jsx |
| `/login`, `/signup` | Login.jsx, Signup.jsx |
| `/check-email`, `/verify-email/:uid/:token` | CheckEmail.jsx, VerifyEmail.jsx |
| `/home`, `/my-projects` | Home.jsx, MyProjects.jsx |
| `/projects/new`, `/projects/:id` | CreateProject.jsx, ProjectDetail.jsx |
| `/applications` | Applications.jsx |
| `/messages/:projectId?` | Messages.jsx |
| `/profile/:id` | Profile.jsx |

The first three rows are public. Other pages use `components/ProtectedRoute.jsx` and `components/AppLayout/AppLayout.jsx`. Unknown routes redirect to /home, which sends signed-out users to /login. The login page still links to /forgot-password. The recovery implementation was intentionally reverted. Leave it out unless requested.

### Adding or changing a page

1. Pair `pages/jsx/Example.jsx` with `pages/css/Example.css`. Import the stylesheet with `import "../css/Example.css";`. Reach shared code through `../../components/`, `../../api/` and `../../hooks/`.
2. Import the page from `./pages/jsx/Example` in App.jsx and place its route in the appropriate access group. Check navigation links and direct URL loads.
3. Keep component-specific CSS beside its component. Reuse index.css for shared styles and variables. CSS is global, so scope page selectors to avoid collisions.
4. Preserve the existing design unless asked to change it. Landing, login and signup use muted indigo, lighter hover colors and the shared bracket D wordmark in `components/Brand/Brand.jsx`. The project and chat examples in `components/PublicPreview.jsx` are illustrative. Keep the D aligned with the text baseline and respect reduced motion.
5. Check narrow and short screens, keyboard focus, loading, empty, error and success states. Keep forms visible at typical viewport heights and allow scrolling when validation or the keyboard needs more room.

## Follow the data

- Trace authenticated calls through `frontend/src/api/endpoints.js` and `client.js`. The client handles bearer tokens, refresh, errors and session expiry. Check page-level fetch calls for public auth flows. Preserve FormData handling for uploads.
- Match the exact URL in `config/urls.py` and the app's urls.py. For example, home loads `/api/projects/mine` and `/api/projects/`. Preserve trailing slashes and inspect response mappings such as `new_applications` to `newApplications`.
- Authentication uses accounts.User, email login and SimpleJWT. Registration creates a Profile. Login requires verified email. Reuse the existing verification service. Check AuthContext and ProtectedRoute when changing session behavior.
- Enforce permissions on the server. Check ownership and membership for the specific project. Preserve checks for capacity, duplicate applications and concurrent decisions. An application is unique per user and project role. A membership is unique per user and project and may have multiple roles.
- Keep stored project states `open`, `in_progress`, `complete` separate from the archive flag. Application states are `pending`, `accepted`, `rejected`, `withdrawn`. The UI labels rejected applications “Declined”. Check `utils/applications.js` before changing labels.
- For chat, inspect `usePolling.js`, `useUnreadMessages.js`, Message and ChatReadState. Test access, read markers and unread counts when switching projects.
- For schema changes, generate and inspect migrations for the affected apps. Keep existing migration history. Check the target database before applying changes.

## Local development

Use separate terminals. The examples below use PowerShell from the repository root. Reuse the existing virtual environment and dependencies when available.

- Backend dependencies are pinned in requirements.txt. For a fresh checkout, create the environment with `python -m venv venv`, then run `.\venv\Scripts\python.exe -m pip install -r requirements.txt`.
- Django reads `SECRET_KEY` and `DATABASE_URL` from the environment or root .env. PostgreSQL is the intended database. Check the configured target even if db.sqlite3 exists. Use a local development database for local migrations.
- For separate local servers, set `VITE_API_URL=http://localhost:8000/api` in frontend/.env.local. Restart Vite after changing it. The client defaults to /api and vite.config.js has no local API proxy. Keep the frontend origin aligned with `FRONTEND_URL` and `CORS_ALLOWED_ORIGINS`.
- With DEBUG enabled and EMAIL_HOST unset, Django prints verification emails to the backend console. Use a test mailbox for automated tests. The send_test_email command can send real mail.

```powershell
# Backend terminal, after configuring a local database
.\venv\Scripts\python.exe manage.py migrate
.\venv\Scripts\python.exe manage.py runserver

# Frontend terminal
Set-Location frontend
npm.cmd ci
npm.cmd run dev
```

## Verify the change

Choose checks that cover the affected code. Run these from the repository root with a test-safe database configuration.

```powershell
.\venv\Scripts\python.exe manage.py check
.\venv\Scripts\python.exe manage.py makemigrations --check --dry-run
.\venv\Scripts\python.exe manage.py test accounts projects
npm.cmd --prefix frontend run lint
npm.cmd --prefix frontend run build
git diff --check
git status --short
```

For UI work, exercise the affected routes in a browser. The frontend has no test script in package.json. A production build checks imports and bundling. Verify interactions and API behavior separately. Report any skipped checks and distinguish existing failures from new ones.
