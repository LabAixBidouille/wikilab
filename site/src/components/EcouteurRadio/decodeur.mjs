// Décodeur des messages radio du kit cybersécurité (format steami.radio_msg).
//
// Chaque message voyage dans une ou plusieurs annonces BLE classiques (31 octets),
// chacune portant une donnée fabricant (AD type 0xFF) de 7 à 29 octets :
//   [0]     0x03 (marqueur du kit)
//   [1]     groupe (0 à 255)
//   [2..3]  expéditeur, entier 16 bits petit-boutiste
//   [4]     numéro du message (0 à 255)
//   [5]     (index << 4) | total (total 1 à 15, index 0 à total - 1)
//   [6]     genre (0 chaîne, 1 entier, 2 flottant, 3 texte nommé)
//   [7..28] morceau du corps (22 octets au plus)
//
// Le corps (128 octets au plus) est en UTF-8, coupé sur les octets et décodé
// une fois toutes les trames réunies. Pour les genres 1 à 3, il contient le nom,
// un octet nul (0x00), puis la valeur en texte.

export const MARQUEUR = 0x03;
export const ENTETE = 7;
export const MORCEAU_MAX = 22;
export const CORPS_MAX = 128;
export const TRAME_MAX = ENTETE + MORCEAU_MAX;

export const GENRE_CHAINE = 0;
export const GENRE_ENTIER = 1;
export const GENRE_FLOTTANT = 2;
export const GENRE_TEXTE = 3;

export const LIBELLES_GENRE = {
  [GENRE_CHAINE]: 'chaîne',
  [GENRE_ENTIER]: 'entier',
  [GENRE_FLOTTANT]: 'flottant',
  [GENRE_TEXTE]: 'texte nommé',
};

export const DELAI_DEDOUBLONNAGE_MS = 10000;
export const DELAI_INCOMPLET_MS = 4000;

const decodeurUtf8 = new TextDecoder('utf-8', { fatal: true });
const MOTIF_ENTIER = /^[+-]?\d+$/;
const MOTIF_FLOTTANT = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/;

export function hexExpediteur(expediteur) {
  return (expediteur & 0xffff).toString(16).toUpperCase().padStart(4, '0');
}

export function nomExpediteur(expediteur) {
  return `STeaMi-${hexExpediteur(expediteur)}`;
}

export function octetsEnHex(octets, separateur = ' ') {
  return Array.from(octets, (b) => b.toString(16).toUpperCase().padStart(2, '0')).join(separateur);
}

export function trameDepuisHex(texte) {
  if (typeof texte !== 'string') return null;
  const propre = texte.replace(/\s+/g, '');
  if (propre.length === 0 || propre.length % 2 !== 0 || !/^[0-9a-fA-F]+$/.test(propre)) {
    return null;
  }
  const octets = new Uint8Array(propre.length / 2);
  for (let i = 0; i < octets.length; i++) {
    octets[i] = parseInt(propre.slice(i * 2, i * 2 + 2), 16);
  }
  return octets;
}

// Reconstitue les octets de la donnée fabricant à partir d'une entrée de
// event.manufacturerData de Web Bluetooth : les deux premiers octets sont
// fournis comme identifiant de fabricant petit-boutiste (0x03 | groupe << 8).
export function trameDepuisWebBluetooth(identifiantFabricant, donnees) {
  if (
    !Number.isInteger(identifiantFabricant) ||
    identifiantFabricant < 0 ||
    identifiantFabricant > 0xffff
  ) {
    return null;
  }
  const marqueur = identifiantFabricant & 0xff;
  if (marqueur !== MARQUEUR) return null;
  const groupe = (identifiantFabricant >> 8) & 0xff;

  let suite;
  if (donnees instanceof DataView) {
    suite = new Uint8Array(donnees.buffer, donnees.byteOffset, donnees.byteLength);
  } else if (donnees instanceof Uint8Array) {
    suite = donnees;
  } else if (ArrayBuffer.isView(donnees)) {
    suite = new Uint8Array(donnees.buffer, donnees.byteOffset, donnees.byteLength);
  } else if (donnees instanceof ArrayBuffer) {
    suite = new Uint8Array(donnees);
  } else {
    return null;
  }

  const trame = new Uint8Array(2 + suite.length);
  trame[0] = marqueur;
  trame[1] = groupe;
  trame.set(suite, 2);
  return trame.length >= ENTETE && trame.length <= TRAME_MAX ? trame : null;
}

function versUint8Array(octets) {
  if (octets instanceof Uint8Array) return octets;
  if (octets instanceof DataView) {
    return new Uint8Array(octets.buffer, octets.byteOffset, octets.byteLength);
  }
  if (Array.isArray(octets)) return Uint8Array.from(octets);
  return null;
}

export function analyserTrame(donnees) {
  const octets = versUint8Array(donnees);
  if (!octets || octets.length < ENTETE || octets.length > TRAME_MAX) {
    return null;
  }
  if (octets[0] !== MARQUEUR) return null;
  const groupe = octets[1];
  const expediteur = octets[2] | (octets[3] << 8);
  const numero = octets[4];
  const total = octets[5] & 0x0f;
  const index = octets[5] >> 4;
  const genre = octets[6];
  if (total === 0 || index >= total || genre > GENRE_TEXTE) {
    return null;
  }
  const copie = Uint8Array.from(octets);
  return {
    octets: copie,
    groupe,
    expediteur,
    expediteurHex: hexExpediteur(expediteur),
    nomExpediteur: nomExpediteur(expediteur),
    numero,
    index,
    total,
    genre,
    morceau: copie.slice(ENTETE),
  };
}

export function analyserCorps(genre, donnees) {
  const corps = versUint8Array(donnees);
  if (!corps || corps.length > CORPS_MAX) return null;
  if (genre < GENRE_CHAINE || genre > GENRE_TEXTE) return null;

  try {
    if (genre === GENRE_CHAINE) {
      const texte = decodeurUtf8.decode(corps);
      return { nom: null, valeur: texte, valeurTexte: texte };
    }
    const sep = corps.indexOf(0);
    if (sep === -1) return null;
    const nom = decodeurUtf8.decode(corps.subarray(0, sep));
    const texte = decodeurUtf8.decode(corps.subarray(sep + 1));
    if (genre === GENRE_ENTIER) {
      if (!MOTIF_ENTIER.test(texte)) return null;
      const valeur = Number(texte);
      if (!Number.isFinite(valeur)) return null;
      return { nom, valeur, valeurTexte: texte };
    }
    if (genre === GENRE_FLOTTANT) {
      if (!MOTIF_FLOTTANT.test(texte)) return null;
      const valeur = Number(texte);
      if (!Number.isFinite(valeur)) return null;
      return { nom, valeur, valeurTexte: texte };
    }
    if (genre === GENRE_TEXTE) {
      return { nom, valeur: texte, valeurTexte: texte };
    }
  } catch {
    return null;
  }
  return null;
}

export function formaterContenu(message) {
  if (!message || !message.complet) return '';
  if (message.genre === GENRE_CHAINE) {
    return String(message.valeurTexte ?? message.valeur ?? '');
  }
  return `${message.nom} = ${message.valeurTexte ?? message.valeur}`;
}

export class Reassembleur {
  constructor({
    delaiDedoublonnageMs = DELAI_DEDOUBLONNAGE_MS,
    delaiIncompletMs = DELAI_INCOMPLET_MS,
  } = {}) {
    this._delaiDedoublonnageMs = delaiDedoublonnageMs;
    this._delaiIncompletMs = delaiIncompletMs;
    this._enCours = new Map();
    this._termines = new Map();
  }

  _purgerTermines(horodatageMs) {
    for (const [cle, dateFin] of this._termines.entries()) {
      if (horodatageMs - dateFin > this._delaiDedoublonnageMs) {
        this._termines.delete(cle);
      }
    }
  }

  alimenter(donnees, horodatageMs, rssi = null) {
    this._purgerTermines(horodatageMs);
    const trame = analyserTrame(donnees);
    if (!trame) return null;

    const cle = `${trame.expediteur}:${trame.numero}`;
    if (this._termines.has(cle)) {
      return null;
    }

    let entree = this._enCours.get(cle);
    if (entree && horodatageMs - entree.debutMs > this._delaiDedoublonnageMs) {
      this._enCours.delete(cle);
      entree = undefined;
    }

    if (!entree) {
      entree = {
        debutMs: horodatageMs,
        dernierMs: horodatageMs,
        groupe: trame.groupe,
        expediteur: trame.expediteur,
        expediteurHex: trame.expediteurHex,
        nomExpediteur: trame.nomExpediteur,
        numero: trame.numero,
        genre: trame.genre,
        total: trame.total,
        trames: new Array(trame.total).fill(null),
        recues: 0,
      };
      this._enCours.set(cle, entree);
    } else if (
      entree.groupe !== trame.groupe ||
      entree.genre !== trame.genre ||
      entree.total !== trame.total
    ) {
      return null;
    }

    if (entree.trames[trame.index] !== null) {
      return null;
    }

    entree.trames[trame.index] = {
      ...trame,
      rssi: typeof rssi === 'number' && Number.isFinite(rssi) ? rssi : null,
      horodatageMs,
    };
    entree.recues += 1;
    entree.dernierMs = horodatageMs;

    if (entree.recues < entree.total) {
      return null;
    }

    this._enCours.delete(cle);
    this._termines.set(cle, horodatageMs);

    const longueurTotale = entree.trames.reduce((acc, t) => acc + t.morceau.length, 0);
    if (longueurTotale > CORPS_MAX) {
      return null;
    }
    const corps = new Uint8Array(longueurTotale);
    let decalage = 0;
    for (const t of entree.trames) {
      corps.set(t.morceau, decalage);
      decalage += t.morceau.length;
    }

    const analyse = analyserCorps(entree.genre, corps);
    if (!analyse) {
      return null;
    }

    return {
      complet: true,
      groupe: entree.groupe,
      expediteur: entree.expediteur,
      expediteurHex: entree.expediteurHex,
      nomExpediteur: entree.nomExpediteur,
      numero: entree.numero,
      genre: entree.genre,
      nom: analyse.nom,
      valeur: analyse.valeur,
      valeurTexte: analyse.valeurTexte,
      corps,
      tramesRecues: entree.total,
      tramesAttendues: entree.total,
      trames: entree.trames,
      horodatageMs,
    };
  }

  extraireIncomplets(horodatageMs) {
    this._purgerTermines(horodatageMs);
    const incomplets = [];
    for (const [cle, entree] of this._enCours.entries()) {
      if (horodatageMs - entree.debutMs >= this._delaiIncompletMs) {
        this._enCours.delete(cle);
        incomplets.push({
          complet: false,
          groupe: entree.groupe,
          expediteur: entree.expediteur,
          expediteurHex: entree.expediteurHex,
          nomExpediteur: entree.nomExpediteur,
          numero: entree.numero,
          genre: entree.genre,
          nom: null,
          valeur: null,
          valeurTexte: null,
          corps: null,
          tramesRecues: entree.recues,
          tramesAttendues: entree.total,
          trames: entree.trames,
          horodatageMs,
        });
      }
    }
    return incomplets;
  }

  reinitialiser() {
    this._enCours.clear();
    this._termines.clear();
  }
}
