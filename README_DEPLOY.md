# Deployment Instructions

Since I cannot log in to your Google account directly (security restriction), I have prepared everything for you. You just need to run 3 commands.

## Prerequisites
Ensure you have the Firebase CLI installed:
`npm install -g firebase-tools`

## Step 1: Login
Run this command in your terminal. It will open a browser for you to log in to `gsmith0572@gmail.com`.
```bash
firebase login
```

## Step 2: Initialize/Link Project
Link this folder to your Firebase project.
```bash
firebase use --add
```
(Select your existing project or create a new one from the list).

## Step 3: Deploy
Push the `dist` folder to the live web.
```bash
firebase deploy
```

YOUR SITE IS READY!
The files in `dist/` are pure HTML/CSS/JS as requested.
