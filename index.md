# Project 09 — Pomodoro Timer

**Difficulty:** med · **Category:** Tool · **Core demo:** ~20 min

## What you're building

A focus timer that counts down 25 minutes of work followed by a 5-minute break, with start/pause/reset controls and an alert when time's up. It's cool because it's a genuinely useful tool you'll actually use for your own homework.

## The 20-minute core (MVP)

- A big countdown display showing minutes:seconds, starting at 25:00
- Start, Pause, and Reset buttons
- Countdown ticks down once per second while running
- When it hits 0:00, automatically switches to a 5-minute break countdown (and back again), alerting the user on each switch

## How it works (concept — no code)

- **Track time as state, not just display text** → you need a variable representing "seconds remaining" that your code updates, with the display simply reflecting that variable. Research: storing time in seconds as a number, converting seconds into a "MM:SS" formatted string.
- **Tick the countdown every second** → something needs to decrease the remaining time and update the screen once per second while the timer is running. Research: `setInterval`, and critically, `clearInterval` to stop it (this is the #1 source of Pomodoro bugs — timers stacking up if you don't clear the old one before starting a new one).
- **Start / Pause / Reset as state transitions** → each button changes whether the interval is running and/or resets the remaining time; you need a flag or check for "is it currently running." Research: boolean state variables, conditionally starting/clearing an interval based on button clicks.
- **Switch between work and break sessions** → when the countdown reaches zero, check which mode you're in and switch to the other, resetting the time accordingly. Research: conditionals, simple state machines (a variable like `mode` set to `"work"` or `"break"`).
- **Alert the user when a session ends** → the browser can show a real OS-level notification even if the tab isn't focused, or you can play a short sound. Research: the `Notification` API (`Notification.requestPermission()`, `new Notification(...)`) — optional but recommended — and/or the `<audio>` element with `.play()` for a beep sound.
- **Accurate time math (stretch, not required for the 20-min MVP)** → a simple per-second decrement via `setInterval` is enough for the core build; `setInterval` timers can drift slightly over long periods, and a more robust refinement compares actual elapsed time using `Date.now()` rather than just trusting the interval count. Research: `Date.now()`, calculating elapsed milliseconds.

## What you'll use

- HTML/CSS: circular timer ring (can be CSS-only or SVG), large digital time display, buttons
- JavaScript: functions, conditionals, state variables, timers (new)
- Browser APIs: `setInterval`/`clearInterval`, `Date`, `Notification` API (optional), `<audio>` element
- Public API: none

## Design prompt (paste it → get a visual spec sheet → build from it)

Paste the prompt below into an AI/design tool that can output HTML (Claude, ChatGPT, v0, etc.). It returns a **single annotated design-spec sheet** — a picture of the screen with the exact pixel spacing, colors, and font sizes labeled on it, plus a per-component breakdown — so you can read every number and rebuild it yourself in plain HTML/CSS/JS. It's a spec to copy, **not** the finished app.

> Create a single self-contained HTML file that is an **annotated design-spec sheet** (like a Figma redline) for a Pomodoro focus timer with a circular countdown ring and start/pause/reset controls — NOT a working app. Include: (1) a clean static mockup of the main screen with realistic placeholder content (a circular progress ring, a large countdown time display, a mode label (Work/Break), and a start/pause/reset button row); (2) small labeled chips placed on the mockup marking the key spacing and sizes in pixels — padding, gaps, border-radius, main element sizes, and the biggest font size; (3) a **Colors** panel — each color as a swatch + hex code + what it is used for, and make sure body text stays at least 4.5:1 contrast against its background; (4) a **Typography** panel — each text element with its pixel font-size and weight; (5) a **Spacing & sizes** panel — max width, paddings, gaps, corner radii in px, plus one note on how the layout reflows on a narrow phone screen (a single breakpoint); (6) a **States** strip — small mini-mockups of the empty/first-load, loading, and error (or permission-denied) states, since the working app needs them; (7) a **Component-by-component breakdown** where each component shown in the mockup above gets its own small card listing all of its specs: width/height, padding, background hex, border and border-radius, and text color + font size + weight — so I can build one component at a time just by reading its card. Use the Manrope font for the mockup so it matches the style below, and keep the spec panels themselves in a clean readable sans-serif. Make it clean and beginner-friendly so someone who has coded for one month can read the numbers and implement it by looking. Style direction: warm minimal workspace feel, off-white background, terracotta/sage accent depending on mode. Do NOT include any interactivity, JavaScript, or real data — it is a static spec sheet I will read and rebuild by hand.

## Resources

- https://developer.mozilla.org/en-US/docs/Web/API/setInterval
- https://developer.mozilla.org/en-US/docs/Web/API/Window/clearInterval
- https://developer.mozilla.org/en-US/docs/Web/API/Notification
- https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/now

## Stretch goals

- Use `Date.now()`-based elapsed-time comparison to correct for `setInterval` drift over long sessions
- Add a session counter ("Pomodoro 3 of 4") with a longer break every 4th cycle
- Let users customize work/break durations
- Animate the circular ring to visually deplete as time passes
- Track total focused minutes for the day in `localStorage`

## Skills it drills

- Functions, conditionals, state variables (existing)
- Timers, Date/time math, browser notifications, audio playback (new — the challenge)
