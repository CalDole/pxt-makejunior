// Compile test: uses every Level 1 block.

// "Switch on: smile and ring the bell."
jr.onStart(function () {
    jr.showPicture(JrPicture.Happy)
    jr.playSound(JrSound.Bell)
})

// "Press A: blink a heart 3 times, then smile."
jr.onButton(JrButton.A, function () {
    jr.repeat(3, function () {
        jr.showPicture(JrPicture.Heart)
        jr.wait(5)
        jr.clear()
        jr.wait(5)
    })
    jr.showPicture(JrPicture.Happy)
})

// "Hold B: a star blinks until you let go."
jr.whileHeld(JrButton.B, function () {
    jr.showPicture(JrPicture.Star)
    jr.wait(3)
    jr.clear()
    jr.wait(3)
})

// "Shake: sad face and sad sound."
jr.onShake(function () {
    jr.showPicture(JrPicture.Sad)
    jr.playSound(JrSound.Sad)
})

// "Tilt left: jump sound."
jr.onTilt(JrTilt.Left, function () {
    jr.playSound(JrSound.Jump)
})

// "Tilt right: party sound, then a heart beats forever."
jr.onTilt(JrTilt.Right, function () {
    jr.playSound(JrSound.Party)
    jr.repeatForever(function () {
        jr.showPicture(JrPicture.Heart)
        jr.wait(5)
        jr.clear()
        jr.wait(5)
    })
})
