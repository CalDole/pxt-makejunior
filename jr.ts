/**
 * MakeJunior - picture blocks, Levels 1 to 3.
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
    B,
    // The gold touch logo, drawn with characters. Only on the micro:bit V2.
    //% block="(••)"
    Logo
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

enum JrSensor {
    //% block="🌙"
    Dark,
    //% block="☀️"
    Bright,
    //% block="📳"
    Shaken,
    //% block="✊ A"
    ButtonA,
    //% block="✊ B"
    ButtonB,
    // Only on the micro:bit V2.
    //% block="✊ (••)"
    ButtonLogo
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
     * Start cap: runs the script when button A, button B or the logo (V2) is pressed.
     */
    //% blockId=jr_on_button block="👆 $button"
    //% button.defl=JrButton.A
    //% weight=100
    export function onButton(button: JrButton, handler: () => void): void {
        if (button == JrButton.Logo) input.onLogoEvent(TouchButtonEvent.Pressed, handler)
        else input.onButtonPressed(button == JrButton.A ? Button.A : Button.B, handler)
    }

    /**
     * Hold trigger: repeats the script while button A, button B or the logo (V2) is held down.
     * When it is let go, the script finishes its current round and stops.
     */
    //% blockId=jr_while_held block="✊ $button"
    //% button.defl=JrButton.A
    //% weight=98
    export function whileHeld(button: JrButton, handler: () => void): void {
        const repeatWhileHeld = function () {
            while (isHeld(button)) {
                handler()
                // Lets other scripts run, even if this one has no wait block.
                basic.pause(20)
            }
        }
        if (button == JrButton.Logo) {
            input.onLogoEvent(TouchButtonEvent.Touched, repeatWhileHeld)
        } else {
            const source = button == JrButton.A ? EventBusSource.MICROBIT_ID_BUTTON_A : EventBusSource.MICROBIT_ID_BUTTON_B
            control.onEvent(source, EventBusValue.MICROBIT_BUTTON_EVT_DOWN, repeatWhileHeld)
        }
    }

    function isHeld(button: JrButton): boolean {
        if (button == JrButton.Logo) return input.logoIsPressed()
        return input.buttonIsPressed(button == JrButton.A ? Button.A : Button.B)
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

    // ---------- Level 2: sensors ----------

    // Light levels go from 0 to 255. Between the two limits it is neither dark nor bright.
    const DARK_BELOW = 30
    const BRIGHT_ABOVE = 150
    let lightReady = false

    function lightLevel(): number {
        if (!lightReady) {
            // The first reading after switching on is not reliable.
            input.lightLevel()
            basic.pause(200)
            lightReady = true
        }
        return input.lightLevel()
    }

    /**
     * What a sensor tile stands for: a question that is answered with yes or no.
     * It has its own type, so that only sensor tiles fit into a sensor socket.
     * Other extensions can make their own tiles with it.
     */
    export class Sensor {
        constructor(public sees: () => boolean) { }
    }

    function check(kind: JrSensor): boolean {
        switch (kind) {
            case JrSensor.Dark: return lightLevel() < DARK_BELOW
            case JrSensor.Bright: return lightLevel() > BRIGHT_ABOVE
            case JrSensor.Shaken: return input.isGesture(Gesture.Shake)
            case JrSensor.ButtonA: return isHeld(JrButton.A)
            case JrSensor.ButtonLogo: return isHeld(JrButton.Logo)
            default: return isHeld(JrButton.B)
        }
    }

    /**
     * Sensor tile: dark, bright, shaken, or button A, button B or the logo (V2) held down.
     */
    //% blockId=jr_sensor block="$kind"
    //% kind.defl=JrSensor.Shaken
    //% weight=40
    export function sensor(kind: JrSensor): Sensor {
        return new Sensor(() => check(kind))
    }

    /**
     * Command: waits until the sensor sees it.
     */
    //% blockId=jr_wait_until block="⏳ $sensor"
    //% sensor.shadow=jr_sensor
    //% weight=38
    export function waitUntil(sensor: Sensor): void {
        while (!sensor.sees()) basic.pause(20)
    }

    /**
     * Repeat-until wrapper: repeats the blocks inside it until the sensor sees it.
     * The sensor is watched all the time, then the current round is finished.
     */
    //% blockId=jr_repeat_until block="🔁 $sensor"
    //% sensor.shadow=jr_sensor
    //% handlerStatement=1
    //% weight=36
    export function repeatUntil(sensor: Sensor, body: () => void): void {
        let seen = sensor.sees()
        let running = true
        if (!seen) {
            control.inBackground(function () {
                while (running && !seen) {
                    if (sensor.sees()) seen = true
                    basic.pause(20)
                }
            })
        }
        while (!seen) {
            body()
            basic.pause(20)
        }
        running = false
    }

    // ---------- Level 3: fork ----------

    // The standard editor allows only one arm per block, so the fork is two blocks.
    let lastFork = true

    /**
     * Fork, first path: runs the blocks inside it if the sensor sees it.
     */
    //% blockId=jr_fork block="🔀 $sensor"
    //% sensor.shadow=jr_sensor
    //% handlerStatement=1
    //% weight=30
    export function fork(sensor: Sensor, body: () => void): void {
        const seen = sensor.sees()
        if (seen) body()
        // Set last: forks inside the body and in other scripts cannot change the answer.
        lastFork = seen
    }

    /**
     * Fork, other path: put it right below the fork.
     * Runs the blocks inside it if the sensor did not see it.
     */
    //% blockId=jr_fork_other block="↪️"
    //% handlerStatement=1
    //% weight=28
    export function forkOther(body: () => void): void {
        const seen = lastFork
        if (!seen) body()
        lastFork = seen
    }
}
