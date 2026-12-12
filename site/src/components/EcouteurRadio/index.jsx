// Composant <EcouteurRadio> du kit cybersécurité (disponible sans import dans
// toutes les fiches MDX via src/theme/MDXComponents.ts).
//
// Outil d'observation passive uniquement : aucune émission, aucune interprétation,
// aucun déchiffrement, et tous les autres appareils Bluetooth sont ignorés.
// Deux sources possibles :
// - Web Bluetooth (`requestLEScan`, expérimental dans Chrome) ;
// - carte sonde branchée en USB via la liaison WebUSB partagée `carte.mjs`
//   (sonde MicroPython lancée en RAM par le REPL brut, ou sonde Arduino
//   précompilée installée par DAPLink puis lue sur la liaison série).

import React, { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import BrowserOnly from '@docusaurus/BrowserOnly';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { usePluginData } from '@docusaurus/useGlobalData';
import { ETAT_INITIAL, carte } from '../EssayerExemple/carte.mjs';
import { telechargerExemple, urlBin } from '../EssayerExemple/logique.mjs';
import { creerRepl } from '../EssayerMicroPython/repl.mjs';
import {
  SESSION_INITIALE,
  estOccupee as estOccupeeMpy,
  sessionMicroPython,
} from '../EssayerMicroPython/deroulement.mjs';
import { ETAT_INITIAL_PILE, estOccupee as estOccupeePile, relaisPile } from '../PileRadio/etat.mjs';
import { Reassembleur, decrireChampsTrame, octetsVersHex } from './decodeur.mjs';
import {
  LIGNES_GRAND_ECRAN,
  LIMITE_MESSAGES,
  URL_DRAPEAU_CHROME,
  URL_MISE_A_JOUR_FIRMWARE,
  URL_PILE_RADIO,
  VERSION_MIN_FIRMWARE,
  ajouterMessages,
  construireCsv,
  construireJson,
  enregistrerFiltreStocke,
  MODE_NAVIGATEUR_ACTIF,
  etatWebBluetooth,
  sondeUsbDisponible,
  filtrerMessages,
  formaterHeure,
  indiceCouleurGroupe,
  lireFiltreStocke,
  texteLigneMessage,
} from './logique.mjs';
import { demarrerEcouteNavigateur } from './webbluetooth.mjs';
import {
  ID_ECOUTEUR,
  demarrerSondeArduino,
  demarrerSondeMicroPython,
  verifierCarteDisponible,
} from './sonde.mjs';
import communs from '../EssayerExemple/styles.module.css';
import styles from './styles.module.css';

const nouveauRepl = () =>
  creerRepl({
    ecrire: (octets) => carte.ecrireSerie(octets),
    ecouter: (fn) => carte.ecouterSerie(fn),
  });

function declencherTelechargement(contenu, nomFichier, typeMime) {
  const blob = new Blob([contenu], { type: typeMime });
  const url = URL.createObjectURL(blob);
  const lien = document.createElement('a');
  lien.href = url;
  lien.download = nomFichier;
  document.body.appendChild(lien);
  lien.click();
  document.body.removeChild(lien);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function DetailsTrames({ trames }) {
  return (
    <div className={styles.detailsTrames}>
      {trames.map((trame, idx) => {
        const champs = decrireChampsTrame(trame.octets);
        return (
          <div key={`${trame.index}-${idx}`} className={styles.blocTrame}>
            <div className={styles.enteteTrame}>
              <span>
                Trame {trame.index + 1}/{trame.total}
              </span>
              {trame.rssi !== null && trame.rssi !== undefined && (
                <span className={styles.rssi}>RSSI : {trame.rssi} dBm</span>
              )}
            </div>
            <code className={styles.hexBrut}>{octetsVersHex(trame.octets, ' ')}</code>
            {champs && (
              <dl className={styles.champsTrame}>
                <div>
                  <dt>Marqueur</dt>
                  <dd>
                    <code>0x{champs.marqueurHex}</code>
                  </dd>
                </div>
                <div>
                  <dt>Groupe</dt>
                  <dd>
                    {champs.groupe} (<code>0x{champs.groupeHex}</code>)
                  </dd>
                </div>
                <div>
                  <dt>Expéditeur</dt>
                  <dd>
                    {champs.expediteur} (<code>{champs.expediteurHex}</code>)
                  </dd>
                </div>
                <div>
                  <dt>Numéro</dt>
                  <dd>
                    {champs.numero} (<code>0x{champs.numeroHex}</code>)
                  </dd>
                </div>
                <div>
                  <dt>Morceau</dt>
                  <dd>
                    {champs.index + 1}/{champs.total} (<code>0x{champs.decoupageHex}</code>)
                  </dd>
                </div>
                <div>
                  <dt>Genre</dt>
                  <dd>
                    {champs.libelleGenre} (<code>0x{champs.genreHex}</code>)
                  </dd>
                </div>
                <div>
                  <dt>Octets du corps</dt>
                  <dd>
                    <code>{champs.morceauHex || '(vide)'}</code>
                  </dd>
                </div>
              </dl>
            )}
          </div>
        );
      })}
    </div>
  );
}

function EcouteurInterne() {
  const donneesSonde = usePluginData('wiki-sonde-ecouteur') ?? {
    codeMicroPython: null,
    arduinoDisponible: false,
  };
  const urlDapjs = useBaseUrl('/vendor/dapjs-2.3.0/dap.umd.js');
  const urlBinSonde = useBaseUrl(urlBin('kit-cyber/ecouteur', 'sample'));

  const etatCarte = useSyncExternalStore(
    carte.abonner,
    () => carte.etat,
    () => ETAT_INITIAL,
  );
  const etatSessionMpy = useSyncExternalStore(
    sessionMicroPython.abonner,
    () => sessionMicroPython.etat,
    () => SESSION_INITIALE,
  );
  const etatPile = useSyncExternalStore(
    relaisPile.abonner,
    () => relaisPile.etat,
    () => ETAT_INITIAL_PILE,
  );

  // Source active : null | 'navigateur' | 'usb-mpy' | 'usb-arduino'
  const [sourceActive, setSourceActive] = useState(null);
  const [preparation, setPreparation] = useState(false);
  const [panneauUsbOuvert, setPanneauUsbOuvert] = useState(false);
  const [nomSonde, setNomSonde] = useState(null);
  const [statutTexte, setStatutTexte] = useState(null);
  const [erreur, setErreur] = useState(null);
  const [alerteFirmwareAncien, setAlerteFirmwareAncien] = useState(false);
  const [alerteSansRadio, setAlerteSansRadio] = useState(false);
  const [aideNavigateur, setAideNavigateur] = useState(false);

  const [messages, setMessages] = useState([]);
  const [tronque, setTronque] = useState(false);
  const [enPause, setEnPause] = useState(false);
  const [affichageFige, setAffichageFige] = useState([]);
  const [grandEcran, setGrandEcran] = useState(false);
  const [deplies, setDeplies] = useState(() => new Set());
  const [filtreGroupe, setFiltreGroupe] = useState(() =>
    lireFiltreStocke(typeof window !== 'undefined' ? window.localStorage : null),
  );
  const [groupeSaisi, setGroupeSaisi] = useState('');

  const controleRef = useRef(null);
  const reassembleurRef = useRef(new Reassembleur());
  const debutEcouteRef = useRef(null);
  const prochainIdRef = useRef(1);
  const enPauseRef = useRef(false);
  enPauseRef.current = enPause;

  const etatBt = etatWebBluetooth();
  const usbDisponible = sondeUsbDisponible(
    typeof navigator !== 'undefined' ? navigator : null,
    typeof window !== 'undefined' && window.self === window.top,
  );

  function enregistrerMessages(nouveaux) {
    if (!nouveaux || nouveaux.length === 0) return;
    const numerotes = nouveaux.map((m) => ({
      ...m,
      id: prochainIdRef.current++,
    }));
    setMessages((precedents) => {
      const { messages: suivants, tronque: depasse } = ajouterMessages(
        precedents,
        numerotes,
        LIMITE_MESSAGES,
      );
      if (depasse) setTronque(true);
      if (!enPauseRef.current) {
        setAffichageFige(suivants);
      }
      return suivants;
    });
  }

  function recevoirTrame(octets, rssi) {
    const maintenant = Date.now();
    const complet = reassembleurRef.current.ajouter(octets, {
      rssi,
      maintenantMs: maintenant,
    });
    if (complet) {
      enregistrerMessages([complet]);
    }
  }

  // Vérification périodique des messages incomplets pendant l'écoute.
  useEffect(() => {
    if (!sourceActive) return undefined;
    const id = setInterval(() => {
      const incomplets = reassembleurRef.current.expirer(Date.now());
      if (incomplets.length > 0) {
        enregistrerMessages(incomplets);
      }
    }, 1000);
    return () => clearInterval(id);
  }, [sourceActive]);

  // Sortie du mode grand écran par Échap.
  useEffect(() => {
    if (!grandEcran) return undefined;
    const surTouche = (e) => {
      if (e.key === 'Escape') setGrandEcran(false);
    };
    window.addEventListener('keydown', surTouche);
    return () => window.removeEventListener('keydown', surTouche);
  }, [grandEcran]);

  // Arrêt propre à la sortie de la page.
  useEffect(
    () => () => {
      void controleRef.current?.arreter?.();
      controleRef.current = null;
    },
    [],
  );

  // Carte débranchée pendant l'écoute USB.
  useEffect(() => {
    if (
      (sourceActive === 'usb-mpy' || sourceActive === 'usb-arduino') &&
      !etatCarte.connectee &&
      !preparation
    ) {
      void controleRef.current?.arreter?.();
      controleRef.current = null;
      setSourceActive(null);
      setNomSonde(null);
      setStatutTexte('Carte sonde déconnectée.');
    }
  }, [etatCarte.connectee, sourceActive, preparation]);

  async function arreterEcoute() {
    const ctrl = controleRef.current;
    controleRef.current = null;
    setSourceActive(null);
    setNomSonde(null);
    setStatutTexte(null);
    if (ctrl?.arreter) {
      await ctrl.arreter();
    }
  }

  async function lancerNavigateur() {
    setErreur(null);
    setAlerteFirmwareAncien(false);
    setAlerteSansRadio(false);
    setPanneauUsbOuvert(false);

    if (etatBt !== 'disponible') {
      setAideNavigateur(true);
      return;
    }

    setAideNavigateur(false);
    await arreterEcoute();
    setPreparation(true);
    setStatutTexte('Ouverture du scan Bluetooth du navigateur...');
    try {
      if (debutEcouteRef.current === null) debutEcouteRef.current = Date.now();
      const ctrl = await demarrerEcouteNavigateur({
        surTrame: recevoirTrame,
      });
      controleRef.current = ctrl;
      setSourceActive('navigateur');
      setStatutTexte('Écoute active par le navigateur (Web Bluetooth expérimental).');
    } catch (err) {
      if (err?.name === 'NotAllowedError') {
        setErreur(
          'Autorisation Bluetooth refusée ou annulée. Utiliser une carte sonde USB en alternative.',
        );
      } else {
        setErreur(
          `Le scan Bluetooth du navigateur a échoué (${err?.message || 'erreur inconnue'}). Utiliser une carte sonde USB.`,
        );
      }
      setStatutTexte(null);
    } finally {
      setPreparation(false);
    }
  }

  async function lancerSondeMicroPython() {
    setErreur(null);
    setAlerteFirmwareAncien(false);
    setAlerteSansRadio(false);
    setAideNavigateur(false);

    const blocage = verifierCarteDisponible({
      etatCarte: carte.etat,
      sessionMpyOccupee: estOccupeeMpy(sessionMicroPython.etat),
      pileOccupee: estOccupeePile(relaisPile.etat),
    });
    if (blocage) {
      setErreur(blocage);
      return;
    }

    await arreterEcoute();
    setPreparation(true);
    setStatutTexte('Connexion à la carte sonde MicroPython...');
    try {
      if (debutEcouteRef.current === null) debutEcouteRef.current = Date.now();
      const ctrl = await demarrerSondeMicroPython({
        carte,
        creerRepl: nouveauRepl,
        code: donneesSonde.codeMicroPython,
        urlDapjs,
        surTrame: recevoirTrame,
        surPrete: (nom) => {
          setNomSonde(nom);
          setStatutTexte(`Écoute active par la carte sonde MicroPython (${nom}).`);
        },
        surFirmwareAncien: () => {
          setAlerteFirmwareAncien(true);
          setSourceActive(null);
          setNomSonde(null);
          setStatutTexte(null);
          controleRef.current = null;
        },
        surSansRadio: () => {
          setAlerteSansRadio(true);
          setSourceActive(null);
          setNomSonde(null);
          setStatutTexte(null);
          controleRef.current = null;
        },
        surErreur: (msg) => {
          setErreur(msg);
          setSourceActive(null);
          setStatutTexte(null);
          controleRef.current = null;
        },
        surFin: () => {
          setSourceActive((actuel) => (actuel === 'usb-mpy' ? null : actuel));
        },
      });
      controleRef.current = ctrl;
      setSourceActive('usb-mpy');
      setStatutTexte('Sonde MicroPython lancée en mémoire, en attente des trames...');
    } catch (err) {
      setErreur(err?.message || 'Impossible de démarrer la sonde MicroPython.');
      setStatutTexte(null);
    } finally {
      setPreparation(false);
    }
  }

  async function lancerSondeArduino() {
    setErreur(null);
    setAlerteFirmwareAncien(false);
    setAlerteSansRadio(false);
    setAideNavigateur(false);

    if (!donneesSonde.arduinoDisponible) {
      setErreur(
        'Le programme précompilé de la sonde Arduino ne fait pas encore partie des exemples épinglés du wiki.',
      );
      return;
    }

    const blocage = verifierCarteDisponible({
      etatCarte: carte.etat,
      sessionMpyOccupee: estOccupeeMpy(sessionMicroPython.etat),
      pileOccupee: estOccupeePile(relaisPile.etat),
    });
    if (blocage) {
      setErreur(blocage);
      return;
    }

    await arreterEcoute();
    setPreparation(true);
    setStatutTexte('Installation de la sonde Arduino sur la carte USB...');
    try {
      if (debutEcouteRef.current === null) debutEcouteRef.current = Date.now();
      const ctrl = await demarrerSondeArduino({
        carte,
        urlDapjs,
        urlBin: urlBinSonde,
        telecharger: telechargerExemple,
        surTrame: recevoirTrame,
        surPrete: (nom) => {
          setNomSonde(nom);
          setStatutTexte(`Écoute active par la carte sonde Arduino (${nom}).`);
        },
        surSansRadio: () => {
          setAlerteSansRadio(true);
          setSourceActive(null);
          setNomSonde(null);
          setStatutTexte(null);
          controleRef.current = null;
        },
        surFin: () => {
          setSourceActive((actuel) => (actuel === 'usb-arduino' ? null : actuel));
        },
      });
      controleRef.current = ctrl;
      setSourceActive('usb-arduino');
      setStatutTexte('Sonde Arduino installée, en attente des trames...');
    } catch (err) {
      setErreur(err?.message || "Impossible d'installer la sonde Arduino.");
      setStatutTexte(null);
    } finally {
      setPreparation(false);
    }
  }

  function changerFiltre(valeur) {
    setFiltreGroupe(valeur);
    enregistrerFiltreStocke(typeof window !== 'undefined' ? window.localStorage : null, valeur);
  }

  function appliquerGroupeSaisi(e) {
    e.preventDefault();
    const propre = groupeSaisi.trim();
    if (!/^\d+$/.test(propre)) return;
    const n = Number(propre);
    if (n < 0 || n > 255) return;
    changerFiltre(String(n));
    setGroupeSaisi('');
  }

  function basculerPause() {
    setEnPause((prev) => {
      const suivant = !prev;
      if (!suivant) {
        setAffichageFige(messages);
      } else {
        setAffichageFige(messages);
      }
      return suivant;
    });
  }

  function effacerHistorique() {
    reassembleurRef.current.vider();
    setMessages([]);
    setAffichageFige([]);
    setDeplies(new Set());
    setTronque(false);
    debutEcouteRef.current = sourceActive ? Date.now() : null;
  }

  function basculerDeplie(id) {
    setDeplies((prev) => {
      const suivant = new Set(prev);
      if (suivant.has(id)) suivant.delete(id);
      else suivant.add(id);
      return suivant;
    });
  }

  const listeAffichee = enPause ? affichageFige : messages;
  const enAttentePause = enPause ? Math.max(0, messages.length - affichageFige.length) : 0;

  const { visibles, masques, groupesPresents } = useMemo(
    () => filtrerMessages(listeAffichee, filtreGroupe),
    [listeAffichee, filtreGroupe],
  );

  const lignesRendues = grandEcran ? visibles.slice(-LIGNES_GRAND_ECRAN) : visibles;

  const optionsGroupes = useMemo(() => {
    const ensemble = new Set(groupesPresents);
    if (filtreGroupe !== 'tous' && /^\d+$/.test(filtreGroupe)) {
      ensemble.add(Number(filtreGroupe));
    }
    return Array.from(ensemble).sort((a, b) => a - b);
  }, [groupesPresents, filtreGroupe]);

  return (
    <section
      className={`${styles.conteneur} ${grandEcran ? styles.grandEcran : ''}`}
      aria-label="Écouteur radio du kit cybersécurité"
    >
      <div className={styles.barreOutils}>
        <div className={styles.groupeCommandes}>
          <strong className={styles.titre}>Écouteur radio</strong>
          {MODE_NAVIGATEUR_ACTIF && (
            <button
              type="button"
              className={sourceActive === 'navigateur' ? communs.bouton : communs.boutonSecondaire}
              disabled={preparation}
              onClick={lancerNavigateur}
            >
              Écouter avec le navigateur{' '}
              <span className={styles.badgeExperimental}>expérimental</span>
            </button>
          )}
          <button
            type="button"
            className={
              sourceActive === 'usb-mpy' || sourceActive === 'usb-arduino'
                ? communs.bouton
                : communs.boutonSecondaire
            }
            disabled={preparation}
            aria-expanded={panneauUsbOuvert}
            onClick={() => setPanneauUsbOuvert((v) => !v)}
          >
            Écouter avec une carte USB
          </button>
          {sourceActive && (
            <button
              type="button"
              className={communs.boutonSecondaire}
              disabled={preparation}
              onClick={arreterEcoute}
            >
              Arrêter
            </button>
          )}
          {etatCarte.connectee && !etatCarte.occupee && !sourceActive && (
            <button
              type="button"
              className={communs.boutonSecondaire}
              onClick={() => carte.deconnecter()}
            >
              Déconnecter la carte
            </button>
          )}
        </div>

        <div className={styles.groupeCommandes}>
          <label className={styles.filtreLabel}>
            Groupe :{' '}
            <select
              className={styles.selectGroupe}
              value={filtreGroupe}
              onChange={(e) => changerFiltre(e.target.value)}
            >
              <option value="tous">tous</option>
              {optionsGroupes.map((g) => (
                <option key={g} value={String(g)}>
                  groupe {g}
                </option>
              ))}
            </select>
          </label>
          <form className={styles.formGroupe} onSubmit={appliquerGroupeSaisi}>
            <input
              type="number"
              min={0}
              max={255}
              inputMode="numeric"
              className={styles.champGroupe}
              placeholder="0-255"
              aria-label="Filtrer sur un numéro de groupe (0 à 255)"
              value={groupeSaisi}
              onChange={(e) => setGroupeSaisi(e.target.value)}
            />
            <button type="submit" className={communs.boutonSecondaire}>
              OK
            </button>
          </form>
          <button
            type="button"
            className={enPause ? communs.bouton : communs.boutonSecondaire}
            disabled={messages.length === 0 && !sourceActive}
            onClick={basculerPause}
          >
            {enPause ? `Reprendre${enAttentePause ? ` (+${enAttentePause})` : ''}` : 'Pause'}
          </button>
          <button
            type="button"
            className={communs.boutonSecondaire}
            disabled={messages.length === 0}
            onClick={effacerHistorique}
          >
            Effacer
          </button>
          <button
            type="button"
            className={communs.boutonSecondaire}
            disabled={messages.length === 0}
            onClick={() =>
              declencherTelechargement(
                construireCsv(messages, debutEcouteRef.current),
                'ecouteur-radio.csv',
                'text/csv;charset=utf-8',
              )
            }
          >
            Télécharger CSV
          </button>
          <button
            type="button"
            className={communs.boutonSecondaire}
            disabled={messages.length === 0}
            onClick={() =>
              declencherTelechargement(
                construireJson(messages, debutEcouteRef.current),
                'ecouteur-radio.json',
                'application/json;charset=utf-8',
              )
            }
          >
            Télécharger JSON
          </button>
          <button
            type="button"
            className={grandEcran ? communs.bouton : communs.boutonSecondaire}
            onClick={() => setGrandEcran((v) => !v)}
          >
            {grandEcran ? 'Quitter le grand écran' : 'Grand écran'}
          </button>
        </div>
      </div>

      {panneauUsbOuvert && (
        <div className={styles.panneauSource}>
          {!usbDisponible ? (
            <p className={styles.avis}>
              La liaison WebUSB avec la carte STeaMi demande Chrome ou Edge (Firefox et Safari ne
              prennent pas en charge WebUSB). Sur un autre navigateur ou sur téléphone, une
              application comme nRF Connect permet d&apos;observer les annonces brutes.
            </p>
          ) : (
            <>
              <p className={styles.avis}>
                Brancher une carte STeaMi dédiée à l&apos;écoute (une seule carte à la fois par
                page). Choisir le mode adapté à cette carte :
              </p>
              <div className={styles.boutonsSource}>
                <button
                  type="button"
                  className={communs.bouton}
                  disabled={preparation}
                  onClick={lancerSondeMicroPython}
                >
                  Sonde MicroPython (en mémoire, sans effacer la carte)
                </button>
                <button
                  type="button"
                  className={communs.boutonSecondaire}
                  disabled={preparation}
                  onClick={lancerSondeArduino}
                >
                  Sonde Arduino (programme précompilé installé sur la carte)
                </button>
              </div>
              <p className={styles.noteDiscrete}>
                La sonde MicroPython demande un firmware STeaMi {VERSION_MIN_FIRMWARE} ou plus
                récent. La sonde Arduino installe le programme sur la carte et remplace celui qui
                s&apos;y trouvait.
              </p>
            </>
          )}
        </div>
      )}

      {aideNavigateur && (
        <div className={styles.panneauInfo} role="status">
          {etatBt === 'sans_scan' ? (
            <>
              <p>
                Le scan des annonces Bluetooth du navigateur est une option expérimentale de Chrome,
                désactivée par défaut.
              </p>
              <ol className={styles.listeEtapes}>
                <li>
                  Ouvrir <code>{URL_DRAPEAU_CHROME}</code> dans un onglet Chrome.
                </li>
                <li>Activer « Experimental Web Platform features », puis relancer Chrome.</li>
                <li>Revenir sur cette page et cliquer sur « Écouter avec le navigateur ».</li>
              </ol>
              <p>
                Sans ce réglage, cliquer sur « Écouter avec une carte USB » pour utiliser une carte
                STeaMi comme sonde.
              </p>
            </>
          ) : (
            <p>
              Ce navigateur ne prend pas en charge Web Bluetooth (disponible dans Chrome et Edge).
              Utiliser Chrome ou Edge avec une carte sonde USB, ou une application téléphone comme
              nRF Connect.
            </p>
          )}
        </div>
      )}

      {alerteFirmwareAncien && (
        <div className={styles.panneauAlerte} role="alert">
          <p>
            <strong>Mettre à jour le firmware de la carte</strong> : cette carte MicroPython ne
            dispose pas encore de la fonction d&apos;écoute brute (version minimale :{' '}
            {VERSION_MIN_FIRMWARE}). Suivre la{' '}
            <a href={URL_MISE_A_JOUR_FIRMWARE} target="_blank" rel="noopener noreferrer">
              procédure de mise à jour du firmware MicroPython
            </a>
            , ou utiliser la sonde Arduino à la place.
          </p>
          <button
            type="button"
            className={communs.boutonSecondaire}
            disabled={preparation}
            onClick={lancerSondeArduino}
          >
            Utiliser la sonde Arduino
          </button>
        </div>
      )}

      {alerteSansRadio && (
        <div className={styles.panneauAlerte} role="alert">
          <p>
            La radio Bluetooth de cette carte n&apos;a pas démarré. Vérifier que la pile radio BLE
            HCI Layer est installée (
            <a href={URL_PILE_RADIO} target="_blank" rel="noopener noreferrer">
              outil d&apos;installation de la pile radio
            </a>
            ).
          </p>
        </div>
      )}

      {statutTexte && (
        <p className={styles.statut} role="status" aria-live="polite">
          <span
            className={styles.pastille}
            data-actif={sourceActive ? 'oui' : 'non'}
            aria-hidden="true"
          />
          {statutTexte}
          {nomSonde && sourceActive && !statutTexte.includes(nomSonde) ? ` (${nomSonde})` : ''}
        </p>
      )}

      {erreur && (
        <p className={styles.erreur} role="alert">
          {erreur}
        </p>
      )}

      {filtreGroupe !== 'tous' && (
        <p className={styles.bandeauFiltre} role="status">
          Filtre actif sur le groupe {filtreGroupe}.{' '}
          {masques > 0
            ? `${masques} message${masques > 1 ? 's' : ''} d'autres groupes masqué${masques > 1 ? 's' : ''} : `
            : ''}
          le groupe radio ne protège rien, l&apos;écouteur entend aussi les autres groupes.
        </p>
      )}

      {tronque && (
        <p className={styles.bandeauLimite} role="status">
          Historique limité aux {LIMITE_MESSAGES.toLocaleString('fr-FR')} derniers messages : les
          plus anciens sont retirés au fil de l&apos;eau. Télécharger l&apos;historique (CSV ou
          JSON) pour tout conserver.
        </p>
      )}

      <div className={styles.journal} role="region" aria-label="Messages radio reçus" tabIndex={0}>
        {lignesRendues.length === 0 ? (
          <p className={styles.vide}>
            {sourceActive
              ? 'En attente de messages radio du kit. Les autres appareils Bluetooth sont ignorés.'
              : MODE_NAVIGATEUR_ACTIF
                ? 'Aucun message affiché. Choisir le navigateur ou une carte USB pour commencer à écouter.'
                : 'Aucun message affiché. Cliquer sur « Écouter avec une carte USB » pour commencer à écouter.'}
          </p>
        ) : (
          <ul className={styles.listeMessages}>
            {lignesRendues.map((m) => {
              const ouvert = deplies.has(m.id);
              const couleur = indiceCouleurGroupe(m.groupe);
              const nbTrames = m.trames?.length ?? 0;
              return (
                <li
                  key={m.id}
                  className={`${styles.ligne} ${!m.complet ? styles.ligneIncomplete : ''}`}
                >
                  <div className={styles.resumeLigne}>
                    <span className={styles.heure}>{formaterHeure(m.recuA)}</span>
                    <span
                      className={styles.badgeGroupe}
                      data-couleur={filtreGroupe === 'tous' ? String(couleur) : 'neutre'}
                    >
                      groupe {m.groupe}
                    </span>
                    <span className={styles.expediteur}>{m.nomRadio}</span>
                    <span className={styles.contenu}>{texteLigneMessage(m)}</span>
                    <button
                      type="button"
                      className={styles.boutonTrames}
                      aria-expanded={ouvert}
                      onClick={() => basculerDeplie(m.id)}
                    >
                      {ouvert ? '▾' : '▸'} {nbTrames} trame{nbTrames > 1 ? 's' : ''}
                    </button>
                  </div>
                  {ouvert && <DetailsTrames trames={m.trames ?? []} />}
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <p className={styles.pied}>
        Observation passive uniquement : aucune émission radio, aucun déchiffrement, seuls les
        messages du kit STeaMi sont affichés. Rien n&apos;est envoyé hors de cette page.
      </p>
    </section>
  );
}

export default function EcouteurRadio() {
  return (
    <BrowserOnly
      fallback={
        <div className={styles.conteneur}>
          <p className={styles.vide}>Chargement de l&apos;écouteur radio...</p>
        </div>
      }
    >
      {() => <EcouteurInterne />}
    </BrowserOnly>
  );
}
