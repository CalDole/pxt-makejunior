# MakeJunior

Picture blocks for young children (about 5–8) on the BBC micro:bit, in the
spirit of ScratchJr. This is an extension that works with the Microsoft MakeCode
micro:bit editor. It is an early prototype.

MakeJunior is an independent open-source project. It is not affiliated with or
endorsed by Microsoft, the Micro:bit Educational Foundation or the makers of
ScratchJr.

## Use it in MakeCode

1. Open https://makecode.microbit.org/ and start a new project.
2. Click **Extensions** in the toolbox.
3. Paste the URL of this GitHub repository and import it.

A dark blue-green **JR** category appears.

## Blocks (Level 1)

| Block | Shape | What it does |
|---|---|---|
| 🏁 | Start cap | Runs the script when the micro:bit is switched on |
| 👆 A / B / (••) | Start cap | Runs the script when button A, button B or the gold touch logo is pressed |
| 🖼️ picture | Command | Shows a picture (heart, happy, sad, star) |
| 🔊 sound | Command | Plays a sound (bell, party, jump, sad) and waits until it is over |
| 🧽 | Command | Clears the screen |
| ⏱️ n | Command | Waits n tenths of a second (10 = 1 second) |
| 🔁 n | Repeat wrapper | Runs the blocks inside n times |
| ♾️ | Repeat wrapper | Runs the blocks inside again and again |

## Blocks (Level 2: sensors)

| Block | Shape | What it does |
|---|---|---|
| ✊ A / B / (••) | Hold trigger | Repeats the script while button A, button B or the touch logo is held down |
| 📳 | Start cap | Runs the script when the micro:bit is shaken |
| ⚖️ ⬅️ / ➡️ | Start cap | Runs the script when the micro:bit is tilted left or right |
| 🌙 ☀️ 📳 ✊ A ✊ B ✊ (••) | Sensor tile | Dark, bright, shaken, button A, button B or the touch logo held. Fits only into a sensor socket |
| ⏳ sensor | Command | Waits until the sensor sees it |
| 🔁 sensor | Repeat-until wrapper | Repeats the blocks inside until the sensor sees it, then finishes the round |

## Blocks (Level 3: decisions)

| Block | Shape | What it does |
|---|---|---|
| 🔀 sensor | Fork, first path | Runs the blocks inside if the sensor sees it |
| ↪️ | Fork, other path | Goes right below 🔀. Runs the blocks inside if the sensor did not see it |

The touch logo (••) only works on a micro:bit V2. A V1 has no touch logo.

The emoji are placeholders until real icons are designed.

## Build locally

```bash
npm install -g makecode
mkc build
mkc serve   # simulator at http://127.0.0.1:7001
```

## License

MIT, see `LICENSE`.
