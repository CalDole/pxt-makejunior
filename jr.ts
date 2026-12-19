/**
 * MakeJunior - Level 1 starter blocks.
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

//% color="#00796B" weight=100 icon="\uf1b0" block="JR"
namespace jr {

    // ---------- Start caps (events) ----------

    /**
     * Start cap: runs the script when button A or B is pressed.
     */
    //% blockId=jr_on_button block="👆 $button"
    //% button.defl=JrButton.A
    //% weight=100
    export function onButton(button: JrButton, handler: () => void): void {
        input.onButtonPressed(button == JrButton.A ? Button.A : Button.B, handler)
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

    // ---------- Repeat wrapper ----------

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
}
