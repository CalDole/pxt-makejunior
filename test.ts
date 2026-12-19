// Compile test for the Level 1 starter blocks.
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

jr.onButton(JrButton.B, function () {
    jr.showPicture(JrPicture.Star)
    jr.wait(10)
    jr.clear()
})
