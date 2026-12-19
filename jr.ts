/**
 * MakeJunior - Level 1 blocks.
 *
 * Design rules:
 * one icon per block, at most one parameter, child-friendly units,
 * a default that does something visible right away.
 *
 * Emoji in block text are PLACEHOLDERS until the real icons are designed.
 */

enum JrButton {
    //% block="A"
    A,
    //% block="B"
    B
}

enum JrPicture {
    //% block="❤️"
    Heart,
    //% block="🙂"
    Happy,
    //% block="🙁"
    Sad,
    //% block="⭐"
    Star
}

enum JrSound {
    //% block="🔔"
    Bell,
    //% block="🎉"
    Party,
    //% block="🐸"
    Jump,
    //% block="😢"
    Sad
}

enum JrTilt {
    //% block="⬅️"
    Left,
    //% block="➡️"
    Right
}

//% color="#00796B" weight=100 icon="\uf1b0" block="JR"
namespace jr {

    // ---------- Start caps (events) ----------

    /**
     * Start cap: runs the script when the micro:bit is switched on.
     */
    //% blockId=jr_on_start block="🏁"
    //% weight=110
    export function onStart(handler: () => void): void {
        control.inBackground(handler)
    }

    /**
     * Start cap: runs the script when button A or B is pressed.
     */
    //% blockId=jr_on_button block="👆 $button"
    //% button.defl=JrButton.A
    //% weight=100
    export function onButton(button: JrButton, handler: () => void): void {
        input.onButtonPressed(button == JrButton.A ? Button.A : Button.B, handler)
    }

    /**
     * Hold trigger: repeats the script while button A or B is held down.
     * When the button is let go, the script finishes its current round and stops.
     */
    //% blockId=jr_while_held block="✊ $button"
    //% button.defl=JrButton.A
    //% weight=98
    export function whileHeld(button: JrButton, handler: () => void): void {
        const source = button == JrButton.A ? EventBusSource.MICROBIT_ID_BUTTON_A : EventBusSource.MICROBIT_ID_BUTTON_B
        const held = button == JrButton.A ? Button.A : Button.B
        control.onEvent(source, EventBusValue.MICROBIT_BUTTON_EVT_DOWN, function () {
            while (input.buttonIsPressed(held)) {
                handler()
                // Lets other scripts run, even if this one has no wait block.
                basic.pause(20)
            }
        })
    }

    /**
     * Start cap: runs the script when the micro:bit is shaken.
     */
    //% blockId=jr_on_shake block="📳"
    //% weight=96
    export function onShake(handler: () => void): void {
        input.onGesture(Gesture.Shake, handler)
    }

    /**
     * Start cap: runs the script when the micro:bit is tilted to the left or right.
     */
    //% blockId=jr_on_tilt block="⚖️ $direction"
    //% direction.defl=JrTilt.Left
    //% weight=94
    export function onTilt(direction: JrTilt, handler: () => void): void {
        input.onGesture(direction == JrTilt.Left ? Gesture.TiltLeft : Gesture.TiltRight, handler)
    }

    // ---------- Commands ----------

    /**
     * Command: shows a picture on the LED screen.
     */
    //% blockId=jr_show_picture block="🖼️ $picture"
    //% picture.defl=JrPicture.Heart
    //% weight=90
    export function showPicture(picture: JrPicture): void {
        switch (picture) {
            case JrPicture.Heart: basic.showIcon(IconNames.Heart, 0); break
            case JrPicture.Happy: basic.showIcon(IconNames.Happy, 0); break
            case JrPicture.Sad: basic.showIcon(IconNames.Sad, 0); break
            case JrPicture.Star:
                basic.showLeds(`
                    . . # . .
                    # # # # #
                    . # # # .
                    . # . # .
                    # . . . #
                    `, 0)
                break
        }
    }

    /**
     * Command: plays a short sound and waits until it is over.
     */
    //% blockId=jr_play_sound block="🔊 $sound"
    //% sound.defl=JrSound.Bell
    //% weight=85
    export function playSound(sound: JrSound): void {
        let melody = Melodies.BaDing
        switch (sound) {
            case JrSound.Party: melody = Melodies.PowerUp; break
            case JrSound.Jump: melody = Melodies.JumpUp; break
            case JrSound.Sad: melody = Melodies.Wawawawaa; break
        }
        music.play(music.builtInPlayableMelody(melody), music.PlaybackMode.UntilDone)
    }

    /**
     * Command: clears the LED screen.
     */
    //% blockId=jr_clear block="🧽"
    //% weight=80
    export function clear(): void {
        basic.clearScreen()
    }

    /**
     * Command: waits, counted in tenths of a second (10 = 1 second), like ScratchJr.
     */
    //% blockId=jr_wait block="⏱️ $tenths"
    //% tenths.min=1 tenths.max=50 tenths.defl=10
    //% weight=70
    export function wait(tenths: number): void {
        basic.pause(Math.max(0, tenths) * 100)
    }

    // ---------- Repeat wrappers ----------

    /**
     * Repeat wrapper: runs the blocks inside it a number of times.
     */
    //% blockId=jr_repeat block="🔁 $times"
    //% times.min=1 times.max=10 times.defl=4
    //% handlerStatement=1
    //% weight=60
    export function repeat(times: number, body: () => void): void {
        for (let i = 0; i < times; i++) {
            body()
        }
    }

    /**
     * Repeat wrapper: runs the blocks inside it again and again, without an end.
     */
    //% blockId=jr_forever block="♾️"
    //% handlerStatement=1
    //% weight=50
    export function repeatForever(body: () => void): void {
        while (true) {
            body()
            // Lets other scripts run, even if this one has no wait block.
            basic.pause(20)
        }
    }
}
