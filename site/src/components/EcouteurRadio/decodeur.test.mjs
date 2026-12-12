// Tests du décodeur des messages radio du kit cybersécurité.
// Vecteurs copiés depuis steamicc/micropython-steami-lib v0.70.0
// (tests/vectors/radio_msg.json).
// Lancer : npm --prefix site run test:js
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  GENRE_CHAINE,
  GENRE_ENTIER,
  GENRE_FLOTTANT,
  GENRE_TEXTE,
  Reassembleur,
  analyserCorps,
  analyserTrame,
  formaterContenu,
  hexExpediteur,
  nomExpediteur,
  octetsEnHex,
  trameDepuisHex,
  trameDepuisWebBluetooth,
} from './decodeur.mjs';

const dossier = dirname(fileURLToPath(import.meta.url));
const vecteurs = JSON.parse(readFileSync(join(dossier, 'vecteurs-radio-msg.json'), 'utf8'));

test('vecteurs radio_msg.json : réassemblage de tous les cas', () => {
  for (const cas of vecteurs.cases) {
    const reassembleur = new Reassembleur();
    let resultat = null;
    for (let i = 0; i < cas.frames_hex.length; i++) {
      const trame = trameDepuisHex(cas.frames_hex[i]);
      assert.ok(trame, `trame hex valide pour ${cas.name}`);
      resultat = reassembleur.alimenter(trame, 1000 + i * 200, -55 - i);
      if (i < cas.frames_hex.length - 1) {
        assert.equal(resultat, null, `ne doit pas terminer avant la dernière trame (${cas.name})`);
      }
    }

    if (cas.name === 'maximum body, six frames') {
      // Ce vecteur contient l'octet 0x80 (non UTF-8), donc analyserCorps renvoie null.
      // Vérifie que l'analyse de trame et la concaténation fonctionnent sur toutes les trames.
      for (let i = 0; i < cas.frames_hex.length; i++) {
        const t = analyserTrame(trameDepuisHex(cas.frames_hex[i]));
        assert.ok(t);
        assert.equal(t.groupe, cas.group);
        assert.equal(t.expediteur, cas.sender);
        assert.equal(t.numero, cas.msgid);
        assert.equal(t.index, i);
        assert.equal(t.total, cas.frames_hex.length);
        assert.equal(t.genre, cas.kind);
      }
      assert.equal(resultat, null);
      continue;
    }

    assert.ok(resultat, `message complet attendu pour ${cas.name}`);
    assert.equal(resultat.complet, true);
    assert.equal(resultat.groupe, cas.group);
    assert.equal(resultat.expediteur, cas.sender);
    assert.equal(resultat.expediteurHex, hexExpediteur(cas.sender));
    assert.equal(resultat.nomExpediteur, nomExpediteur(cas.sender));
    assert.equal(resultat.numero, cas.msgid);
    assert.equal(resultat.genre, cas.kind);
    assert.equal(octetsEnHex(resultat.corps, '').toLowerCase(), cas.body_hex);
    assert.equal(resultat.trames.length, cas.frames_hex.length);
    assert.equal(resultat.trames[0].rssi, -55);
  }
});

test('vecteurs radio_msg.json : décodage de tous les corps', () => {
  for (const cas of vecteurs.bodies) {
    const corps = cas.body_hex === '' ? new Uint8Array(0) : trameDepuisHex(cas.body_hex);
    const analyse = analyserCorps(cas.kind, corps);
    assert.ok(analyse, `corps décodé attendu pour ${cas.body_hex}`);
    assert.equal(analyse.nom, cas.name);
    const valeurAttendue = typeof cas.value === 'boolean' ? (cas.value ? 1 : 0) : cas.value;
    assert.equal(analyse.valeur, valeurAttendue);
  }
});

test('réassemblage dans le désordre et caractères UTF-8 coupés entre deux trames', () => {
  const casUtf8 = vecteurs.cases.find((c) => c.name === 'utf-8 character across two frames');
  const reassembleur = new Reassembleur();
  const f1 = trameDepuisHex(casUtf8.frames_hex[1]);
  const f0 = trameDepuisHex(casUtf8.frames_hex[0]);

  assert.equal(reassembleur.alimenter(f1, 1000, -61), null);
  const msg = reassembleur.alimenter(f0, 1200, -59);
  assert.ok(msg);
  assert.equal(msg.valeur, `${'a'.repeat(21)}éb`);
  assert.equal(msg.nomExpediteur, 'STeaMi-1234');
  assert.equal(msg.trames[0].rssi, -59);
  assert.equal(msg.trames[1].rssi, -61);
});

test('dédoublonnage sur la fenêtre de 10 s puis nouvelle acceptation après expiration', () => {
  const cas = vecteurs.cases.find((c) => c.name === 'short string');
  const trame = trameDepuisHex(cas.frames_hex[0]);
  const reassembleur = new Reassembleur({ delaiDedoublonnageMs: 10000 });

  const premier = reassembleur.alimenter(trame, 1000, -50);
  assert.ok(premier);
  assert.equal(premier.valeur, 'hi');
  assert.equal(premier.nomExpediteur, 'STeaMi-4CAE');

  // Répétitions pendant les 3 tours d'émission et dans la fenêtre de 10 s
  assert.equal(reassembleur.alimenter(trame, 1200, -50), null);
  assert.equal(reassembleur.alimenter(trame, 11000, -50), null);

  // Au-delà de 10 s, le même couple (expéditeur, numéro) est accepté de nouveau
  const suivant = reassembleur.alimenter(trame, 11001, -48);
  assert.ok(suivant);
  assert.equal(suivant.valeur, 'hi');
  assert.equal(suivant.trames[0].rssi, -48);
});

test('trames de plusieurs messages entrelacées', () => {
  const casA = vecteurs.cases.find((c) => c.name === 'two chunks, one byte over');
  const casB = vecteurs.cases.find((c) => c.name === 'utf-8 character across two frames');
  const reassembleur = new Reassembleur();

  assert.equal(reassembleur.alimenter(trameDepuisHex(casA.frames_hex[0]), 1000), null);
  assert.equal(reassembleur.alimenter(trameDepuisHex(casB.frames_hex[0]), 1100), null);
  // Répétition de la première trame de A avant la fin
  assert.equal(reassembleur.alimenter(trameDepuisHex(casA.frames_hex[0]), 1150), null);

  const msgB = reassembleur.alimenter(trameDepuisHex(casB.frames_hex[1]), 1200);
  assert.ok(msgB);
  assert.equal(msgB.expediteur, casB.sender);
  assert.equal(msgB.valeur, `${'a'.repeat(21)}éb`);

  const msgA = reassembleur.alimenter(trameDepuisHex(casA.frames_hex[1]), 1300);
  assert.ok(msgA);
  assert.equal(msgA.expediteur, casA.sender);
  assert.equal(msgA.valeur, 'abcdefghijklmnopqrstuvw');
});

test('messages incomplets extraits après le délai', () => {
  const cas = vecteurs.cases.find((c) => c.name === 'two chunks, one byte over');
  const reassembleur = new Reassembleur({ delaiIncompletMs: 4000 });

  assert.equal(reassembleur.alimenter(trameDepuisHex(cas.frames_hex[0]), 1000, -70), null);
  assert.deepEqual(reassembleur.extraireIncomplets(4999), []);

  const incomplets = reassembleur.extraireIncomplets(5000);
  assert.equal(incomplets.length, 1);
  assert.equal(incomplets[0].complet, false);
  assert.equal(incomplets[0].groupe, cas.group);
  assert.equal(incomplets[0].expediteur, cas.sender);
  assert.equal(incomplets[0].tramesRecues, 1);
  assert.equal(incomplets[0].tramesAttendues, 2);
  assert.ok(incomplets[0].trames[0]);
  assert.equal(incomplets[0].trames[1], null);

  // Déjà extrait, la liste est vide au passage suivant
  assert.deepEqual(reassembleur.extraireIncomplets(6000), []);
});

test('reconstitution de trame depuis Web Bluetooth (identifiant de fabricant 0x03 | groupe << 8)', () => {
  const cas = vecteurs.cases.find((c) => c.name === 'short string');
  const attendue = trameDepuisHex(cas.frames_hex[0]);
  const identifiant = 0x03 | (cas.group << 8);
  const reste = new DataView(attendue.buffer, attendue.byteOffset + 2, attendue.byteLength - 2);

  const reconstituee = trameDepuisWebBluetooth(identifiant, reste);
  assert.deepEqual(reconstituee, attendue);

  // Autre appareil BLE (marqueur != 0x03) : ignoré
  assert.equal(trameDepuisWebBluetooth(0x004c, reste), null);
  assert.equal(trameDepuisWebBluetooth(0xffff, reste), null);
  // Donnée trop courte
  assert.equal(trameDepuisWebBluetooth(0x0003, new DataView(new ArrayBuffer(4))), null);
});

test('trames et corps invalides : rejetés sans exception', () => {
  // Trop courte, mauvais marqueur, total nul, index >= total, genre > 3, trop longue
  assert.equal(analyserTrame(new Uint8Array([0x03, 0, 0, 0, 0, 1])), null);
  assert.equal(analyserTrame(new Uint8Array([0x02, 0, 0, 0, 0, 1, 0])), null);
  assert.equal(analyserTrame(new Uint8Array([0x03, 0, 0, 0, 0, 0x00, 0])), null);
  assert.equal(analyserTrame(new Uint8Array([0x03, 0, 0, 0, 0, 0x11, 0])), null);
  assert.equal(analyserTrame(new Uint8Array([0x03, 0, 0, 0, 0, 0x01, 4])), null);
  assert.equal(analyserTrame(new Uint8Array(30).fill(0x03)), null);

  // Corps malformés
  assert.equal(analyserCorps(GENRE_ENTIER, new TextEncoder().encode('sans_nul')), null);
  assert.equal(analyserCorps(GENRE_ENTIER, new TextEncoder().encode('n\x00abc')), null);
  assert.equal(analyserCorps(GENRE_FLOTTANT, new TextEncoder().encode('x\x00nan')), null);
  assert.equal(analyserCorps(GENRE_FLOTTANT, new TextEncoder().encode('x\x00inf')), null);
  assert.equal(analyserCorps(GENRE_FLOTTANT, new TextEncoder().encode('x\x001_0')), null);
  assert.equal(analyserCorps(GENRE_CHAINE, new Uint8Array([0xff, 0xfe])), null);
  assert.equal(analyserCorps(GENRE_TEXTE, new TextEncoder().encode('sans_nul')), null);
});

test('message maximal de 128 octets UTF-8 sur 6 trames', () => {
  const texte = 'A'.repeat(128);
  const octetsCorps = new TextEncoder().encode(texte);
  const reassembleur = new Reassembleur();
  let msg = null;
  for (let i = 0; i < 6; i++) {
    const morceau = octetsCorps.subarray(i * 22, (i + 1) * 22);
    const trame = new Uint8Array(7 + morceau.length);
    trame.set([0x03, 4, 0x72, 0x2c, 42, (i << 4) | 6, GENRE_CHAINE], 0);
    trame.set(morceau, 7);
    msg = reassembleur.alimenter(trame, 1000 + i * 200, -60);
  }
  assert.ok(msg);
  assert.equal(msg.complet, true);
  assert.equal(msg.groupe, 4);
  assert.equal(msg.nomExpediteur, 'STeaMi-2C72');
  assert.equal(msg.valeur, texte);
  assert.equal(msg.trames.length, 6);
});

test('formaterContenu : texte brut pour genre 0, nom = valeur pour genres 1 à 3', () => {
  assert.equal(
    formaterContenu({
      complet: true,
      genre: GENRE_CHAINE,
      nom: null,
      valeur: 'bonjour',
      valeurTexte: 'bonjour',
    }),
    'bonjour',
  );
  assert.equal(
    formaterContenu({
      complet: true,
      genre: GENRE_ENTIER,
      nom: 'solde',
      valeur: 125,
      valeurTexte: '125',
    }),
    'solde = 125',
  );
  assert.equal(
    formaterContenu({
      complet: true,
      genre: GENRE_TEXTE,
      nom: 'demande_solde',
      valeur: 'abcdef',
      valeurTexte: 'abcdef',
    }),
    'demande_solde = abcdef',
  );
});
