from steami import Buttons
from steami import Led
import utime

steami_buttons = Buttons()
steami_led = Led()

try:
    while True:
        a = steami_buttons.is_pressed('A')
        b = steami_buttons.is_pressed('B')
        steami_led.off()
        if a and b:
            steami_led.on(Led.BLUE)
        elif a:
            steami_led.on(Led.RED)
        elif b:
            steami_led.on(Led.GREEN)
        utime.sleep_ms(20)
finally:
    steami_led.off()
