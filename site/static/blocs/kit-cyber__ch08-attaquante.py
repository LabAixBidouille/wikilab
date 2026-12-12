from steami import Radio
from steami import Screen
import utime

steami_screen = Screen()
steami_screen.begin()
steami_radio = Radio()

steami_radio.set_group(0)
liste_mdp = ['123456', '123456789', '12345', '000000', 'azerty', 'qwerty', 'motdepasse', 'password', 'bonjour', 'soleil', 'doudou', 'chocolat', 'camille', 'julien', 'football', 'rugby', 'marseille', 'paris', 'toulouse', 'starwars', 'dragon', 'love', 'iloveyou', 'bienvenue', 'maison', 'ordinateur', 'toto', 'titi', 'tata', 'abc123', '123abc', 'papa', 'maman', 'bebe', 'chien', 'chat', 'lapin', 'voiture', 'voiture123', 'argent', 'argent123', 'argent2024', 'soleil123', 'coucou', 'coucou123', 'password1', 'motdepasse1', 'azerty123', 'azertyuiop', '1q2w3e4r']
steami_screen.clear()
steami_screen.title('Attaquante')
steami_screen.subtitle(*str(steami_radio.name()).split('\n'))
steami_screen.show()
steami_radio.show_activity(steami_screen)
for mdp in liste_mdp:
    steami_radio.send(str(mdp))
    utime.sleep_ms(50)
steami_screen.text('terminé', at='CENTER')
steami_screen.show()
