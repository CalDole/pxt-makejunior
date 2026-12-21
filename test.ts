// Compile test: uses every block.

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

// "Touch the logo: star. Hold it: bell."
jr.onButton(JrButton.Logo, function () {
    jr.showPicture(JrPicture.Star)
})
jr.whileHeld(JrButton.Logo, function () {
    jr.playSound(JrSound.Bell)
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

// "Level 2: blink until shaken, then wait for button A."
function level2() {
    jr.repeatUntil(jr.sensor(JrSensor.Shaken), function () {
        jr.showPicture(JrPicture.Heart)
        jr.clear()
    })
    jr.waitUntil(jr.sensor(JrSensor.ButtonA))
    jr.waitUntil(jr.sensor(JrSensor.ButtonLogo))
}

// "Level 3: sad face in the dark, happy face otherwise."
function level3() {
    jr.fork(jr.sensor(JrSensor.Dark), function () {
        jr.showPicture(JrPicture.Sad)
    })
    jr.forkOther(function () {
        jr.showPicture(JrPicture.Happy)
    })
}
