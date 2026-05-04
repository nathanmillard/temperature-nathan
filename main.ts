let temperature = 0
input.onButtonPressed(Button.A, function () {
    basic.showString("" + (temperature))
    basic.showString("NATHAN")
})
basic.forever(function () {
    temperature = input.temperature()
})
