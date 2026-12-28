#!/usr/bin/env bash
# Fusionne une PR de Dependabot qui monte un paquet @steamicc/*, si tout est en ordre.
#
# Usage : fusionner-paquet-steamicc.sh <owner/repo> <numéro-de-PR>
# Environnement : GH_TOKEN ; SIMULER=1 contrôle tout (même une PR fermée) sans rien fusionner.
#
# Contrôles : PR de Dependabot venue de ce dépôt, commits signés par lui, une seule ligne de
# site/package.json changée (un paquet @steamicc/*, sans saut majeur), provenance du paquet sur
# npm, contrôles de build.yml verts sur le commit fusionné.
#
# Codes de sortie : 0 fusionnée ; 3 laissée à un humain (avertissement qui dit pourquoi) ;
# toute autre valeur : erreur.
set -euo pipefail

REPO=$1
PR=$2
SIMULER=${SIMULER:-}
[[ "$PR" =~ ^[0-9]+$ ]] || { echo "::error::Numéro de PR invalide."; exit 2; }

CONTROLES=(
  'Lint (Prettier, Markdown, cspell, crosslinks, assets)'
  'Build Docusaurus + typecheck'
)
ORIGINE='https://github.com/steamicc/micropython-steami-editor .github/workflows/release.yml'

laisser() {
  echo "::warning::PR #$PR laissée à un humain : $1"
  exit 3
}

pr=$(gh api "repos/$REPO/pulls/$PR")
lire() { jq -r "$1" <<<"$pr"; }
sha=$(lire .head.sha)

[ "$(lire .user.login)" = 'dependabot[bot]' ] || laisser "elle n'est pas de Dependabot."
[ "$(lire '.head.repo.full_name // ""')" = "$REPO" ] || laisser "elle ne vient pas de ce dépôt."
[ "$(lire .base.ref)" = main ] || laisser "elle ne vise pas main."
[ "$(lire .draft)" = false ] || laisser "elle est en brouillon."
[ -n "$SIMULER" ] || [ "$(lire .state)" = open ] || laisser "elle n'est plus ouverte."

# Un commit ajouté par quelqu'un d'autre demande une relecture.
gh api "repos/$REPO/pulls/$PR/commits?per_page=100" | jq -e 'length > 0 and
  all(.[]; .author.login == "dependabot[bot]" and .commit.verification.verified)' >/dev/null ||
  laisser "un commit n'est pas signé par Dependabot."

fichiers=$(gh api "repos/$REPO/pulls/$PR/files?per_page=100")
[ "$(jq -r '[.[].filename] | sort | join(" ")' <<<"$fichiers")" = 'site/package-lock.json site/package.json' ] ||
  laisser "elle change autre chose que site/package.json et site/package-lock.json."

# Lignes ajoutées ou retirées d'un fichier (vide si GitHub ne donne pas le diff).
lignes() {
  jq -r --arg f "$1" --arg s "$2" \
    '.[] | select(.filename == $f) | .patch // "" | split("\n")[] | select(startswith($s))' <<<"$fichiers"
}
motif='^[+-] +"(@steamicc/[a-z0-9-]+)": "([0-9]+)\.([0-9]+)\.([0-9]+)",?$'
[[ "$(lignes site/package.json -)" =~ $motif ]] || laisser "la ligne retirée de package.json n'est pas un paquet @steamicc/*."
paquet=${BASH_REMATCH[1]} majeure=${BASH_REMATCH[2]}
[[ "$(lignes site/package.json +)" =~ $motif ]] || laisser "la ligne ajoutée à package.json n'est pas un paquet @steamicc/*."
version="${BASH_REMATCH[2]}.${BASH_REMATCH[3]}.${BASH_REMATCH[4]}"
[ "${BASH_REMATCH[1]}" = "$paquet" ] || laisser "elle remplace un paquet par un autre."
[ "${BASH_REMATCH[2]}" = "$majeure" ] || laisser "$paquet $version est une version majeure."

ajouts=$(lignes site/package-lock.json +)
[ -n "$ajouts" ] || laisser "le diff de package-lock.json est illisible."
if grep '"resolved":' <<<"$ajouts" | grep -qv '"resolved": "https://registry\.npmjs\.org/'; then
  laisser "package-lock.json télécharge un paquet hors de npm."
fi

# Provenance : publié par le workflow de release de steamicc/micropython-steami-editor.
origine=$(curl -fL --retry 3 --retry-all-errors --silent --show-error \
  "https://registry.npmjs.org/-/npm/v1/attestations/$paquet@$version" |
  jq -r '[.attestations[] | select(.predicateType == "https://slsa.dev/provenance/v1")
    | .bundle.dsseEnvelope.payload | @base64d | fromjson
    | .predicate.buildDefinition.externalParameters.workflow
    | "\(.repository) \(.path)"] | first // ""') || laisser "la provenance de $paquet $version est illisible."
[ "$origine" = "$ORIGINE" ] || laisser "la provenance de $paquet $version est inattendue (« $origine »)."

controles=$(gh api "repos/$REPO/commits/$sha/check-runs?per_page=100&filter=latest")
for nom in "${CONTROLES[@]}"; do
  jq -e --arg n "$nom" '[.check_runs[] | select(.name == $n and .app.slug == "github-actions")]
    | length > 0 and all(.[]; .conclusion == "success")' <<<"$controles" >/dev/null ||
    laisser "le contrôle « $nom » n'est pas vert."
done

if [ -n "$SIMULER" ]; then
  echo "PR #$PR : $paquet $version serait fusionnée."
  exit 0
fi
# --match-head-commit : refuse si la branche a bougé depuis ces contrôles.
gh pr merge "$PR" -R "$REPO" --squash --match-head-commit "$sha" \
  --subject "chore(configs): suivre $paquet $version (#$PR)" --body ""
echo "::notice::PR #$PR fusionnée : $paquet $version."
