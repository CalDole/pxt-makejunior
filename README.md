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
| 👆 A / B | Start cap | Runs the script when button A or B is pressed |
| ✊ A / B | Hold trigger | Repeats the script while button A or B is held down |
| 📳 | Start cap | Runs the script when the micro:bit is shaken |
| ⚖️ ⬅️ / ➡️ | Start cap | Runs the script when the micro:bit is tilted left or right |
| 🖼️ picture | Command | Shows a picture (heart, happy, sad, star) |
| 🔊 sound | Command | Plays a sound (bell, party, jump, sad) and waits until it is over |
| 🧽 | Command | Clears the screen |
| ⏱️ n | Command | Waits n tenths of a second (10 = 1 second) |
| 🔁 n | Repeat wrapper | Runs the blocks inside n times |
| ♾️ | Repeat wrapper | Runs the blocks inside again and again |

The emoji are placeholders until real icons are designed.

## Build locally

```bash
npm install -g makecode
mkc build
mkc serve   # simulator at http://127.0.0.1:7001
```

## License

MIT, see `LICENSE`.
