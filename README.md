<p align="center"><img src="docs/assets/icon-180.png" width="88" alt=""></p>
<h1 align="center">Lapsmap</h1>
<p align="center"><b>Stop at any time. Find your way back.</b><br>An ADHD-friendly Pomodoro timer for Mac that remembers where you stopped.</p>
<p align="center">English · <a href="README.tr.md">Türkçe</a></p>
<p align="center">
<img src="https://img.shields.io/badge/macOS-26%2B-14201B" alt="macOS 26 or later">
<img src="https://img.shields.io/badge/Swift-6-FF6B5B" alt="Swift 6">
<img src="https://img.shields.io/badge/third--party%20code-none-14201B" alt="No third-party code">
</p>

<img src="docs/images/app-en.webp" width="1000" alt="The Today page: the note from the last session with a Continue button, 3 of 6 pomodoros done, and today's plan. In front of it the timer from the menu bar, with 14:17 left.">

<p align="center"><a href="https://kazim-bayram.github.io/lapsmap-app/demo.html"><b>Try it in your browser</b></a> · <a href="https://kazim-bayram.github.io/lapsmap-app/">Website</a></p>

Someone knocks. You get up, come back 20 minutes later and stare at the screen: what was I about to do?

A normal timer can tell you how many minutes you worked. Lapsmap asks for the next step while you still know it, and shows it to you when you return.

## What it does

### It asks where you stopped

Two minutes before the end it asks "Where are you?" and you type one sentence. The next time you pick that work, the sentence sits above the Start button. If you wander off in the middle, the timer pauses itself after five minutes and later asks whether that time counts.

<img src="docs/images/stopped-here-en.webp" width="1000" alt="Left: 2 minutes left, wrap up. Where are you? The answer reads: First paragraph of 3.3 done. Next: add the table. Right: the start screen with the note You stopped here, 3.2 is done. Next: find the source for the 2019 chart.">

### It holds the thought that pulls you away

A bill, a birthday, something you suddenly want to look up. Press ⇧⌥Space in any app, type one line, press Enter. Your window stays where it is. When the session ends the thoughts are waiting, and each takes one click: done, add to plan, remind me, doesn't matter.

<img src="docs/images/thought-box-en.webp" width="1000" alt="Left: a one-line box with the text When is the electricity bill due? Right: the note after a session, with two thoughts and four buttons for each.">

### It shows how you work

If you say yes, it asks "Are you focused?" at random moments for two weeks, four times a day at most. You can keep the questions on after that. After about 20 answers it starts to tell you when you drift, after which minute, and what pulls you away most. Every line says how many answers it rests on. If a difference could be chance, it says there is no clear pattern.

<img src="docs/images/how-you-work-en.webp" width="1000" alt="How you work: in the afternoons you drifted more, 69% against 19% at other times. You drifted more after minute 20, 75% against 27% before it. The reason you picked most when you drifted: Phone. Each line names the number of answers.">

*All pictures show invented data.*

### Also in the app

- **Honest durations.** After five similar pieces of work it tells you how long this usually takes, next to what you usually guess.
- **Time to come back.** How long it takes until your next session, with a note and without one.
- **Small nudges.** It says when today's plan is longer than your usual day, and suggests a smaller first step for work you keep leaving early.
- **Just 5 min.** A second button for the days when starting is the hard part.
- **Plan, journal and history.** Today's list, a sentence per session, and a search over everything you did.
- **Sound.** 19 instrumental tracks made for this app, and white, pink and brown noise.
- **A game, if you want one.** Coins, an island, a cat and 20 more tracks to collect. It stays off until you turn it on.
- **Made for the keyboard and for VoiceOver.** Shortcuts for the main actions, a name on every button, light and dark, English and Turkish.

## Your data stays on your Mac

There is no account, no server, no advertising and no tracking. The app copies its database every day and keeps the last 30 copies. You can export everything as CSV or delete all of it from Settings. If you turn on Reminders, your tasks are also written to Apple's Reminders app.

## Free, and one thing to buy later

| Free | Long view, one-time payment |
|---|---|
| Timer, plan and tasks | How you worked over a whole year |
| Thought box and "You stopped here" | Day of the week, sound, sleep and session of the day |
| Music, noise and the game | A report for every month, next to the month before |
| How you work over the last four weeks | Your own experiment: a draw decides which days try the other way |
| History, statistics, backup and export | A smart reminder that checks whether it helps you |

There is no subscription. Sales haven't started, so the Long view is open to everyone for now.

## Try it

The Mac app isn't in the App Store and there is no download yet. The [demo in your browser](https://kazim-bayram.github.io/lapsmap-app/demo.html) has nearly every feature, filled with invented data. It needs no account and forgets everything when you close it. The [front page of the website](https://kazim-bayram.github.io/lapsmap-app/) has a 5-minute timer you can use for real work.

To hear about the first version, press **Watch** at the top of this page, then **Custom**, and tick **Releases**.


What changed in each version: [CHANGELOG.md](CHANGELOG.md).

## Bugs and ideas

Open an [issue](https://github.com/kazim-bayram/lapsmap-app/issues/new/choose), in English or Turkish. For a bug, use Settings > About > Copy support info: it holds versions and switches, never your tasks, notes or thoughts.

## Licence

All rights reserved. The source code isn't public. The website's typeface, Bricolage Grotesque, has its [own open licence](docs/assets/bricolage-OFL.txt).
