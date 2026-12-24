# BRAIN TRAUMA

**Train your mind. Beat your limits.**

BRAIN TRAUMA is a browser-based training game with short challenges for
concentration, memory, logic, and reaction speed. It uses plain HTML, CSS,
and JavaScript, so there is no build step or dependency installation.

## Run locally

The application files are in [`Brain-trauma/`](Brain-trauma/).

From the repository root, start a local web server:

```bash
cd Brain-trauma
python3 -m http.server 8000
```

Then visit <http://localhost:8000> in a modern browser. You can also open
`Brain-trauma/index.html` directly, although a local server is recommended.

## Training modes

| Mode | Challenge |
| --- | --- |
| Focus Lab | Find the symbol that differs from the others |
| Memory Vault | Review a number sequence and choose the requested number |
| Logic Arena | Complete a number sequence |
| Speed Circuit | Decide whether two numbers are the same or different |

Choose Easy, Medium, or Hard before starting a mode. Each session has five
rounds and a timer. Correct answers earn points based on difficulty and the
time remaining.

## Features

- Three difficulty levels
- Five-round sessions
- A timer for every round
- Session scoring with XP displayed after the fifth round
- Light and dark themes; the selected theme is saved in `localStorage`
- Responsive layout for desktop and mobile

## Controls

- Choose a mode and difficulty from the home screen.
- Select an answer with a click or tap.
- Use the sun/moon button in the header to switch themes.
- Use **Modes** during a game to return to the home screen.

## Project structure

```text
Brain-trauma/
  index.html  Page structure and navigation
  style.css   Visual design, responsive layout, and themes
  script.js   Challenge generation, scoring, timers, and theme preference
```

## GitHub Pages

The app is stored in `Brain-trauma/` rather than at the repository root. With
the repository root as the Pages source, GitHub Pages can serve the app at
`/<repository>/Brain-trauma/`. If Pages should serve the app at the repository's
root URL,
move or copy `index.html`, `style.css`, and `script.js` into the published
directory (or configure Pages to publish an equivalent directory).

## Note

This game is for practice and entertainment. It is not a medical or
psychological tool and makes no claim to improve intelligence.
