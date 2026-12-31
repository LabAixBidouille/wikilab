from steami import Radio
from steami import Screen
from steami import Temperature
import random
import utime

steami_screen = Screen()
steami_screen.begin()
steami_radio = Radio()
steami_temperature = Temperature()

GROUPE = 1
NOM = 'temp'
PAUSE_MIN_MS = 4000
PAUSE_MAX_MS = 6000
steami_radio.set_group(GROUPE)
steami_radio.show_activity(steami_screen)

while True:
    mesure = round(steami_temperature.read())
    steami_screen.clear()
    steami_screen.title('Émettrice')
    steami_screen.value(mesure, unit='', label=str(NOM))
    steami_screen.subtitle(*str(steami_radio.name()).split('\n'))
    steami_screen.show()
    steami_radio.send_value(NOM, mesure)
    print('Envoi ' + str(NOM) + ' = ' + str(mesure))
    utime.sleep_ms(random.randint(PAUSE_MIN_MS, PAUSE_MAX_MS))
