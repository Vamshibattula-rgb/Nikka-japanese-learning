# 日課 Nikka — JLPT N5 daily practice

A fast, Duolingo-style study app for the JLPT, built for people who need to move quickly.
Runs as an installable web app and as an Android APK. No accounts, no tracking: progress is stored on the device.

## What's inside

- N5 → N1 journey map; tap N5 to open the lesson path
- 23 N5 lessons, each a winding path of **11+ parts** (vocab, grammar, reading, listening, kanji) ending in a **boss level** (pass 70% to unlock the next lesson)
- Questions: multiple choice, type-in, sentence arranging, matching, kanji tracing, listening (device text-to-speech)
- Tap-to-parse reading passages, spaced-repetition review, timed mock test, daily challenge, textbook reader
- Streak, 5-week calendar, accuracy overall and per lesson, weak-point tracking, cram mode within 14 days of your exam date
- Reminders at two times a day (Android app), skipped automatically once you've studied

**Content status:** Lesson 1 (greetings & self-introduction) and Lesson 2 (katakana) are complete. Lessons 3–23 are outlined and need their content written. See [docs/AUTHORING.md](docs/AUTHORING.md).

## Try it locally

```bash
npx http-server web -p 8080 -c-1
# open http://localhost:8080
```

(Any static file server works. `web/` is the whole app.)

## Publish the web app (free) with GitHub Pages

1. Create a new GitHub repository and upload everything in this folder (keep the `.github` folder).
2. In the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Push to `main`. The *Deploy web app to GitHub Pages* workflow publishes it at `https://<your-username>.github.io/<repo-name>/`.
4. On Android Chrome, open the link and tap **⋮ → Install app / Add to Home screen**.

## Build the Android APK (no Android Studio needed)

1. In your repo go to **Actions → Build Android APK → Run workflow**.
2. When it finishes, download **nikka-debug-apk** from the run's artifacts, unzip it, and install `app-debug.apk` on your phone (allow "install unknown apps").
3. To attach the APK to a Release, push a tag: `git tag v1.0.0 && git push --tags`.

Before shipping widely, change `appId` in `capacitor.config.json` to your own reverse-domain id (for example `io.github.yourname.nikka`). A debug APK is fine for personal use and sharing. The Play Store needs a signed release build.

To build locally instead: install Node 20, JDK 17 and Android Studio, then `npm install && npx cap add android && npx cap sync android && npx cap open android`.

## Notes and limits

- **Audio** uses the phone's text-to-speech. If you hear nothing, install a Japanese voice in Android Settings → Text-to-speech.
- **Kanji writing** is free-hand tracing with a guide; it does not check stroke order.
- **Progress** lives in the device's local storage. There is no cross-device sync yet.
- **Notifications** are scheduled by the Android app. In a browser you get an in-app banner instead.
- The APK workflow was written without being run; if a step fails, the Actions log will say which, and it is usually a version bump.

## License

MIT. Lesson text in this repo is original.
