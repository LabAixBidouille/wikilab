from steami import Radio
from jacdac import Servo
from steami import Screen
import utime

steami_screen = Screen()
steami_screen.begin()
steami_radio = Radio()
jacdac_servo_1 = Servo(output=1)

def steami_radio_take(want):
    if not steami_radio_pending:
        heard = steami_radio.receive()
        if heard != None:
            steami_radio_pending.append(heard)
            steami_radio_seen.clear()
    if not steami_radio_pending:
        return None if want < 2 else (None, None)
    message = steami_radio_pending[0]
    if message[0] == 0:
        kind = 0
    elif message[0] == 3 and message[1] == '':
        kind = 3
    elif message[1]:
        kind = 2
    else:
        kind = 1
    if kind == want:
        steami_radio_pending.pop(0)
        return message[2] if want < 2 else (message[1], message[2])
    if kind not in steami_radio_asked or len([w for w in steami_radio_seen if w == want]) >= len([k for k in steami_radio_asked if k == want]):
        steami_radio_pending.pop(0)
    else:
        steami_radio_seen.append(want)
    return None if want < 2 else (None, None)

steami_radio_pending = []
steami_radio_asked = []
steami_radio_seen = []

steami_radio_asked.append(0)

def afficher(etat):
    steami_screen.rect(steami_screen.u(0), steami_screen.u(13), steami_screen.u(128), steami_screen.u(115), color=(0, 0, 0), fill=True)
    steami_screen.title('Coffre-fort')
    steami_screen.subtitle(*str(steami_radio.name()).split('\n'))
    steami_screen.text(str(etat), at='CENTER')
    steami_screen.show()

steami_radio.set_group(0)
FERME = 0
OUVERT = 90
hash_mdp = '77323989'
jacdac_servo_1.set_angle(FERME)
afficher('fermé')
steami_radio.show_activity(steami_screen)

while True:
    stringData = steami_radio_take(0)
    if stringData != None:
        if stringData == hash_mdp:
            jacdac_servo_1.set_angle(OUVERT)
            afficher('ouvert')
    utime.sleep_ms(50)
