function restart () {
    basic.showLeds(`
        . . . . .
        . . . . .
        . . . . .
        . . . . .
        . . . . .
        `)
    x = 2
    y = 0
    myx = 2
    myy = 0
    start_delay = 300
    min_delay = 40
    end_delay = 400
    led.plot(x, y)
}
input.onButtonPressed(Button.A, function () {
    led.unplot(x, y)
    if (x == 0) {
        y += 1
    } else if (x == 4) {
        y += -1
    } else if (y == 0) {
        x += -1
    } else {
        x += 1
    }
    if (y == 5) {
        x = 1
        y = 4
    }
    if (y == -1) {
        x = 3
        y = 0
    }
    led.plot(x, y)
    music.play(music.tonePlayable(262, music.beat(BeatFraction.Sixteenth)), music.PlaybackMode.UntilDone)
    myx = x
    myy = y
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    restart()
})
input.onButtonPressed(Button.AB, function () {
    myx = x
    myy = y
    for (let index = 0; index < 3; index++) {
        music.play(music.tonePlayable(262, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
        basic.pause(500)
    }
    music.play(music.tonePlayable(523, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
    steps = 49 + randint(-1, 1)
    i = 1
    for (let index = 0; index < steps; index++) {
        if (i / steps < 0.3) {
            delay = start_delay - (start_delay - min_delay) * (i / steps / 0.3)
        } else if (i / steps < 0.8) {
            delay = min_delay
        } else {
            delay = min_delay + (end_delay - min_delay) * ((i / steps - 0.8) / 0.3)
        }
        basic.pause(delay)
        led.unplot(x, y)
        if (x == 0) {
            y += -1
        } else if (x == 4) {
            y += 1
        } else if (y == 0) {
            x += 1
        } else {
            x += -1
        }
        if (y == 5) {
            x = 3
            y = 4
        }
        if (y == -1) {
            x = 1
            y = 0
        }
        music.play(music.tonePlayable(262, music.beat(BeatFraction.Sixteenth)), music.PlaybackMode.UntilDone)
        i += 1
        led.plot(x, y)
    }
    if (x == myx && myy == y) {
        basic.pause(1000)
        music.play(music.createSoundExpression(WaveShape.Sine, 5000, 0, 255, 0, 500, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.UntilDone)
        basic.showIcon(IconNames.Happy)
        basic.showLeds(`
            . . . . .
            . . . . .
            . . . . .
            . . . . .
            . . . . .
            `)
        led.plot(x, y)
    }
})
input.onButtonPressed(Button.B, function () {
    led.unplot(x, y)
    if (x == 0) {
        y += -1
    } else if (x == 4) {
        y += 1
    } else if (y == 0) {
        x += 1
    } else {
        x += -1
    }
    if (y == 5) {
        x = 3
        y = 4
    }
    if (y == -1) {
        x = 1
        y = 0
    }
    led.plot(x, y)
    music.play(music.tonePlayable(262, music.beat(BeatFraction.Sixteenth)), music.PlaybackMode.UntilDone)
    myx = x
    myy = y
})
let delay = 0
let i = 0
let steps = 0
let end_delay = 0
let min_delay = 0
let start_delay = 0
let myy = 0
let myx = 0
let y = 0
let x = 0
restart()
