let randomNumber = 0
input.onButtonPressed(Button.A, function () {
    music.stopAllSounds()
    music.setTempo(119)
    music._playDefaultBackground(music.builtInPlayableMelody(Melodies.Funk), music.PlaybackMode.UntilDone)
})
input.onButtonPressed(Button.B, function () {
    music.stopAllSounds()
    music.setTempo(119)
    music._playDefaultBackground(music.builtInPlayableMelody(Melodies.Nyan), music.PlaybackMode.UntilDone)
})
input.onGesture(Gesture.Shake, function () {
    music.stopAllSounds()
    randomNumber = randint(1, 3)
    if (1 == randomNumber) {
        basic.showLeds(`
            # # # # #
            # # # # #
            # # # # #
            # # # # #
            # # # # #
            `)
    } else if (2 == randomNumber) {
        basic.showLeds(`
            . . . . .
            . . . . .
            . . # . .
            . # # # .
            # # # # #
            `)
    } else if (3 == randomNumber) {
        basic.showLeds(`
            # # . . #
            # # . # .
            . . # . .
            # # . # .
            # # . . #
            `)
    }
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    music.stopAllSounds()
    basic.clearScreen()
    randomNumber = 0
})
