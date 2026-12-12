// Choix automatique de la sonde de l'écouteur : que faire quand la sonde
// MicroPython échoue, texte de l'encart de confirmation, pastille et filtre.
// Logique pure, testée sans navigateur (choix.test.mjs).

import { VERSION_MIN_FIRMWARE } from './logique.mjs';
import { ErreurSansMicroPython } from './sonde.mjs';

export const RAISONS = Object.freeze({
  SANS_MICROPYTHON: 'sans-micropython',
  FIRMWARE_ANCIEN: 'firmware-ancien',
});

// Échec de la sonde MicroPython : sans MicroPython sur la carte, proposer la
// sonde Arduino ; toute autre erreur (connexion annulée, carte occupée) reste
// un simple message.
export function issueEchecMicroPython(erreur) {
  if (erreur instanceof ErreurSansMicroPython) {
    return { issue: 'proposer-arduino', raison: RAISONS.SANS_MICROPYTHON };
  }
  return { issue: 'erreur', message: erreur?.message || 'Impossible de démarrer l’écoute.' };
}

export function texteConfirmationArduino(raison) {
  if (raison === RAISONS.FIRMWARE_ANCIEN) {
    return `Le firmware MicroPython de cette carte est plus ancien que la version ${VERSION_MIN_FIRMWARE}. Il est possible de le mettre à jour, ou d'installer la sonde d'écoute Arduino, qui remplace le programme actuel.`;
  }
  return "Cette carte n'a pas MicroPython : installer la sonde d'écoute Arduino sur la carte ? Elle remplace le programme actuel.";
}

// [réponse, libellé] : forme attendue par Encart (EssayerExemple), l'action
// d'abord, l'abandon ensuite.
export const BOUTONS_CONFIRMATION = Object.freeze([
  Object.freeze(['installer', 'Installer la sonde']),
  Object.freeze(['annuler', 'Annuler']),
]);

// Réponse de l'encart : seule « installer » lance la sonde Arduino ; sinon la
// carte reste connectée, rien n'est installé et l'écouteur revient à l'état prêt.
export function suiteConfirmation(reponse) {
  return reponse === 'installer' ? 'installer-arduino' : 'pret';
}

// Libellé de la pastille pendant l'écoute ; sinon undefined (EtatCarte prend
// alors le libellé commun du statut).
export function libellePastille({ ecoute, nomSonde }) {
  if (!ecoute) return undefined;
  return nomSonde ? `écoute en cours (${nomSonde})` : 'écoute en cours';
}

// Numéros de groupe de la liste déroulante : ceux déjà entendus, plus le
// groupe sélectionné même s'il n'émet plus. « tous » est ajouté par l'interface.
export function optionsFiltre(messages, filtreActuel) {
  const groupes = new Set(messages.map((m) => m.groupe));
  if (typeof filtreActuel === 'number') groupes.add(filtreActuel);
  return [...groupes].sort((a, b) => a - b);
}
