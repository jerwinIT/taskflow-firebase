# TaskFlow

A small, private task manager. Built with Next.js (App Router), TypeScript,
Tailwind CSS, and Firebase (Authentication, Firestore, Hosting, and an
optional Cloud Function).

## Features

- Email/password registration and login (Firebase Authentication)
- Create, edit, complete, and delete tasks (Firestore CRUD)
- Tasks are private — Firestore security rules restrict every read and
  write to the task's owner
- Responsive layout, from phone to desktop
- Optional Cloud Function that logs an activity entry when a task is
  created or completed

## Project structure

```
src/
  app/
    page.tsx               landing page
    login/page.tsx
    register/page.tsx
    dashboard/page.tsx     protected task list
    layout.tsx
    globals.css
  components/
    AuthForm.tsx
    ProtectedRoute.tsx
    TaskForm.tsx
    TaskItem.tsx
  context/
    AuthContext.tsx         auth state + login/register/logout
  lib/
    firebase.ts              Firebase client init
    useTasks.ts               Firestore CRUD hook
  types/
    task.ts                  shared Task/Priority/Filter types
functions/
  index.js                  optional Cloud Functions (plain JS, deploys separately)
firestore.rules
firestore.indexes.json
firebase.json
tsconfig.json
```

## 1. Create a Firebase project

1. Go to the [Firebase console](https://console.firebase.google.com) and
   create a project.
2. Under **Build > Authentication > Sign-in method**, enable
   **Email/Password**.
3. Under **Build > Firestore Database**, create a database (start in
   production mode — the rules in `firestore.rules` handle access control).
4. Under **Project settings > General**, add a Web app and copy the config
   values.

## 2. Configure the app

```bash
npm install
cp .env.local.example .env.local
```

Fill in `.env.local` with the values from step 1.

## 3. Run locally

```bash
npm run dev
```

Visit http://localhost:3000, register an account, and start adding tasks.

## 4. Deploy

```bash
npm install -g firebase-tools   # if you don't have it
firebase login
firebase use --add               # pick your project, alias it "default"

npm run build                    # static export -> ./out
firebase deploy --only hosting,firestore:rules,firestore:indexes
```

To deploy the optional Cloud Function too:

```bash
cd functions && npm install && cd ..
firebase deploy --only functions
```

## Security model

Every task document is stamped with `ownerId` on creation. Reads, updates,
and deletes are only permitted by `firestore.rules` when
`resource.data.ownerId == request.auth.uid`, and a task's `ownerId` can
never be changed after creation. Firestore rules — not client-side
filtering — are what actually keep tasks private.

## Design notes

The visual language: a warm, cool-toned paper background, a deep-teal
"flow" accent, and a display serif (Fraunces) paired with Inter for UI
text. The signature element is the **current** — the thin vertical line
beside the task list that fills in teal as you complete tasks, standing in
for the app's namesake "flow."
