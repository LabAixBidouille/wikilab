from steami import Radio
from steami import Screen
from steami import Temperature
import random
import utime

steami_screen = Screen()
steami_screen.begin()
steami_radio = Radio()
steami_temperature = Temperature()

steami_radio.set_group(1)
steami_radio.show_activity(steami_screen)

while True:
    mesure = round(steami_temperature.read())
    steami_screen.clear()
    steami_screen.title('Émettrice')
    steami_screen.value(mesure, unit='', label='temp')
    steami_screen.subtitle(*str(steami_radio.name()).split('\n'))
    steami_screen.show()
    steami_radio.send_value('temp', mesure)
    print('Envoi temp = ' + str(mesure))
    utime.sleep_ms(random.randint(4000, 6000))
